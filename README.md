
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) designed to be submitted to the Google Play Store using Trusted Web Activity (TWA).

## 1. Prerequisites
- **Node.js**: Installed.
- **Next.js Server**: Running.

## 2. Troubleshooting: Windows Script Error
If you see "running scripts is disabled on this system" when running `npm`, copy and paste this command into your PowerShell first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Then type `Y` and press Enter. Now you can proceed to the next step.

## 3. Install Packaging Tools
Open your terminal (PowerShell or Command Prompt) and run:
```bash
npm install -g @bubblewrap/cli
```

## 4. Package for Google Play

### Step A: Initialize
Run this command, replacing the URL with your actual deployed app URL:
```bash
bubblewrap init --manifest=https://your-app-url.web.app/manifest.webmanifest
```

### Step B: Verification (Digital Asset Links)
1. Open the **Google Play Console**.
2. Go to **Setup > App Integrity**.
3. Copy your **SHA-256 certificate fingerprint**.
4. Open the file `public/.well-known/assetlinks.json` in this editor.
5. Replace `00:00...` with your actual fingerprint.
6. Deploy your app again so Google can verify it at `https://your-app-url.web.app/.well-known/assetlinks.json`.

### Step C: Build
Generate your signed Android App Bundle:
```bash
bubblewrap build
```

## 5. Upload
This generates an `.aab` file in your local folder. Upload this file to the **Production** track in the Google Play Console.
