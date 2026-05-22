
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) designed to be submitted to the Google Play Store using Trusted Web Activity (TWA).

## 1. How to Deploy (REQUIRED BEFORE PLAY STORE)

Before you can package your app, it must be live on the internet.

### Step A: Push to GitHub
1. Create a new repository on [GitHub](https://github.com/new). **Do not** initialize it with a README or License.
2. Open your terminal in this project folder and run these commands one by one:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```
   *(Replace the URL with the one GitHub provides you after creating the repo)*

### Step B: Connect to Firebase App Hosting
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Go to **Build > App Hosting**.
4. Click **Get Started** and connect your GitHub repository.
5. Firebase will provide you with a URL (e.g., `https://your-app-id.web.app`). This is your **Deployed App URL**.

---

## 2. Troubleshooting: Windows Script Error
If you see "running scripts is disabled on this system" when running `npm`, copy and paste this command into your **PowerShell (Run as Administrator)**:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Then type `Y` and press Enter.

---

## 3. Package for Google Play

### Step A: Install Packaging Tools
Run this in your terminal:
```bash
npm install -g @bubblewrap/cli
```

### Step B: Initialize
Run this command, replacing the URL with your **actual deployed app URL** from Firebase:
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

## 4. Upload
This generates an `.aab` file in your local folder. Upload this file to the **Production** track in the Google Play Console.
