
# LeafGuide AI - Play Store Ready

This project is configured as a PWA (Progressive Web App) ready to be wrapped for the Google Play Store using Trusted Web Activity (TWA).

## How to submit to Google Play Store

### 1. Install Bubblewrap locally
On your machine, run:
```bash
npm install -g @bubblewrap/cli
```

### 2. Initialize the TWA project
Run the initialization command pointing to your deployed URL:
```bash
bubblewrap init --manifest=https://<your-app-url>/manifest.webmanifest
```

### 3. Verification (Digital Asset Links)
The file `public/.well-known/assetlinks.json` has been created. 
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
This will generate an `.aab` file in your local directory. Upload this file to the **Production** track in the Google Play Console.

## Features
- **AI Identification**: Snap a photo to identify plant species.
- **Grow Stories**: Community forum for plant lovers.
- **PWA Support**: Installable on Android/iOS.
