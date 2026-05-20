
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) that can be submitted to the Google Play Store using Trusted Web Activity (TWA).

## What is a Terminal?
To build the Android app, you need to use a terminal on your computer. Here is how to find it:
- **macOS**: Press `Cmd + Space`, type "Terminal".
- **Windows**: Press `Start`, type "PowerShell".
- **Linux**: Press `Ctrl + Alt + T`.

## How to submit to Google Play Store

### 1. Install Bubblewrap locally
In your computer's terminal, run:
```bash
npm install -g @bubblewrap/cli
```

### 2. Initialize the TWA project
Run the initialization command pointing to your deployed URL:
```bash
bubblewrap init --manifest=https://<your-app-url>/manifest.webmanifest
```

### 3. Verification (Digital Asset Links)
The file `public/.well-known/assetlinks.json` is ready. 
1. Open the **Google Play Console**.
2. Go to **Setup > App Integrity**.
3. Copy your **SHA-256 certificate fingerprint**.
4. Replace the placeholder `00:00...` in `public/.well-known/assetlinks.json` with your actual fingerprint.
5. Redeploy your app.

### 4. Build and Upload
Build your signed Android App Bundle:
```bash
bubblewrap build
```
This generates an `.aab` file. Upload this to the **Production** track in the Google Play Console.

## Features
- **AI Identification**: Snap a photo to identify plants.
- **Grow Stories**: Community forum for sharing progress.
- **PWA Support**: Full offline support and installable.
