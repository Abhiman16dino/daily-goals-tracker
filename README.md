# Daily Goals Tracker

A minimalistic dark-themed React application for tracking daily, mid-term, and long-term goals with streak tracking functionality.

## Features

- **Three Goal Categories**: Long-term, Mid-term, and Daily goals
- **Three Focus Areas**: 
  - Mind Development (mental goals)
  - Physical Wellness (physical goals) 
  - Career Growth (professional goals)
- **Streak Tracking**: Track current streaks and maximum streaks achieved
- **Goal Management**: Add, complete, and delete goals with descriptions
- **Local Storage**: Your data persists in your browser
- **Responsive Design**: Works great on desktop and mobile devices
- **Dark Theme**: Professional minimalistic dark interface

## Live Demo

Visit the live application: [https://YOUR_USERNAME.github.io/daily-goals-tracker](https://YOUR_USERNAME.github.io/daily-goals-tracker)

## Local Development

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/daily-goals-tracker.git
cd daily-goals-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Deployment to GitHub Pages

This project is configured for easy deployment to GitHub Pages.

### First-time Setup

1. **Create a GitHub repository** named `daily-goals-tracker`

2. **Update the homepage URL** in `package.json`:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/daily-goals-tracker"
   ```
   Replace `YOUR_USERNAME` with your actual GitHub username.

3. **Push your code to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/daily-goals-tracker.git
   git branch -M main
   git push -u origin main
   ```

### Deploy

To deploy your application to GitHub Pages:

```bash
npm run deploy
```

This command will:
1. Build the production version of your app
2. Deploy it to the `gh-pages` branch
3. Make it available at `https://YOUR_USERNAME.github.io/daily-goals-tracker`

### Enable GitHub Pages

After your first deployment:

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select **Deploy from a branch**
5. Select **gh-pages** branch and **/ (root)** folder
6. Click **Save**

Your site will be available at `https://YOUR_USERNAME.github.io/daily-goals-tracker` within a few minutes.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run deploy` - Deploys the app to GitHub Pages

## Technologies Used

- **React** with TypeScript
- **Lucide React** for icons
- **CSS3** with CSS custom properties
- **Local Storage** for data persistence

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
