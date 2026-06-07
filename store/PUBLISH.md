# Publish Back to 2000 to the Chrome Web Store

Follow these steps to ship the extension publicly.

## 1. One-time setup

1. Go to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. Sign in with your Google account
3. Pay the **one-time $5 USD** developer registration fee (if you have not already)
4. Accept the developer agreement

## 2. Build the upload package

From the project folder, run:

```bash
node scripts/generate-icons.mjs
node scripts/package-extension.mjs
```

This creates **`release/back-to-2000.zip`** — that is the file you upload to Google.

## 3. Host the privacy policy (required)

Google requires a **public privacy policy URL** for extensions that interact with web pages.

**Option A — GitHub Pages (free, recommended)**

1. Create a GitHub repo and push this project
2. Enable **GitHub Pages** on the repo (Settings → Pages → branch `main`, folder `/docs` or root)
3. Copy `store/privacy-policy.html` to the published path
4. Your policy URL will look like:
   `https://YOUR_USERNAME.github.io/back-to-2000/store/privacy-policy.html`

**Option B — Any website**

Upload `store/privacy-policy.html` anywhere public and use that URL.

## 4. Create the store listing

In the Developer Dashboard → **New item** → upload `release/back-to-2000.zip`.

### Listing details (copy/paste)

| Field | Value |
|-------|-------|
| **Name** | Back to 2000 |
| **Summary** (132 chars max) | Turn any website into a glorious Y2K experience — Comic Sans, marquees, hit counters & more! |
| **Category** | Fun |
| **Language** | English |

**Detailed description** — use the text in `store/listing-description.txt`.

### Graphic assets you need to prepare

| Asset | Size | Notes |
|-------|------|-------|
| **Screenshots** | 1280×800 or 640×400 | At least 1, up to 5. Capture Wikipedia or a news site with Y2K mode ON |
| **Small promo tile** | 440×280 | Optional but recommended |
| **Marquee promo tile** | 1400×560 | Optional |
| **Icon** | 128×128 | Already in `icons/icon128.png` |

**Screenshot tip:** Enable the extension on `https://en.wikipedia.org` or `https://example.com`, capture the full page with banner, guestbook, and hit counter visible.

### Privacy practices (dashboard questionnaire)

When Google asks about data use, answer honestly:

- **Does your extension collect user data?** → **No** (everything stays local in `chrome.storage`)
- **Single purpose** → Visual theme / fun styling for websites when user opts in
- **Permission justification** → `storage` for settings; page access only to inject optional CSS/UI when enabled

Paste your hosted **privacy policy URL**.

## 5. Submit for review

1. Set **visibility** to Public (or Unlisted for testing first)
2. Click **Submit for review**
3. Review usually takes **1–3 business days** (sometimes longer)

Google may request changes if:

- Screenshots do not show the extension clearly
- Privacy policy URL is missing or unreachable
- Permissions seem broader than needed (we minimized these already)

## 6. After approval

- Share your store link: `https://chrome.google.com/webstore/detail/YOUR_EXTENSION_ID`
- For updates: bump `version` in `manifest.json`, rebuild zip, upload new package

## Optional listing fields

Store listing → **Additional fields** → you can add a support URL or homepage linking to your GitHub repository.
