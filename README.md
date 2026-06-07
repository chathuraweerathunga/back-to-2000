# Back to 2000

[![Chrome Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.1.0-blue.svg)](manifest.json)

Transform any modern website into an authentic early-2000s web experience — Comic Sans, marquees, hit counters, dial-up nostalgia, and more.

**Developed by Chathura Weerathunga**

---

## Overview

**Back to 2000** is a Chrome extension that applies a playful Y2K / GeoCities-era visual theme to websites when you enable it. It injects retro CSS styling and optional UI widgets (guestbook, web ring, popup ads, hit counter) without collecting or transmitting any user data.

| | |
|---|---|
| **Browser** | Google Chrome (Chromium 109+) |
| **Permissions** | `storage`, `activeTab` only |
| **Data** | Stored locally on your device — no servers, no tracking |

---

## Features

- **Typography** — Comic Sans body text, Impact headings, neon text shadows
- **Visual effects** — CRT scanlines, animated starfield, chunky image borders
- **UI chrome** — Windows 98-style buttons, inputs, and scrollbars
- **Marquee banner** — Scrolling welcome bar with live visitor counter
- **Under Construction** — Animated orange/black striped sign
- **Dial-up sequence** — "Connecting at 56.6 Kbps…" on first visit per session
- **Popup ad** — Classic "You are the 1,000,000th visitor!" joke modal
- **Guestbook** — Signable widget with retro seed entries
- **Web Ring** — Bottom navigation bar (Prev / Random / Next)
- **Link badges** — Flashing `NEW!` labels on links
- **Sparkle trail** — Mouse sparkle particle effects
- **MIDI chiptune** — Optional square-wave soundtrack (click to start)

Every feature can be toggled individually from the extension popup.

---

## Installation

### Option A — Install from source (recommended for developers)

**Requirements**

- [Google Chrome](https://www.google.com/chrome/) (version 109 or later)
- [Node.js](https://nodejs.org/) 18+ (only needed to generate icons)

**Steps**

1. **Clone the repository**

   ```bash
   git clone https://github.com/chathuraweerathunga/back-to-2000.git
   cd back-to-2000
   ```

2. **Generate extension icons** (first time only)

   ```bash
   node scripts/generate-icons.mjs
   ```

3. **Load the extension in Chrome**

   - Open `chrome://extensions`
   - Enable **Developer mode** (toggle in the top-right corner)
   - Click **Load unpacked**
   - Select the project folder (`back-to-2000`)

4. **Enable Y2K mode**

   - Click the **Back to 2000** icon in the Chrome toolbar
   - Toggle **Enable Y2K Mode**
   - The active tab reloads with the vintage theme applied

### Option B — Install from a release package

1. Go to the **Releases** page on this repository
2. Download `back-to-2000.zip` from the latest release
3. Extract the ZIP to a folder on your computer
4. Follow **Step 3** and **Step 4** from Option A, selecting the extracted folder

> **Note:** Chrome may show a "Disable developer mode extensions" warning when installing unpacked extensions. This is normal for extensions not installed from the Chrome Web Store.

---

## Usage

1. Navigate to any website (e.g. [Wikipedia](https://en.wikipedia.org), a news site, or a blog)
2. Click the extension icon in the toolbar
3. Turn **Enable Y2K Mode** on or off
4. Customize individual effects under **Extra Cheese**

| Setting | Default | Description |
|---------|---------|-------------|
| Enable Y2K Mode | Off | Master toggle for all effects |
| MIDI Chiptune | Off | Background music (requires a click to start) |
| Under Construction | On | Floating construction sign |
| Hit Counter | On | GeoCities-style odometer |
| Guestbook | On | Signable guestbook widget |
| Web Ring | On | Bottom navigation bar |
| NEW! Link Badges | On | Flashing badges on links |
| Popup Ad | On | Joke "free iPod" modal |
| Sparkle Trail | On | Sparkle particles that follow the mouse |

Settings are saved automatically and persist across browser restarts.

---

## Project structure

```
back-to-2000/
├── manifest.json           # Extension manifest (Manifest V3)
├── background.js           # Service worker — default settings on install
├── content/
│   ├── content.js          # Injected UI, settings sync, feature toggles
│   └── chiptune.js         # Web Audio API chiptune engine
├── styles/
│   ├── vintage.css         # Retro page styling
│   └── overlays.css        # Injected widget styles
├── popup/
│   ├── popup.html          # Extension popup UI
│   ├── popup.css
│   └── popup.js
├── icons/                  # Extension icons (generated)
├── scripts/
│   ├── generate-icons.mjs  # Icon generator
│   └── package-extension.mjs
├── store/
│   ├── privacy-policy.html # Privacy policy for store listings
│   ├── PUBLISH.md          # Chrome Web Store publish guide
│   └── listing-description.txt
└── release/                # Built ZIP (git-ignored)
```

---

## Development

### Generate icons

```bash
node scripts/generate-icons.mjs
```

### Build a distributable ZIP

```bash
node scripts/package-extension.mjs
```

Output: `release/back-to-2000.zip`

### Reload after code changes

1. Go to `chrome://extensions`
2. Click the **Reload** button on the Back to 2000 card
3. Refresh the tab you are testing on

---

## Privacy

This extension does **not** collect, transmit, or sell any personal data. All settings and the hit counter are stored locally using Chrome's `storage` API.

For full details, see the [Privacy Policy](https://chathuraweerathunga.github.io/back-to-2000/privacy-policy.html).

---

## Publishing

| Platform | Cost | Guide |
|----------|------|-------|
| GitHub (this repo) | Free | Clone or download from Releases |
| Microsoft Edge Add-ons | Free | Upload `release/back-to-2000.zip` |
| Firefox Add-ons | Free | Minor manifest adjustments may be needed |
| Chrome Web Store | $5 one-time | See [store/PUBLISH.md](store/PUBLISH.md) |

---

## Known limitations

- Heavily styled SPAs and sites using Shadow DOM may partially resist some CSS overrides
- The `<marquee>` element and blinking effects are intentional nostalgia choices; they may not render on every element in complex layouts
- MIDI music requires a user click (browser autoplay policy)

---

## License

This project is licensed under the [MIT License](LICENSE).

Copyright © 2026 Chathura Weerathunga
