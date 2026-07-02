# Next.js Consumer App

This Next.js application demonstrates how to use shared utilities and components from a GitHub repository using npm install.

## 🚀 Installation

```bash
npm install
```

## 📦 Shared Package

This app uses shared utilities and React components from GitHub:

```json
{
  "dependencies": {
    "my-shared-utils": "github:YOUR_USERNAME/my-shared-utils#main"
  }
}
```

## 💻 Usage

### Import Utilities

```typescript
import { capitalize, isValidEmail, formatDate } from 'my-shared-utils';
```

### Import Components

```typescript
import { Card, Button, Badge } from 'my-shared-utils';
```

## 🏃 Running the App

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🏗️ Building for Production

```bash
npm run build
npm start
```

## 📋 Features

- Demonstrates all shared utility functions
- Shows shared React components (Card, Button, Badge)
- Interactive examples with live testing
- Built with Next.js 14 and App Router

## 🔧 Setup Instructions

1. Replace `YOUR_USERNAME` in `package.json` with your actual GitHub username
2. Ensure the shared-utils repository is publicly accessible
3. Run `npm install` to fetch the shared package
4. Start the app with `npm run dev`

## 📝 Notes

- The shared package is installed via GitHub URL
- You can specify a specific version/tag instead of `main` branch
- Example: `github:YOUR_USERNAME/my-shared-utils#v1.0.0`
- This app uses Next.js 14 with App Router

## 📄 License

MIT
