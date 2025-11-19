# Food Recipe Plaza - Next.js 16

A modern recipe search application built with Next.js 16, React 19, and the Edamam Recipe API.

![recipe app nextjs](https://user-images.githubusercontent.com/55942632/109449230-e829a780-7a6d-11eb-9934-a9c82cce1e12.jpg)

## Features

- 🔍 Search recipes by ingredient using the Edamam API
- 🎨 Modern, responsive UI with CSS Modules
- ⚡ Built with Next.js 16 App Router
- 🚀 Server-side rendering and optimized performance
- 📱 Mobile-friendly design
- 🔒 Secure API key management with environment variables

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **Axios** - HTTP client for API requests
- **CSS Modules** - Scoped styling
- **Edamam Recipe API** - Recipe data source

## Getting Started

### Prerequisites

- Node.js 20.9 or higher
- npm, yarn, pnpm, or bun

### Installation

1. Navigate to the project directory:
```bash
cd recipe-app-nextjs-master
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
   - Create a `.env.local` file in the root directory
   - Add your Edamam API credentials:
     ```env
     NEXT_PUBLIC_EDAMAM_APP_ID=your_app_id_here
     NEXT_PUBLIC_EDAMAM_APP_KEY=your_app_key_here
     ```
   - Get your API keys from [Edamam Developer Portal](https://developer.edamam.com/)
   - For testing, you can use:
     ```env
     NEXT_PUBLIC_EDAMAM_APP_ID=82e453da
     NEXT_PUBLIC_EDAMAM_APP_KEY=3bb5d1a3b992f408b9003effd74c9c22
     ```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
recipe-app-nextjs-master/
├── app/
│   ├── components/
│   │   ├── RecipeTile.js          # Recipe card component
│   │   └── RecipeTile.module.css  # Recipe tile styles
│   ├── globals.css                 # Global styles
│   ├── layout.js                   # Root layout
│   ├── page.js                     # Home page (client component)
│   └── page.module.css             # Home page styles
├── public/                         # Static assets (optional)
├── .env.local                      # Environment variables (not in git)
├── next.config.js                  # Next.js configuration
├── jsconfig.json                   # Path aliases
└── package.json                    # Dependencies
```

## Improvements from Original React App

- ✅ Migrated to Next.js 16 with App Router
- ✅ API keys moved to environment variables
- ✅ Added error handling and loading states
- ✅ Fixed React key prop issues
- ✅ Improved responsive design
- ✅ Better code organization with CSS Modules
- ✅ Removed unused dependencies (uuid)
- ✅ Added input validation
- ✅ Enhanced accessibility

## License

Copyright 2024

Licensed under the Apache License, Version 2.0

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Edamam API Documentation](https://developer.edamam.com/edamam-docs-recipe-api)

