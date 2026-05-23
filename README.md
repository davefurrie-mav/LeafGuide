
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) designed to be submitted to the Google Play Store.

## 1. Where is my code saved?
Your code is currently saved in the **Cloud** inside this editor. To run commands (like pushing to GitHub), you use the **Terminal** built into this window:
1. Look at the **bottom of this screen**.
2. You should see a tab labeled **Terminal**. 
3. If you don't see it, go to the top menu and select **Terminal > New Terminal**.
4. This is where you will type the commands below.

---

## 2. How to Deploy (REQUIRED BEFORE PLAY STORE)

Before you can package your app, it must be live on the internet.

### Step A: Push to GitHub (Run these in the editor terminal below)
1. **Initialize Git**: `git init`
2. **Add Files**: `git add .`
3. **Commit**: `git commit -m "Initial commit"`
4. **Create Repo**: Go to [GitHub](https://github.com/new), create a new repository (name it `leafguide-ai`), and copy the URL.
5. **Connect**: `git remote add origin YOUR_GITHUB_REPO_URL` (Replace with your actual URL)
6. **Push**: `git push -u origin main`

### Step B: Connect to Firebase App Hosting
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Go to **Build > App Hosting**.
4. Click **Get Started** and connect your GitHub repository.
5. Firebase will provide you with a URL (e.g., `https://your-app-id.web.app`).

---

## 3. Package for Google Play (On your physical computer)

Once your code is on GitHub and deployed, you can move to your **physical computer's terminal**.

### Step A: Get the code on your computer
1. Open your terminal (PowerShell or CMD).
2. Type: `git clone YOUR_GITHUB_REPO_URL`
3. Enter the folder: `cd leafguide-ai`

### Step B: Install Packaging Tools
```bash
npm install -g @bubblewrap/cli
```

### Step C: Initialize
Run this command, replacing the URL with your **actual deployed app URL**:
```bash
bubblewrap init --manifest=https://your-app-url.web.app/manifest.webmanifest
```

---

## 4. Troubleshooting: Windows Script Error
If you see "running scripts is disabled" on your physical computer, run this in **PowerShell (Run as Administrator)**:
1. Right-click your Start button and choose **Windows PowerShell (Admin)**.
2. Type this and press Enter:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type `Y` and press Enter.
