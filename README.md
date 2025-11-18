# React Image Gallery with AWS Amplify

A React TypeScript application that displays images from an assets folder, ready for deployment on AWS Amplify and GitHub.

## Features

- React TypeScript app
- Image gallery displaying assets from `public/assets/images/`
- Responsive design
- Fallback placeholder images
- Ready for AWS Amplify deployment

## Local Development

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Adding Images

Place your images in the `public/assets/images/` folder and update the image sources in `src/App.tsx`.

## Deployment

### GitHub
1. Push to GitHub repository
2. Connect repository to AWS Amplify

### AWS Amplify
1. Go to AWS Amplify Console
2. Connect your GitHub repository
3. Use default build settings
4. Deploy

## Build Commands

```bash
npm run build    # Production build
npm test         # Run tests
```
