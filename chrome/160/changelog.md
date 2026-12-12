# Chrome 160 Release Notes

Preview

Scheduled Stable Release: January 5, 2027 (Currently on Beta channel)

## CSS

### [CSS corner shorthand properties](https://chromestatus.com/feature/5152215540039680)

Implements the CSS corner shorthand and per-corner sub-shorthands (corner-top-left, corner-top-right, corner-bottom-left, corner-bottom-right) as well as physical (corner-top, corner-bottom) and logical (corner-block-start, corner-block-end, etc.) edge  shorthands. These allow setting both border-radius and corner-shape for individual corners in a single declaration. Additionally, corners is retained as a compat alias for the corner shorthand.

sampler: [https://static.januschka.com/i-425897047/](https://static.januschka.com/i-425897047/)

CL: [https://chromium-review.googlesource.com/c/chromium/src/+/7747994](https://chromium-review.googlesource.com/c/chromium/src/+/7747994)

[Tracking bug #425897047](https://issues.chromium.org/issues/425897047) | [ChromeStatus.com entry](https://chromestatus.com/feature/5152215540039680) | [Spec](https://drafts.csswg.org/css-borders-4/#corner-shaping) | [Explainer](https://static.januschka.com/i-425897047)

## JavaScript

### [CSSPseudoElement.selectorText](https://chromestatus.com/feature/5071155760332800)

CSSPseudoElement is a javascript api that allows some limited interactions with pseudo elements from script. This feature adds a minor improvement, namely selectorText property, that returns the string that could be used to select this pseudo element from CSS.

[Tracking bug #567978984](https://issues.chromium.org/567978984) | [ChromeStatus.com entry](https://chromestatus.com/feature/5071155760332800) | [Spec](https://drafts.csswg.org/css-pseudo-4/#dom-csspseudoelement-selectortext) | [Explainer](https://github.com/vmpstr/htmldemos/blob/master/csspseudo/README.md)

### [Regular Expression Buffer Boundaries](https://chromestatus.com/feature/5187917373898752)

A TC39 proposal introducing `\A`, `\z` and `\Z` character escapes to Unicode-mode regular expressions as synonyms for `(?-m:^)`, `(?-m:$)` and `(?=(?:\r\n|\n|\r|\u2028|\u2029)?(?-m:$))`, respectively.

[Tracking bug #517575874](https://issues.chromium.org/issues/517575874) | [ChromeStatus.com entry](https://chromestatus.com/feature/5187917373898752) | [Spec](https://tc39.es/proposal-regexp-buffer-boundaries) | [Explainer](https://github.com/tc39/proposal-regexp-buffer-boundaries)

## Graphics

### [Canvas2D tone mapping](https://chromestatus.com/feature/5077164932333568)

Adds a toneMapping option to CanvasRenderingContext2DSettings, allowing a 2D canvas context to specify 'standard' or 'extended' tone mapping behavior when displaying HDR content, unifying the tone mapping API across 2D canvas and WebGPU.

[Tracking bug #448552449](https://issues.chromium.org/issues/448552449) | [ChromeStatus.com entry](https://chromestatus.com/feature/5077164932333568) | [Spec](https://github.com/whatwg/html/pull/11734) | [Explainer](https://github.com/w3c/ColorWeb-CG/blob/main/canvas-tone-map.md) | [Explainer](https://github.com/w3c/ColorWeb-CG/blob/main/hdr-big-picture.md)

### [Enhanced Canvas TextMetrics](https://chromestatus.com/feature/5075532483657728)

Expand the Canvas 2D text API to support text shaping inspection, selection rectangles, bounding box queries, and glyph run/cluster rendering.

This new functionality should enable complex text editing applications with accurate selection, caret positioning, and hit testing.  Additionally, cluster-based rendering facilitates sophisticated text effects such as independent character animations and styling.

[Tracking bug #341213359](https://issues.chromium.org/issues/341213359) | [ChromeStatus.com entry](https://chromestatus.com/feature/5075532483657728) | [Spec](https://github.com/whatwg/html/pull/11000) | [Explainer](https://github.com/fserb/canvas2D/blob/master/spec/enhanced-textmetrics.md) | [Explainer](https://github.com/Igalia/explainers/blob/main/canvas-formatted-text/text-metrics-additions.md) | [Explainer](https://github.com/whatwg/html/issues/10677)

## DOM

### [Capability Elements Icon-only mode](https://chromestatus.com/feature/5107682460696576)

Introduces a new attribute to render Capability Elements(&lt;camera&gt;, &lt;microphone&gt; and &lt;geolocation&gt;) as compact icon buttons without text using a `displayhint` attribute. This gives developers flexible UI density for spatial layouts such as map controls and video floating trays while preserving native security guarantees and full screen reader accessibility.

This is an extension to the recently released Capability Elements [https://chromestatus.com/feature/5153829504024576](https://chromestatus.com/feature/5153829504024576)

[Tracking bug #583741580](https://g-issues.chromium.org/issues/583741580) | [ChromeStatus.com entry](https://chromestatus.com/feature/5107682460696576) | [Spec](https://github.com/w3c/mediacapture-extensions/pull/184) | [Explainer](https://github.com/w3c/mediacapture-extensions/blob/main/media-capture-elements-explainer.md)

### [Case-sensitive anchor name matching in quirks mode](https://chromestatus.com/feature/5085237991309312)

Anchor name matching for fragment navigation will become case-sensitive in quirks mode, matching the behavior in standards mode. Previously, navigating to #Foo could match &lt;a name=&quot;foo&quot;&gt; in quirks mode. This aligns Chromium with Safari, Firefox, and the HTML specification, which do not perform case-insensitive matching.

[Tracking bug #40829784](https://issues.chromium.org/issues/40829784) | [ChromeStatus.com entry](https://chromestatus.com/feature/5085237991309312) | [Spec](https://html.spec.whatwg.org/multipage/browsing-the-web.html#find-a-potential-indicated-element)

## Miscellaneous

### [Prompt API Sampling Mode](https://chromestatus.com/feature/6325545693478912)

Allows developers to configure language model output variety and creativity in the Prompt API using high-level samplingMode presets. Instead of exposing raw numerical parameters like topK and temperature that vary unpredictably across models, developers can choose semantic presets ranging from "most-predictable" for deterministic extraction to "most-creative" for open-ended brainstorming. The browser maps these presets to optimal sampling hyperparameters for the underlying model, providing developers with reliable response tuning while preserving cross-browser interoperability.

enum LanguageModelSamplingMode { "most-predictable",      // For strict consistency/factual extraction "predictable",           // For highly focused outputs "slightly-predictable",  // For moderately focused, consistent outputs "balanced",              // The default state for standard prompting "slightly-creative",     // For moderately varied, expressive outputs "creative",              // For tasks favoring variety over strict facts "most-creative"          // For maximum token diversity and brainstorming };

This feature is an enhancement of the Prompt API ([https://chromestatus.com/feature/5134603979063296](https://chromestatus.com/feature/5134603979063296)).

[Tracking bug #573612811](https://issues.chromium.org/573612811) | [ChromeStatus.com entry](https://chromestatus.com/feature/6325545693478912) | [Spec](https://webmachinelearning.github.io/prompt-api) | [Explainer](https://github.com/webmachinelearning/prompt-api#sampling-parameters) | [Demo](https://isaacahouma.github.io/prompt-api-sampling-presets)

### [SharedWorkerConnectEventEmptyStringData](https://chromestatus.com/feature/5142074717503488)

The data attribute of the SharedWorker connect event is now initialized to the empty string, instead of null, as per the HTML spec.

[Tracking bug #583449815](https://crbug.com/583449815) | [ChromeStatus.com entry](https://chromestatus.com/feature/5142074717503488) | [Spec](https://html.spec.whatwg.org/multipage/workers.html#run-a-worker)

### [Updated Voice Search UI on Chrome for Android (Google App Voice Plate)](https://chromestatus.com/feature/5149597570826240)

Chrome on Android is updating its Omnibox and New Tab Page voice search experience to invoke the Google App's Voice Plate UI for speech transcription when Google is the default search engine and the Google App is available, replacing the legacy Android system speech recognizer dialog. Existing enterprise controls continue to apply: the AudioCaptureAllowed policy governs both the new and legacy voice search flows, so no new policy is required.

[ChromeStatus.com entry](https://chromestatus.com/feature/5149597570826240)

### [Voice search UI on Chrome for Android (Google App Voice Plate)](https://chromestatus.com/feature/5124733904486400)

Updates the Omnibox and New Tab Page voice search experience on Chrome for Android to invoke the Google App's Voice Plate UI for speech transcription when Google is the default search engine and the Google App is available. Replaces the legacy Android system speech recognizer dialog for that flow while keeping existing enterprise controls intact. The AudioCaptureAllowed policy continues to govern voice search without requiring a new policy.

[ChromeStatus.com entry](https://chromestatus.com/feature/5124733904486400)

### [Web Bluetooth: BluetoothRemoteGATTServer.maxWriteWithoutResponseSize](https://chromestatus.com/feature/5177569273053184)

Adds BluetoothRemoteGATTServer.maxWriteWithoutResponseSize, which reports the largest payload that writeValueWithoutResponse() can send in one ATT packet. A maxwritewithoutresponsesizechanged event notifies applications when Chrome observes the value change, allowing applications to size chunks without assuming a 20-byte limit.

it depends on: [https://chromestatus.com/feature/5138797158334464](https://chromestatus.com/feature/5138797158334464) and will be shipped together.

implementation: [https://chromium-review.googlesource.com/c/chromium/src/+/7879985](https://chromium-review.googlesource.com/c/chromium/src/+/7879985)

Bug: 40265040, 40686244, 40163619

[Tracking bug #40265040](https://issues.chromium.org/issues/40265040) | [ChromeStatus.com entry](https://chromestatus.com/feature/5177569273053184) | [Spec](https://pr-preview.s3.amazonaws.com/hjanuschka/web-bluetooth/pull/672.html#dom-bluetoothremotegattserver-maxwritewithoutresponsesize) | [Explainer](https://github.com/WebBluetoothCG/web-bluetooth/pull/672) | [Demo](https://static.januschka.com/i-40265040)

## WebRTC

### [RTP Header Extension Encryption](https://chromestatus.com/feature/5177732519559168)

Allows using SRTP encryption to cover RTP header extensions and contributing source (CSRC) identifiers.

[Tracking bug #455813732](https://issues.chromium.org/issues/455813732) | [ChromeStatus.com entry](https://chromestatus.com/feature/5177732519559168) | [Spec](https://w3c.github.io/webrtc-extensions/#rtp-header-extension-encryption) | [Explainer](https://github.com/fippo/webrtc-explainers/blob/gh-pages/rtp-header-extension-encryption/index.md)

## Multimedia

### [Shared MessagePort for AudioWorklet](https://chromestatus.com/feature/5079784523694080)

Exposes a shared MessagePort on AudioWorklet and AudioWorkletGlobalScope. This lets web applications communicate directly between the main thread AudioWorklet and the AudioWorkletGlobalScope without creating a bootstrap AudioWorkletProcessor only for message passing.

[Tracking bug #446920095](https://issues.chromium.org/issues/446920095) | [ChromeStatus.com entry](https://chromestatus.com/feature/5079784523694080) | [Spec](https://webaudio.github.io/web-audio-api/#dom-audioworklet-port) | [Docs](https://developer.mozilla.org/docs/Web/API/AudioWorkletGlobalScope/port) | [Explainer](https://github.com/WebAudio/web-audio-api/issues/2456) | [Explainer](https://github.com/WebAudio/web-audio-api/pull/2507)

## Network / Connectivity

### [Spec-compliant XML MIME type detection](https://chromestatus.com/feature/5092584283308032)

To fully align with Web standards, Chrome is updating how it detects [XML MIME](https://www.rfc-editor.org/info/rfc7303/) types. Chrome will now recognize valid MIME types whose subtype ends in `+xml` as XML across Chrome and Android WebView, including non-application types such as `text/example+xml` and `image/example+xml`.

For these responses, `PerformanceResourceTiming.contentType` returns application/xml. The value for image/svg+xml remains unchanged.

Enterprise web applications that rely on previous `contentType` values may observe behavior changes. Chrome Actor also uses this shared XML classification for dangerous MIME type navigation checks, so it may block navigations to additional non-application +xml responses. Admins should check whether their applications depend on these MIME types or the previous `contentType` values.

[Tracking bug #362282752](https://issues.chromium.org/issues/362282752) | [ChromeStatus.com entry](https://chromestatus.com/feature/5092584283308032) | [Spec](https://mimesniff.spec.whatwg.org/#xml-mime-type)

### [WebTransport connection statistics](https://chromestatus.com/feature/5120203192139776)

WebTransport.getStats() provides asynchronous statistics for an existing connection: round-trip time measurements when available, an estimated sending rate when available, and counts of expired, lost, and dropped datagrams. Statistics remain accessible after the connection closes. Chromium does not currently expose connection byte or packet totals.

[Tracking bug #573538454](https://issues.chromium.org/issues/573538454) | [ChromeStatus.com entry](https://chromestatus.com/feature/5120203192139776) | [Spec](https://w3c.github.io/webtransport/#dictdef-webtransportconnectionstats) | [Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport/getStats) | [Docs](https://w3c.github.io/webtransport/#web-transport-connection-stats) | [Explainer](https://github.com/w3c/webtransport/blob/main/explainer.md#stats) | [Demo](https://github.com/MicrosoftEdge/Demos/tree/main/webtransport-getstats) | [Demo](https://microsoftedge.github.io/Demos/webtransport-getstats)

### [WebTransportError API alignment and serialization](https://chromestatus.com/feature/5158277221580800)

Updates Chromium WebTransportError to match the current WebTransport specification. Adds the standard (message, options) constructor while preserving the shipped dictionary constructor for compatibility; carries the full unsigned-long stream error code end to end; and makes WebTransportError structured-clonable while preserving its message, source, and nullable error code. Serialization is enabled by default behind a writer-side runtime kill switch, while decoding remains permanently enabled for persisted values.

[Tracking bug #577073049](https://issues.chromium.org/issues/577073049) | [ChromeStatus.com entry](https://chromestatus.com/feature/5158277221580800) | [Spec](https://www.w3.org/TR/webtransport/#web-transport-error-interface) | [Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebTransportError) | [Docs](https://developer.chrome.com/docs/capabilities/web-apis/webtransport) | [Explainer](https://github.com/w3c/webtransport/blob/main/explainer.md)

## Capabilities (Fugu)

### [WebAppLaunch: user activation on focus-existing launch delivery](https://chromestatus.com/feature/5191118118584320)

Grants transient user activation to an installed web app's existing window when a launch is delivered into it through the launch_handler "focus-existing" client mode. Today the launchQueue consumer runs without activation even though the user clicked a link, shortcut, file, or share that caused the launch, so the page cannot call activation-gated APIs such as window.open() or requestFullscreen() in response. With activation granted at delivery, apps that use focus-existing to avoid duplicate windows can still open a separate window when the launched URL belongs to a different document or workspace, in the same way a click on a Notification created by the page already activates that page.

[Tracking bug #583976233](https://crbug.com/583976233) | [ChromeStatus.com entry](https://chromestatus.com/feature/5191118118584320) | [Spec](https://wicg.github.io/web-app-launch/#dfn-prepare-an-application-context) | [Explainer](https://github.com/WICG/web-app-launch/blob/main/launch_handler.md)

## New origin trials

### [Opening links in a split tab](https://chromestatus.com/feature/5136319775899648)

Split screen scenarios are increasingly common. In addition to dual screen devices (i.e. physical split screen), many browsers have a split tab (i.e. virtual split screen) feature, where two tabs are tiled side-by-side within a single browser window. When using a split tab, there are multiple cases in which users want to open a link and view it side-by-side with the source page.

Today there is no way for a web author to request that a navigation open into a split tab. The existing navigation targets (_blank, _self, _parent, _top) cannot express this, and windowFeatures only offers popup, which opens a separate, detached browser window. Without popup, window.open() opens the content as a new full-size tab in the current window, which is the only other option available.

This feature provides methods (imperative and declarative) for web authors to request that a link open in a split tab, alongside the current page.

[Origin trial](https://developer.chrome.com/origintrials#/view_trial/2924525008023715841) | [Tracking bug #570412924](https://crbug.com/570412924) | [ChromeStatus.com entry](https://chromestatus.com/feature/5136319775899648) | [Spec](https://github.com/whatwg/html/pull/13245) | [Explainer](https://github.com/mfreed7/split-tabs) | [Demo](https://mfreed7.github.io/split-tabs/test/demo.html)

## Deprecations and removals

### [Deprecate and remove WebRTC peer connection method](https://chromestatus.com/feature/5160724576993280)

Chrome 160 no longer supports the `RTCPeerConnection.createDTMFSender()` method on Windows, macOS, Linux, ChromeOS, and Android.

This is a legacy, non-standard method that is obsolete and no longer conforms to the official *Real-time communication for the web* ([WebRTC](https://webrtc.org/)) standard. Removing it ensures better compatibility and security across different web browsers.

**Before Chrome 160** is deployed, admins should test any internal or third-party web communication applications that rely on WebRTC. For more details on rollout dates, see the [Chromium release schedule](https://chromiumdash.appspot.com/schedule).

[Tracking bug #553274713](http://crbug.com/553274713) | [ChromeStatus.com entry](https://chromestatus.com/feature/5160724576993280) | [Spec](https://w3c.github.io/webrtc-pc/#dom-rtcpeerconnection)

---

Source: [ChromeStatus Chrome 160 Release Notes](https://chromestatus.com/release-notes/160). This Markdown converts the English article body. The HTML source carries a Copyright 2016 Google Inc. All Rights Reserved and [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) notice.

Release verification: [ChromiumDash Windows Stable records](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&milestone=160&num=1000) and the [official Early Stable announcement](https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop_01645175185.html). The earliest matching Windows Stable record is 160.0.8195.19, at 19:56:17.242 UTC on December 9, 2026. The announcement confirms an Early Stable rollout of 160.0.8195.19/.20 to a small percentage of Windows and Mac users. The original Preview label and scheduled date are retained above.
