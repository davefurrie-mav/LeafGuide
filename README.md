
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) designed to be submitted to the Google Play Store using Trusted Web Activity (TWA).

## 1. How to Deploy (REQUIRED BEFORE PLAY STORE)

Before you can package your app, it must be live on the internet.

### Step A: Push to GitHub
If you haven't already, you need to put your code on GitHub. 

**How to open your terminal in this folder:**
1. Open this project folder in **File Explorer**.
2. Click the address bar at the top (it looks like `C:\Users\Name\Projects\LeafGuide`).
3. Type `powershell` and hit **Enter**.

**Run these commands in order:**
1. **Initialize Git**: `git init`
2. **Add Files**: `git add .`
3. **Commit**: `git commit -m "Initial commit"`
4. **Create Repo**: Go to [GitHub](https://github.com/new), create a new repository, and copy the URL.
5. **Connect**: `git remote add origin YOUR_GITHUB_REPO_URL` (Replace with your actual URL)
6. **Push**: `git push -u origin main`

### Step B: Connect to Firebase App Hosting
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Go to **Build > App Hosting**.
4. Click **Get Started** and connect your GitHub repository.
5. Firebase will provide you with a URL (e.g., `https://your-app-id.web.app`).

---

## 2. Troubleshooting: Windows Script Error
If you see "running scripts is disabled on this system" when running `npm`, run this in **PowerShell (Run as Administrator)**:
1. Right-click your Start button and choose **Windows PowerShell (Admin)**.
2. Type this and press Enter:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type `Y` and press Enter.

---

## 3. Package for Google Play

### Step A: Install Packaging Tools
Run this in your terminal:
```bash
npm install -g @bubblewrap/cli
```

### Step B: Initialize
Run this command, replacing the URL with your **actual deployed app URL**:
```bash
bubblewrap init --manifest=https://your-app-url.web.app/manifest.webmanifest
```

### Step C: Verification (Digital Asset Links)
1. Open the **Google Play Console**.
2. Go to **Setup > App Integrity**.
3. Copy your **SHA-256 certificate fingerprint**.
4. Open the file `public/.well-known/assetlinks.json` in this editor.
5. Replace the placeholder fingerprint with your actual one.
6. **Push the change to GitHub** so Firebase redeploys the file.

### Step D: Build
Generate your signed Android App Bundle:
```bash
bubblewrap build
```
