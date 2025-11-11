# Setup Guide

Quick setup instructions for The Abbas Team real estate website.

## Prerequisites

- **Node.js** 18 or higher
- **npm** (comes with Node.js)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- And other dependencies

### 2. Run Development Server

```bash
npm run dev
```

### 3. Access the Application

Open your browser and navigate to:
- **Local Development:** [http://localhost:3000](http://localhost:3000)

## Verification

After starting the development server, you should see:
- ✅ Home page loads successfully
- ✅ Navigation works
- ✅ All pages are accessible
- ✅ No console errors

## Common Issues

### Port Already in Use

If port 3000 is already in use:

```bash
# Kill the process using port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Module Not Found Errors

If you encounter module not found errors:

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

If the build fails:

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## Production Build

To create a production build:

```bash
npm run build
npm start
```

The production server will run on port 3000 by default.

## Next Steps

- Review the [README.md](./README.md) for project overview
- Check [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md) for deployment options
- See [scripts/README.md](./scripts/README.md) for utility scripts

## Need Help?

If you encounter any issues:
1. Check the error message in the terminal
2. Verify Node.js version: `node --version` (should be 18+)
3. Ensure all dependencies are installed: `npm list`
4. Try clearing cache and reinstalling: `rm -rf node_modules .next && npm install`
