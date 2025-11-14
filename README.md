# Signaturizer

A simple, elegant web application for creating e-signatures. Enter your name, preview it in multiple beautiful serif fonts, and download your signature as an SVG file.

## Features

- **Simple Interface**: Clean, intuitive single-page application
- **Multiple Fonts**: Choose from 8 carefully selected serif fonts including Playfair Display, Libre Baskerville, Merriweather, and more
- **Instant Preview**: See your text rendered in real-time across all fonts
- **SVG Export**: Download high-quality SVG files for use in documents and applications
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Google Fonts** - Font delivery

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:

```bash
npm run lint
```

## How to Use

1. Enter your name or signature text in the input field (max 50 characters)
2. Browse through the font previews below
3. Click the "Download" button on any preview to save your signature as an SVG file
4. Use the downloaded SVG in your documents, emails, or applications

## Project Structure

```
src/
├── components/          # React components
│   ├── FontPreview.tsx # Individual font preview with download
│   └── index.ts        # Component exports
├── data/
│   └── fonts.ts        # Font definitions
├── utils/
│   ├── svg.ts          # SVG generation and export utilities
│   └── index.ts        # Utility exports
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## License

MIT

## Acknowledgments

- Fonts provided by [Google Fonts](https://fonts.google.com)
- Built with [React](https://react.dev), [Vite](https://vitejs.dev), and [Tailwind CSS](https://tailwindcss.com)
