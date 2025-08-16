# GitHub Pages Deployment Guide

Follow these steps to deploy your Daily Goals Tracker to GitHub Pages:

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner and select "New repository"
3. Name your repository: `daily-goals-tracker`
4. Make sure it's set to **Public** (required for GitHub Pages on free accounts)
5. Don't initialize with README (we already have one)
6. Click "Create repository"

## Step 2: Update Package.json

**IMPORTANT**: Before pushing to GitHub, update the homepage URL in `package.json`:

Replace this line:
```json
"homepage": "https://YOUR_USERNAME.github.io/daily-goals-tracker",
```

With your actual GitHub username:
```json
"homepage": "https://your-actual-username.github.io/daily-goals-tracker",
```

## Step 3: Push Code to GitHub

Run these commands in your terminal (from the project directory):

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/daily-goals-tracker.git

# Rename the default branch to main
git branch -M main

# Push your code to GitHub
git push -u origin main
```

## Step 4: Deploy to GitHub Pages

Once your code is on GitHub, deploy it with:

```bash
npm run deploy
```

This will:
- Build your app for production
- Create a `gh-pages` branch
- Deploy your app to that branch

## Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click the "Settings" tab
3. Scroll down to the "Pages" section in the left sidebar
4. Under "Source":
   - Select "Deploy from a branch"
   - Choose "gh-pages" branch
   - Select "/ (root)" folder
5. Click "Save"

## Step 6: Access Your Live Site

After a few minutes, your site will be available at:
```
https://YOUR_USERNAME.github.io/daily-goals-tracker
```

## Future Updates

Whenever you make changes to your app:

1. Commit your changes:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```

2. Deploy the updates:
   ```bash
   npm run deploy
   ```

## Troubleshooting

### Common Issues:

1. **404 Error**: Make sure the homepage URL in package.json matches your GitHub username
2. **White Screen**: Check the browser console for errors, usually related to incorrect paths
3. **Changes Not Showing**: Wait a few minutes after deployment, or try hard refresh (Ctrl+F5)

### If deployment fails:

1. Make sure you have push access to the repository
2. Check that the repository is public
3. Verify the homepage URL is correct
4. Try running `npm run build` first to check for build errors

## Your App Features

Your deployed app will include:
- ✅ Dark minimalistic theme
- ✅ Three goal types: Long-term, Mid-term, Daily
- ✅ Three categories: Mind Development, Physical Wellness, Career Growth
- ✅ Streak tracking with max streak records
- ✅ Local storage persistence
- ✅ Responsive design for mobile/desktop
- ✅ Professional UI with smooth animations

Enjoy tracking your goals! 🎯
