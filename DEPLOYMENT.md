# Deployment Guide

## 🚀 Deploying Storybook

The Storybook build has been generated in the `storybook-static/` directory. You can deploy it to any static hosting service.

### Option 1: Chromatic (Recommended for Storybook)

Chromatic is the official Storybook deployment platform with built-in visual regression testing.

```bash
# Install Chromatic
npm install --save-dev chromatic

# Deploy to Chromatic
npx chromatic --project-token=<your-project-token>
```

Get your project token by signing up at [chromatic.com](https://www.chromatic.com/)

### Option 2: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy the storybook-static directory
vercel --prod storybook-static
```

Or use the Vercel dashboard:
1. Import your Git repository
2. Set build command: `npm run build-storybook`
3. Set output directory: `storybook-static`
4. Deploy

### Option 3: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy the storybook-static directory
netlify deploy --prod --dir=storybook-static
```

Or use Netlify drop:
1. Drag and drop the `storybook-static` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### Option 4: GitHub Pages

Add to your `.github/workflows/deploy-storybook.yml`:

```yaml
name: Deploy Storybook

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build-storybook
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./storybook-static
```

## 📝 After Deployment

Once deployed, update the README.md with your live Storybook URL:

```markdown
## 🚀 Live Storybook

[View Live Storybook](https://your-deployment-url.com)
```

## 🔄 Continuous Deployment

For automatic deployments on each commit:
- **Chromatic**: Runs automatically with GitHub Actions integration
- **Vercel**: Connects to your Git repository for auto-deployment
- **Netlify**: Connects to your Git repository for auto-deployment
- **GitHub Pages**: Uses workflow file (see above)

## 📊 Build Information

- Build output: `storybook-static/` (1.2 MB gzipped: 340 KB)
- Stories: 3 component stories
- Preview built with Vite
- Production-ready static files
