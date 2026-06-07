# Publish this project to GitHub

Follow these steps to publish **Back to 2000** on GitHub.

## 1. Create the repository on GitHub

1. Sign in at [github.com](https://github.com)
2. Click **+** → **New repository**
3. Use these settings:

   | Field | Value |
   |-------|-------|
   | Repository name | `back-to-2000` |
   | Description | `Chrome extension that transforms websites into a Y2K / early-2000s experience` |
   | Visibility | **Public** |
   | Initialize | Leave **unchecked** (no README, no .gitignore — already in project) |

4. Click **Create repository**

## 2. Push from your computer

Open PowerShell in the project folder and run:

```powershell
cd E:\ChromeExtension

git init
git add .
git commit -m "Initial release: Back to 2000 Chrome extension v1.1.0"

git branch -M main
git remote add origin https://github.com/<username>/back-to-2000.git
git push -u origin main
```

Replace `<username>` with your GitHub username.

## 3. Create a GitHub Release (recommended)

A release lets users download the ZIP without cloning.

1. On GitHub, open your repo → **Releases** → **Create a new release**
2. Tag: `v1.1.0`
3. Title: `Back to 2000 v1.1.0`
4. Description:

   ```
   First public release.

   - Y2K visual theme for any website
   - Marquees, hit counter, guestbook, web ring, popup ad, and more
   - Toggle each feature individually
   - No data collection — settings stored locally
   ```

5. Attach file: upload `release/back-to-2000.zip`
6. Click **Publish release**

## 4. Optional — enable GitHub Pages (privacy policy)

If you plan to publish on the Chrome or Edge store later:

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` → folder `/store` or copy `privacy-policy.html` to `docs/`
4. Privacy policy URL: `https://<username>.github.io/back-to-2000/privacy-policy.html`

## 5. Make the repo look professional

On the GitHub repo page, click ⚙️ next to **About** and set:

- **Description:** `Chrome extension — transform any website into a Y2K experience`
- **Website:** leave blank or add your portfolio
- **Topics:** `chrome-extension`, `manifest-v3`, `y2k`, `retro`, `nostalgia`, `javascript`
