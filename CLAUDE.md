# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Signaturizer is a single-page React application that allows users to generate e-signatures by typing their name and previewing it in various serif fonts. Users can download their signature as an SVG file.

## Tech Stack

- **React** with **TypeScript**
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Code Architecture

### Component Structure

- Use **functional components** exclusively
- Use **hooks** for state management (`useState`, `useEffect`, etc.)
- Keep components focused and single-purpose

### TypeScript Patterns

- **Colocate types** with their components when they're component-specific
- Use `src/types.ts` for **shared types** used across multiple files
- Avoid `any` types - prefer proper typing or `unknown` if necessary

### State Management

- Use React hooks (`useState`, `useEffect`) for local state
- Lift state up when needed for parent-child communication
- No external state management library needed for this simple application

### Font Preview System

The core functionality involves:
1. Text input component for the user's name
2. Dynamic font preview components that render the name in different serif fonts
3. SVG generation logic for each font option
4. Download functionality to export SVG files

When implementing font previews, ensure fonts are loaded properly (either from Google Fonts or local font files) before rendering previews.

### SVG Generation

SVG downloads should:
- Use proper SVG text elements with the selected font
- Include appropriate viewBox and sizing
- Handle special characters and spacing correctly
- Generate clean, minimal SVG markup

## File Organization

```
src/
  components/     # React components
  hooks/          # Custom React hooks (if needed)
  utils/          # Utility functions (SVG generation, etc.)
  types.ts        # Shared TypeScript types
  App.tsx         # Main app component
  main.tsx        # Entry point
```

## Styling Guidelines

- Use **Tailwind CSS** utility classes for all styling
- Keep inline styles minimal - prefer Tailwind utilities
- Ensure responsive design works on mobile and desktop
- Use Tailwind's typography plugin if needed for font previews

## Key Implementation Details

### Font Selection

When selecting serif fonts for the signature previews:
- Choose elegant, signature-appropriate fonts
- Ensure fonts support common characters and special characters
- Consider using Google Fonts for easy integration
- Load fonts efficiently to avoid layout shifts

### SVG Export

The SVG export functionality should:
- Convert the styled text to a clean SVG document
- Preserve the font styling accurately
- Use inline font styles or font-family references
- Set appropriate dimensions for signature use cases
