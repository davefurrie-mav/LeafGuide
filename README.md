
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) designed to be submitted to the Google Play Store using Trusted Web Activity (TWA).

## 1. Prerequisites (On your local computer)
- **Node.js**: [Download and install here](https://nodejs.org/).
- **Deployment**: Your app MUST be deployed to a public URL (e.g., Firebase App Hosting) before you can package it.

## 2. Troubleshooting: Windows Script Error
If you see "running scripts is disabled on this system" when running `npm`, copy and paste this command into your **PowerShell (Run as Administrator)**:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Then type `Y` and press Enter.

## 3. Install Packaging Tools
Open your terminal and run:
```bash
npm install -g @bubblewrap/cli
```

## 4. Package for Google Play

### Step A: Initialize
Run this command, replacing the URL with your **actual deployed app URL**:
```bash
bubblewrap init --manifest=https://your-app-url.web.app/manifest.webmanifest
```
*Note: This will ask you several questions. You can usually press Enter to accept the defaults.*

### Step B: Verification (Digital Asset Links)
1. Open the **Google Play Console**.
2. Go to **Setup > App Integrity**.
3. Copy your **SHA-256 certificate fingerprint**.
4. Open the file `public/.well-known/assetlinks.json` in this editor.
5. Replace the placeholder fingerprint with your actual one.
6. **Redeploy your app** so Google can find the file at `https://your-app-url.web.app/.well-known/assetlinks.json`.

### Step C: Build
Generate your signed Android App Bundle:
```bash
bubblewrap build
```

## 5. Upload
This generates an `.aab` file in your local folder. Upload this file to the **Production** track in the Google Play Console.
