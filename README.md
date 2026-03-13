# filacraft — Landing Page

The official website for filacraft, a premium FilamentPHP plugin store.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production Preview

```bash
npm run start
```

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel will auto-detect Next.js and deploy.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles & theme
│   ├── privacy/page.tsx    # Privacy policy
│   ├── refund/page.tsx     # Refund policy
│   └── terms/page.tsx      # Terms of service
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── navbar.tsx          # Sticky navigation bar
│   ├── hero.tsx            # Hero section
│   ├── features.tsx        # Features grid
│   ├── plugins.tsx         # Plugin cards
│   ├── pricing.tsx         # Pricing section
│   ├── faq.tsx             # FAQ accordion
│   ├── contact.tsx         # Contact section
│   ├── footer.tsx          # Footer with links
│   └── policy-layout.tsx   # Shared layout for policy pages
└── lib/
    └── utils.ts            # Utility functions
```

## License

All rights reserved.
