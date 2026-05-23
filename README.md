
# LeafGuide AI - Play Store Ready

This project is a PWA (Progressive Web App) designed to be submitted to the Google Play Store.

## 1. Where is my code?
Your code is currently saved in the **Cloud** inside this editor. To move it to your computer, you must first push it to GitHub.

---

## 2. PHASE 1: In this Cloud Editor (Run these now)

### Step A: Open the Editor Terminal
1. Look at the **bottom of this screen**. There is a tab labeled **Terminal**. Click it.
2. If you don't see it, look at the **gray menu bar at the very top of this editor area** (inside your browser tab, above the code). 
3. Click **Terminal > New Terminal**.

### Step B: Push to GitHub
Type these commands one by one into the terminal at the bottom:
1. `git init`
2. `git add .`
3. `git commit -m "Initial commit"`
4. **Create a Repo**: Go to [GitHub](https://github.com/new), create a new repository named `leafguide-ai`.
5. **Copy Your Link**: On your new GitHub page, find the URL (it looks like `https://github.com/YOUR_USERNAME/leafguide-ai.git`).
6. `git remote add origin PASTE_YOUR_LINK_HERE` (Make sure to remove "PASTE_YOUR_LINK_HERE" and put your real link)
7. `git push -u origin main`

### Step C: Deploy to Firebase
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Go to **Build > App Hosting**.
4. Connect your GitHub repository. Firebase will give you a live URL (e.g., `https://your-app.web.app`).

---

## 3. PHASE 2: On your physical computer (Run these later)

Once the app is live on the internet, move to your **physical computer's terminal** (PowerShell or CMD).

### Step A: Download the code
```bash
git clone YOUR_GITHUB_REPO_URL
cd leafguide-ai
```

### Step B: Fix Windows Permissions (If needed)
If you see "running scripts is disabled", run this in **PowerShell (Admin)**:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Step C: Build for Play Store
```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest=https://your-app-url.web.app/manifest.webmanifest
bubblewrap build
```
