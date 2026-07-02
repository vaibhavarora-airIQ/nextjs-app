# Next.js Consumer App

This Next.js application demonstrates how to use shared utilities from a GitHub repository using npm install.

## Installation

```bash
npm install
```

## Using Shared Package

The shared package is installed via GitHub URL in `package.json`:

```json
{
  "dependencies": {
    "my-shared-utils": "github:your-username/my-shared-utils#main"
  }
}
```

## Usage

Import utilities directly from the shared package:

```typescript
import { capitalize, isValidEmail, formatDate } from 'my-shared-utils';
```

## Running the App

```bash
npm run dev
```

## Building for Production

```bash
npm run build
npm start
```

## Notes

- Replace `your-username` with your actual GitHub username
- You can specify a specific version/tag instead of `main` branch
- Example: `github:your-username/my-shared-utils#v1.0.0`
- This app uses Next.js 14 with App Router
