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


def version_tuple(version):
    return tuple(int(v) for v in (version.split(".") + ["0", "0"])[:3])


def parse_metabase_archive_versions(changelog_text, major):
    """Parse already-consolidated Metabase sub-versions from `<major>.x/changelog.md`.

    Handles single release headings (e.g. `## Metabase 58.44`, `## Metabase v60.27`,
    `## Metabase 55.8.4`) and range headings (e.g. `## Metabase 58.23 - 58.30`,
    `## Metabase 60.16 - Metabase 60.24`), ignoring `.0` beta headings.
    """
    included = set()
    max_parts = None
    major_re = re.escape(str(major))
    range_re = re.compile(
        rf"^##\s+Metabase\s+(?:v(?:[01]\.)?)?({major_re}\.(\d+))\s*[-–—]\s*(?:Metabase\s+)?(?:v(?:[01]\.)?)?({major_re}\.(\d+))\b"
    )
    single_re = re.compile(
        rf"^##\s+Metabase\s+(?:v(?:[01]\.)?)?({major_re}\.\d+(?:\.\d+)?)(?!\s*[-–—]?\s*(?:alpha|beta|rc)\b)\b",
        re.IGNORECASE,
    )
    for line in changelog_text.splitlines():
        rm = range_re.match(line)
        if rm:
            lo, hi = sorted((int(rm.group(2)), int(rm.group(4))))
            for minor in range(lo, hi + 1):
                ver = f"{major}.{minor}"
                included.add(ver)
                parts = version_tuple(ver)
                if max_parts is None or parts > max_parts:
                    max_parts = parts
            continue
        sm = single_re.match(line)
        if sm:
            ver = sm.group(1)
            parts = version_tuple(ver)
            if parts[1] == 0:
                continue
            included.add(ver)
            if max_parts is None or parts > max_parts:
                max_parts = parts
    return included, max_parts


def load_metabase_archives(directory, existing):
    """Split consolidated `<major>.x` archives into EOL skips vs active LTS archives."""
    eol_majors = set()
    active_lts_archives = {}
    for name in existing:
        m = re.fullmatch(r"(\d+)\.x", name)
        if not m:
            continue
        major = m.group(1)
        if directory is None:
            eol_majors.add(major)
            continue
        archive_dir = Path(directory) / name
        index_path = archive_dir / "index.md"
        label = None
        if index_path.exists():
            label_match = re.search(r'\brelease-label="([^"]+)"', index_path.read_text("utf-8"))
            label = label_match.group(1) if label_match else None
        if label == "LTS":
            changelog_path = archive_dir / "changelog.md"
            changelog_text = changelog_path.read_text("utf-8") if changelog_path.exists() else ""
            active_lts_archives[major] = parse_metabase_archive_versions(changelog_text, major)
        else:
            eol_majors.add(major)
    return eol_majors, active_lts_archives


def candidates(config, entries, existing, directory=None):
    rules = config["selection"]
    minimum = tuple(map(int, rules["minimum_version"].split(".")))
    unit = config["processing"]["release_unit"]
    prefix = {"app": "@hyperdx/app@", "github_release": "v?", "metabase_release": "v[01]\\."}[unit]
    if unit == "metabase_release":
        if directory is None and "software" in config and "output_directory" in config["software"]:
            directory = ROOT / config["software"]["output_directory"]
        eol_majors, active_lts_archives = load_metabase_archives(directory, existing)
    else:
        eol_majors, active_lts_archives = set(), {}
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
        metabase_major = None
        if unit == "metabase_release":
            # Both editions share a changelog. Compare the release train, not the edition digit.
            major = re.match(r"v[01]\.(\d+)", tag)
            if not major or int(major[1]) < minimum[0]:
                continue
            metabase_major = major[1]
            if metabase_major in eol_majors:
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
        parts = version_tuple(match[1])
        if version in existing or parts < minimum or (parts == minimum and not rules["minimum_inclusive"]):
            continue
        if unit == "metabase_release" and metabase_major in active_lts_archives:
            included_versions, max_parts = active_lts_archives[metabase_major]
            if version in included_versions or (max_parts is not None and parts <= max_parts):
                continue
            yield {
                "tag": tag,
                "version": version,
                "published_at": release["publishedAt"],
                "url": release["url"],
                "target_archive": f"{metabase_major}.x",
            }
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
            rows = list(candidates(config, releases(config["source"]["repository"]), existing, directory=directory))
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
