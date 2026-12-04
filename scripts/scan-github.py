"""Discover missing GitHub releases without requesting release bodies or assets."""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from urllib.request import getproxies

import yaml


ROOT = Path(__file__).resolve().parents[1]
CONFIG = ROOT / ".release-monitor"
QUERY = """
query($owner:String!, $name:String!, $endCursor:String) {
  repository(owner:$owner, name:$name) {
    releases(first:100, after:$endCursor) {
      nodes { tagName isDraft isPrerelease publishedAt url }
      pageInfo { hasNextPage endCursor }
    }
  }
}
"""


def releases(repository):
    owner, name = repository.split("/")
    command = ["gh", "api", "graphql", "-f", "query=" + QUERY,
               "-f", "owner=" + owner, "-f", "name=" + name]
    cursor = []
    env = os.environ.copy()
    # gh reads proxy environment variables; Windows also stores them in Internet Settings.
    proxy = getproxies().get("https")
    if proxy and not env.get("HTTPS_PROXY"):
        env["HTTPS_PROXY"] = proxy
    while True:
        raw = subprocess.check_output(command + cursor, encoding="utf-8", timeout=60, env=env)
        response = json.loads(raw)
        if response.get("errors"):
            raise ValueError("GitHub returned an incomplete GraphQL response")
        page = response["data"]["repository"]["releases"]
        yield from page["nodes"]
        info = page["pageInfo"]
        if not info["hasNextPage"]:
            return
        cursor = ["-f", "endCursor=" + info["endCursor"]]


def candidates(config, entries, existing):
    rules = config["selection"]
    minimum = tuple(map(int, rules["minimum_version"].split(".")))
    unit = config["processing"]["release_unit"]
    prefix = {"app": "@hyperdx/app@", "github_release": "v?", "metabase_release": "v[01]\\."}[unit]
    consolidated_majors = (
        {m.group(1) for name in existing if (m := re.fullmatch(r"(\d+)\.x", name))}
        if unit == "metabase_release"
        else set()
    )
    for release in entries:
        tag = release["tagName"]
        if release["isDraft"] and not rules["include_drafts"]:
            continue
        if release["isPrerelease"] and not rules["include_prereleases"]:
            continue
        if any(re.search(pattern, tag) for pattern in rules.get("exclude_tags_matching", [])):
            continue
        if unit == "app" and not tag.startswith(prefix):
            continue
        if unit == "metabase_release":
            # Both editions share a changelog. Compare the release train, not the edition digit.
            major = re.match(r"v[01]\.(\d+)", tag)
            if not major or int(major[1]) < minimum[0]:
                continue
            if major[1] in consolidated_majors:
                continue
            if not re.fullmatch(r"v[01]\.\d+\.\d+(?:\.\d+)?", tag):
                continue
        match = re.fullmatch(prefix + r"(\d+(?:\.\d+){0,2})(-[\w.-]+)?", tag)
        if not match:
            # Surface unfamiliar tags for review without fetching any body.
            yield {"review_tag": tag, "url": release["url"]}
            continue
        version = match[1]
        if match[2]:
            if not rules["include_prereleases"]:
                continue
            version += match[2]
        parts = tuple(int(v) for v in (match[1].split(".") + ["0", "0"])[:3])
        if version in existing or parts < minimum or (parts == minimum and not rules["minimum_inclusive"]):
            continue
        yield {"tag": tag, "version": version, "published_at": release["publishedAt"], "url": release["url"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug", nargs="?", help="scan one configured GitHub product")
    args = parser.parse_args()
    scanned = failed = False
    for product in yaml.safe_load((CONFIG / "catalog.yaml").read_text("utf-8"))["software"]:
        slug = product["slug"]
        if args.slug and args.slug != slug:
            continue
        config = yaml.safe_load((CONFIG / product["config"]).read_text("utf-8"))
        if config["source"]["type"] != "github_release":
            continue
        scanned = True
        directory = ROOT / config["software"]["output_directory"]
        existing = {p.name for p in directory.iterdir() if p.is_dir()} if directory.exists() else set()
        try:
            rows = list(candidates(config, releases(config["source"]["repository"]), existing))
        except (subprocess.SubprocessError, OSError, ValueError, KeyError, TypeError) as error:
            print(f"{slug}: scan incomplete ({type(error).__name__})", file=sys.stderr)
            failed = True
            continue
        print(json.dumps({"product": slug, "candidates": rows}))
    if not scanned:
        parser.error("no matching GitHub product")
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
