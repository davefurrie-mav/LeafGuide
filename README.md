
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) that can be submitted to the Google Play Store using Trusted Web Activity (TWA).

## 0. Install Node.js (The Foundation)
If you get an error saying `'npm' is not recognized`, it means you need to install Node.js first.
1. Go to [nodejs.org](https://nodejs.org/).
2. Download the **LTS** (Long Term Support) version.
3. Run the installer and follow the instructions.
4. **Restart your computer** (or at least close and reopen your terminal) after the installation finishes.

## 1. What is a Terminal?
A terminal is an app where you type commands. Here is how to find it:
- **macOS**: Press `Cmd + Space`, type "Terminal".
- **Windows**: Press `Start`, type "PowerShell".
- **Linux**: Press `Ctrl + Alt + T`.

## 2. Installing Tools Globally
To use the build tools, you need to install them "globally" on your computer.
1. Open your terminal.
2. Type this command and press **Enter**:
   ```bash
   npm install -g @bubblewrap/cli
   ```
3. **What does `-g` do?** It stands for "global." It means the `bubblewrap` command will work in any folder on your computer, not just this one.

## 3. How to submit to Google Play Store

### Initialize the TWA project
Once Bubblewrap is installed, run the initialization command pointing to your deployed URL:
```bash
bubblewrap init --manifest=https://<your-app-url>/manifest.webmanifest
```

### Verification (Digital Asset Links)
The file `public/.well-known/assetlinks.json` is included in this project. 
1. Open the **Google Play Console**.
2. Go to **Setup > App Integrity**.
3. Copy your **SHA-256 certificate fingerprint**.
4. Open `public/.well-known/assetlinks.json` in this editor.
5. Replace the placeholder `00:00...` with your actual fingerprint.
6. Deploy your app again so the file is live at `https://<your-app-url>/.well-known/assetlinks.json`.

### Build and Upload
Build your signed Android App Bundle:
```bash
bubblewrap build
```
This generates an `.aab` file. Upload this to the **Production** track in the Google Play Console.
