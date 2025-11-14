# Video Idea PDF Generator

A professional web application for generating beautifully formatted PDF documents for video ideas. Perfect for content creators who need to deliver polished video proposals to clients.

## Features

- **Professional PDF Generation**: Create stunning PDFs with your video ideas
- **Comprehensive Structure**: Include overview, proof/references, title variations, thumbnails, and video structure
- **Image Support**: Upload thumbnail screenshots or add text descriptions
- **Clean Design**: Minimalistic interface with dark green, brown, and black branding
- **One PDF Per Idea**: Generate individual PDFs for each video idea
- **No Data Storage**: Your data stays with you (Notion, local files, etc.)

## Tech Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **TailwindCSS**: Utility-first styling
- **@react-pdf/renderer**: PDF generation
- **Vercel**: Deployment platform

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Start Production

```bash
npm start
```

## How to Use

1. **Overview**: Explain why this video idea is good
2. **Proof & References**: Add YouTube URLs or references that validate the idea
3. **Title Variations**: Create multiple title options for A/B testing
4. **Thumbnail Suggestions**: Upload screenshots or write text descriptions
5. **Video Structure**:
   - **Hook**: Opening ideas/sentences to grab attention
   - **Value**: Main educational content and structure notes
   - **CTA**: Call to action for the end of the video
6. **Generate**: Click "Generate PDF" to download your professional document

## Deployment to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy
4. Your app will be live!

Alternatively, use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Branding Colors

- **Dark Green**: `#1a4d2e`
- **Brown**: `#6b4423`
- **Black**: `#0a0a0a`

## Font

The application uses **Inter** font for a clean, professional look.

## License

MIT
