# Blupy

[Português](README.md) | **English**

<img src="docs/art/blupy-animacoes.gif" alt="Animated GIF of Blupy, the little blue pixel-art whale: thinking, reasoning, using the computer, celebrating and dancing" width="896">

**Blupy is a little blue pixel-art whale buddy for DeepSeek Harness (DSH).** He lives in a strip below the composer and acts out what the agent is doing: thinking, running commands, editing code, reading, browsing, writing replies, celebrating, napping, goofing off while waiting, and following subagents as mini helpers. Inspired by the ideas of [busy-clawd](https://github.com/samyin999/busy-clawd), he is an independent project — **not a copy**. The code and art are original, and the character is neither Clawd nor an Anthropic mark.

> Fan project, not affiliated with or endorsed by DeepSeek or Anthropic. DeepSeek and DeepSeek Harness are their owners' marks. Blupy is an original character; busy-clawd was the conceptual inspiration.

## What he does

| DSH is… | Blupy acts it out |
| --- | --- |
| thinking about your message | rocks in place, taps his flipper and makes the thought bubble pulse with orbiting ideas and a turning gear |
| reasoning | types at the laptop with the thought bubble on his left while the code highlight scrolls and sparks orbit his head |
| writing the reply | types while a page fills up |
| running a command (`pwsh`, terminal tools) | taps a keyboard in front of a terminal |
| editing files | types beside a code page while red and green lines swap with a pencil |
| reading or searching | uses a magnifying glass over a page with a moving highlighted line |
| browsing the web | points at a page that loads and scrolls |
| using the computer (`cua_run_code`) | stays close beside the monitor holding the mouse and clicking boxes, with the thought bubble on his left |
| sending a message (`send_message`, `im_send`…) | launches a paper plane |
| creating or checking a reminder (`schedule_*`) | studies a yellow note and a clock |
| planning (goals, timeline, tasks) | points at a blueprint as an idea lights up |
| waiting for you | watches an hourglass and taps his flippers |
| guiding subagents | checks a clipboard while each mini works on a laptop |
| finishing | fireworks, confetti and two little hops |
| failing | scene varies by class: offline, timeout, server, auth, limit or generic error |
| sitting idle for a few minutes | curls up for a nap with Zzz; click to wake him |

Tools are mapped **by tool name and event type**, never by their contents. Unknown tools (MCP, other plugins) get a generic gear animation.

### More to see and do

- **29 idle tricks** — rising bubbles, sneeze, a big stretchy yawn, stretching, dancing and humming with real music notes and clefs, visiting fish, jellyfish, rainbow spout, shooting star, counting peekaboo, a giant bubble that pops, itchy flipper, hops, an acrobatic leap-and-flip pirouette, hiccups, pocket-watch hypnosis, whispering with nonsense onomatopoeia, quick nap, bubble pile, head pat, wave, brushing his teeth, the “Do a barrel roll” skit where the pilot rabbit startles Blupy and more. Each can be switched off, and any of them can be **tried live** from the Animations tab.
- **Unobstructed previews** — every trick has a **Try it** button. Clicking it closes the wardrobe so you can watch the animation on the real stage; when it finishes, the panel comes back exactly where you left it (same tab, scroll position and focused button).
- **Mini helpers** — each subagent becomes a tiny Blupy working at a laptop, up to your chosen limit (default 5, range 0–5). Whenever subagents are on stage, the tiny Blupys line up on the left and the main Blupy moves to the right. A mini that finishes successfully stays by its laptop with the green check, gives a thumbs-up and a proud little bounce, and only then floats away; failures show a red X and leave sadly, without a thumbs-up. More than the limit keeps at most five miniatures on stage and shows a counter with orbiting dots above the left-hand group.
- **Tidy bottom bar** — in the default mode, the DSH readings (turns/steps, speed, tokens, cache hits and context) sit together on the left, flush with the composer card edge and with no clipped text; Blupy stays on the right inside that same card's bounds. The settings and minimize buttons stay hidden by default and fade in when the mouse hovers over Blupy (or when they receive keyboard focus); on touch screens they remain visible. When minimized, the “Show Blupy” pill follows the right corner.
- **Wardrobe** — open with the **gear button** or **right-click** on Blupy. There are **23 ready-made outfits**, **8 palettes** (Cobalt, Midnight, Aurora, Violet, Coral, Emerald, Solar, Ice) and **30 mix-and-match accessories**: 15 hats, 6 face items, 9 body items. Picking any accessory switches the look to “Custom”.
- **Blupy’s language** — an explicit choice of **Automatic (DSH language)**, **Português** or **English** in Settings. It switches the wardrobe, buttons, labels and live caption right away, regardless of the DSH interface language.
- **Position and minimize** — the default stays below the composer. Under Settings → Position, choose **Over the chat** to float Blupy **above the message box, on top of the transcript**, without reserving layout space; you can align him left, center or right. On the right, he sits in the free corner above the composer beside the transcript. The **“–”** button next to the gear minimizes him into a small **“Show Blupy”** pill that restores him with one click.
- **Settings** — size (Small/Medium/Large), number of minis, idle frequency, nap delay, motion (Automatic/Always/Reduced) and automatic clock outfit (Cobalt by day, Night from 6 pm to 6 am).
- **Four arrivals**, plus breathing, blinking, little escaping bubbles and click greetings with a wave and hearts.
- **Accessible** — native button around the canvas, visible focus, label and live caption in the chosen language (Portuguese or English), and respect for the system “reduce motion” preference.

Everything is painted on a 448 × 60 logical-pixel canvas with nearest-neighbour scaling: no external runtime images, no runtime dependencies.

## Using him

1. **Click Blupy** for a hello (wave, hearts and a wink).
2. **Right-click him** — or hover over Blupy to reveal the buttons and use the **gear** at the top-left of his strip (just above him in overlay mode) — to open **Blupy's wardrobe**. The **“–”** button next to it minimizes him; click the **“Show Blupy”** pill to bring him back.
3. Browse **Outfits**, **Accessories**, **Animations** and **Settings**. Choices save immediately in this computer's browser storage and survive reloads and new sessions.
4. Close with **X**, `Esc` or a click outside.

<img src="docs/art/guarda-roupa.png" alt="Blupy's wardrobe open in DSH, showing the Outfits tab and 23 options" width="720">

## Installation

### From GitHub

In DSH open **Plugins → Add plugin** and enter:

```text
github:Miguel156/dsh-blupy
```

Or from a shell:

```sh
dsh plugin add github:Miguel156/dsh-blupy
```

If Blupy does not show up right away, reload the window; if DSH asks for a restart, restart it once.

### From the release tarball

Download [dsh-blupy-1.5.1.tgz](https://github.com/Miguel156/dsh-blupy/releases/download/v1.5.1/dsh-blupy-1.5.1.tgz) and install it through the plugin manager (or `dsh plugin add <file-or-url>`). The release also carries its SHA-256.

### From a local clone

```sh
git clone https://github.com/Miguel156/dsh-blupy.git
cd dsh-blupy
node scripts/build-client.mjs     # optional: client.js is already built
```

Then choose the local folder in **Plugins → Add plugin**. The package has no dependencies and no install scripts.

### Requirements

- **DeepSeek Harness `^0.4.0-rc.1`** on the Web/Desktop profile. The v1.5 line was verified on DSH `0.4.0-rc.1` with the packaged CLI on Windows 11: bundle composition, Web server boot, the mascot health and long-poll routes, and the Client artifact in the boot graph. The route uses `ctx.connection.fetch`, which works in both the browser and Electron. Use v1.4.1 for DSH 0.3.

## Privacy and permissions

- **What the Host observes:** only event envelopes — turn start/end, the kind of streamed chunk (reasoning/text, never the text), tool name and visual category, whether a tool ended in error, and subagent lifecycle (opaque ids and status). Errors are reduced to a safe class (`network`, `timeout`, `auth`, `limit`, `server`, `other`).
- **What never leaves the Host:** prompts, replies, reasoning, arguments, results, file paths, error messages and other sessions' ids.
- **Network:** no external requests. The Client only performs an authenticated same-origin `fetch` to the plugin's own `/api/dsh-blupy/pet` route on DSH: a long-poll with a 12 s timeout. No analytics, telemetry or remote fonts.
- **Storage:** wardrobe preferences live in this computer's DSH `localStorage` (key `dsh-blupy.wardrobe.v1`). The Host keeps only an in-memory summary; nothing is written to files or the session log.
- **Turning it off:** remove the bundle in **Plugins**; Host and Client disappear and DSH is back to normal. Animations can be disabled individually in the wardrobe. The plugin registers no tools, prompts, commands and does not alter the agent.

## Compared with busy-clawd

Blupy exists because we liked the [busy-clawd](https://github.com/samyin999/busy-clawd) idea: a little creature that acts out the agent's work instead of only showing a spinner. Blupy is an **independent recreation for DSH**, with its own character, code and art. No busy-clawd code, images or character names ship here.

| busy-clawd feature | In Blupy |
| --- | --- |
| thinks, reads, runs commands, edits, browses, writes, celebrates | yes, each has its own scene |
| one mini per subagent, up to five | yes, always on the left with up to five visible; the main star moves right while minis are present |
| swarm of more than five subagents | yes, a counter and orbiting dots; not the original's detailed swarm screen |
| says hello when clicked | yes, on Blupy and the minis |
| 29 things to do while waiting | yes, 29 code-drawn tricks |
| sleeps after a few quiet minutes | yes, configurable (2, 5 or 10 min, or never) |
| wardrobe with 23 teams and ~150 items | 23 outfits, 30 accessories and 8 palettes, editable live |
| arrivals and outfits changing by clock/folder | four arrivals and day/night automatic outfit; not folder-based |
| ask the agent to create cosmetic/animation files | not yet; personalisation lives in the wardrobe tabs |
| reminders/loops, paper plane to another agent, mouse/keyboard, offline, out of usage | reminders and planes for matching tools; mouse/keyboard and connection/limit errors when DSH reports them |
| background commands and monitors | only while the tool call is active; detached work that outlives the reply is not followed |
| terminal (TUI) pet | **no** — Blupy lives only in the DSH Web/Desktop UI |
| custom animations and costumes authored by Claude | not supported |

There is also no dedicated conversation-compaction scene: DSH `0.4.0-rc.1` exposes no public start/end event for it to the plugin. “Out of usage” appears only when DSH reports an error of that class. The Host source is the exact list of what is observed.

## Development

No external dependencies; Node 24+ is enough.

```sh
node scripts/build-client.mjs     # regenerate client.js from src/client/*.js
node --test tests/*.test.mjs      # 35 tests: Host, privacy, long-poll, rendering, state, preview and layout
```

`client.js` is one artifact in DSH's `window.__ModuleLoader__` format, concatenated from `src/client/`. Edit the sources and run the build; do not edit `client.js` by hand. Host code is `index.js`; locale metadata is in `locale/`; live-UI screenshots are in `docs/art/`.

The GIF at the top is rendered by Blupy's own engine: `node scripts/render-demo-frames.mjs release/demo-frames` renders the frames and `python scripts/make_demo_gif.py release/demo-frames docs/art/blupy-animacoes.gif` assembles the GIF (optional; needs Pillow and numpy, like the icon generator).

## Publishing and contributing

The repository is laid out for GitHub and for the DSH Plugin Market catalogue (dsh-market / DSH Discover). See [docs/PUBLISHING.md](docs/PUBLISHING.md) (Portuguese) for the catalogue entry and release tarball. Issues and PRs are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md) for how to open a PR with a **new feature** and [docs/TRANSLATIONS.md](docs/TRANSLATIONS.md) for **adding or fixing a language**.

## License and credits

Code under [MIT](LICENSE) © 2026 Miguel. Blupy, the icon and illustrations were created for this project (procedural canvas art and original SVG); screenshots in `docs/art/` come from the real DSH UI. busy-clawd by samyin999 was the conceptual inspiration; Clawd belongs to Anthropic and is not used here. See [docs/ARTWORK.md](docs/ARTWORK.md).
