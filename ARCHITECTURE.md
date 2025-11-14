# Signaturizer TypeScript Architecture

## Component Structure

### 1. Core Components

#### `SignatureInput`
**Location**: `components/SignatureInput.tsx`

```typescript
import { SignatureInputProps } from '../types';

export function SignatureInput(props: SignatureInputProps): JSX.Element;
```

**Responsibilities**:
- Render text input for signature name
- Handle validation and character limits
- Provide real-time feedback
- Accessible form control with proper ARIA attributes

---

#### `FontPreview`
**Location**: `components/FontPreview.tsx`

```typescript
import { FontPreviewProps } from '../types';

export function FontPreview(props: FontPreviewProps): JSX.Element;
```

**Responsibilities**:
- Display text in specified font
- Show font metadata (name, category)
- Lazy load fonts on viewport intersection
- Handle selection state and visual feedback
- Provide download button with format options

**Internal State**:
```typescript
interface FontPreviewState {
  isLoaded: boolean;
  isHovered: boolean;
  downloadMenuOpen: boolean;
}
```

---

#### `FontGallery`
**Location**: `components/FontGallery.tsx`

```typescript
import { FontGalleryProps } from '../types';

export function FontGallery(props: FontGalleryProps): JSX.Element;
```

**Responsibilities**:
- Render grid of FontPreview components
- Handle filtering and search
- Virtualized rendering for performance (if needed)
- Loading states and skeleton screens
- Empty states when no fonts match filters

---

#### `ExportButton`
**Location**: `components/ExportButton.tsx`

```typescript
import { ExportButtonProps } from '../types';

export function ExportButton(props: ExportButtonProps): JSX.Element;
```

**Responsibilities**:
- Trigger signature export in specified format
- Show loading state during export
- Handle download errors gracefully
- Provide format selection dropdown/menu

---

### 2. Layout Components

#### `App`
**Location**: `App.tsx`

```typescript
export function App(): JSX.Element;
```

**Responsibilities**:
- Main application container
- State management (Context or reducer)
- Font loading orchestration
- Error boundaries

**Props**: None (root component)

---

#### `SignatureEditor`
**Location**: `components/SignatureEditor.tsx`

```typescript
interface SignatureEditorProps {
  className?: string;
}

export function SignatureEditor(props: SignatureEditorProps): JSX.Element;
```

**Responsibilities**:
- Compose SignatureInput and FontGallery
- Manage editor state
- Coordinate between input and preview components

---

## Utility Function Signatures

### SVG Generation (`utils/svg.ts`)

```typescript
import {
  TextStyle,
  SVGExportConfig,
  SVGGenerationResult,
  TextDimensions,
  TextMeasurementOptions,
} from '../types';

/**
 * Generate an SVG element from text and style configuration
 *
 * @param text - The text to render in the SVG
 * @param style - Text styling configuration
 * @param config - SVG export configuration
 * @returns SVG generation result with content and metadata
 */
export function generateSVG(
  text: string,
  style: TextStyle,
  config: SVGExportConfig
): SVGGenerationResult;

/**
 * Create SVG text element with proper attributes
 *
 * @param text - Text content
 * @param style - Text styling
 * @param x - X coordinate
 * @param y - Y coordinate
 * @returns SVG text element as string
 */
export function createSVGTextElement(
  text: string,
  style: TextStyle,
  x: number,
  y: number
): string;

/**
 * Embed font data into SVG for standalone rendering
 *
 * @param svgContent - SVG content string
 * @param fontFamily - Font family to embed
 * @returns SVG with embedded font definitions
 */
export async function embedFontInSVG(
  svgContent: string,
  fontFamily: string
): Promise<string>;

/**
 * Convert SVG to data URL
 *
 * @param svgContent - SVG content string
 * @returns Data URL for the SVG
 */
export function svgToDataUrl(svgContent: string): string;

/**
 * Create a Blob from SVG content
 *
 * @param svgContent - SVG content string
 * @returns Blob object
 */
export function svgToBlob(svgContent: string): Blob;
```

---

### Text Measurement (`utils/textMeasurement.ts`)

```typescript
import { TextDimensions, TextMeasurementOptions } from '../types';

/**
 * Measure text dimensions using canvas
 *
 * @param text - Text to measure
 * @param options - Measurement options
 * @returns Dimensions of the text
 */
export function measureText(
  text: string,
  options: TextMeasurementOptions
): TextDimensions;

/**
 * Calculate optimal SVG dimensions for text
 *
 * @param text - Text to render
 * @param options - Measurement options
 * @param padding - Padding around text
 * @returns Recommended width and height
 */
export function calculateOptimalDimensions(
  text: string,
  options: TextMeasurementOptions,
  padding?: { top: number; right: number; bottom: number; left: number }
): { width: number; height: number };

/**
 * Get baseline offset for vertical centering
 *
 * @param dimensions - Text dimensions
 * @returns Offset from top in pixels
 */
export function getBaselineOffset(dimensions: TextDimensions): number;
```

---

### Font Management (`utils/fonts.ts`)

```typescript
import { Font, FontLoadConfig, FontLoadResult, FontFilter } from '../types';

/**
 * Load a font from Google Fonts or local source
 *
 * @param config - Font loading configuration
 * @returns Promise with load result
 */
export async function loadFont(config: FontLoadConfig): Promise<FontLoadResult>;

/**
 * Load multiple fonts in parallel
 *
 * @param configs - Array of font loading configurations
 * @returns Promise with array of load results
 */
export async function loadFonts(
  configs: FontLoadConfig[]
): Promise<FontLoadResult[]>;

/**
 * Check if a font is already loaded
 *
 * @param fontFamily - Font family name
 * @param weight - Font weight to check
 * @param style - Font style to check
 * @returns Whether the font is loaded
 */
export function isFontLoaded(
  fontFamily: string,
  weight: number,
  style: string
): Promise<boolean>;

/**
 * Filter fonts based on criteria
 *
 * @param fonts - Array of fonts to filter
 * @param filter - Filter criteria
 * @returns Filtered array of fonts
 */
export function filterFonts(fonts: Font[], filter: FontFilter): Font[];

/**
 * Search fonts by name or tags
 *
 * @param fonts - Array of fonts to search
 * @param query - Search query
 * @returns Matching fonts
 */
export function searchFonts(fonts: Font[], query: string): Font[];

/**
 * Get font by ID
 *
 * @param fonts - Array of fonts
 * @param id - Font ID
 * @returns Font if found, undefined otherwise
 */
export function getFontById(fonts: Font[], id: string): Font | undefined;
```

---

### Export/Download (`utils/export.ts`)

```typescript
import { ExportFormat, SVGExportConfig, TextStyle } from '../types';

/**
 * Download a file to the user's device
 *
 * @param blob - File content as Blob
 * @param fileName - Name for the downloaded file
 */
export function downloadFile(blob: Blob, fileName: string): void;

/**
 * Export signature as SVG
 *
 * @param text - Signature text
 * @param style - Text style
 * @param config - Export configuration
 * @returns Promise that resolves when download starts
 */
export async function exportAsSVG(
  text: string,
  style: TextStyle,
  config: SVGExportConfig
): Promise<void>;

/**
 * Export signature as PNG
 *
 * @param text - Signature text
 * @param style - Text style
 * @param config - Export configuration
 * @returns Promise that resolves when download starts
 */
export async function exportAsPNG(
  text: string,
  style: TextStyle,
  config: SVGExportConfig
): Promise<void>;

/**
 * Export signature as JPEG
 *
 * @param text - Signature text
 * @param style - Text style
 * @param config - Export configuration
 * @returns Promise that resolves when download starts
 */
export async function exportAsJPEG(
  text: string,
  style: TextStyle,
  config: SVGExportConfig
): Promise<void>;

/**
 * Convert SVG to raster image format
 *
 * @param svgContent - SVG content string
 * @param format - Target format ('png' or 'jpeg')
 * @param config - Export configuration
 * @returns Promise with image Blob
 */
export async function svgToRaster(
  svgContent: string,
  format: 'png' | 'jpeg',
  config: SVGExportConfig
): Promise<Blob>;

/**
 * Generic export function that routes to specific format handler
 *
 * @param text - Signature text
 * @param style - Text style
 * @param format - Export format
 * @param config - Export configuration
 * @returns Promise that resolves when download starts
 */
export async function exportSignature(
  text: string,
  style: TextStyle,
  format: ExportFormat,
  config: SVGExportConfig
): Promise<void>;
```

---

### Validation (`utils/validation.ts`)

```typescript
import { Font, TextStyle, SVGExportConfig, FontWeight } from '../types';

/**
 * Validate signature text
 *
 * @param text - Text to validate
 * @param maxLength - Maximum allowed length
 * @returns Validation result
 */
export function validateSignatureText(
  text: string,
  maxLength?: number
): { valid: boolean; error?: string };

/**
 * Validate font object
 *
 * @param font - Font to validate
 * @returns Whether font is valid
 */
export function isValidFont(font: unknown): font is Font;

/**
 * Validate text style configuration
 *
 * @param style - Style to validate
 * @returns Whether style is valid
 */
export function isValidTextStyle(style: unknown): style is TextStyle;

/**
 * Validate SVG export configuration
 *
 * @param config - Configuration to validate
 * @returns Whether configuration is valid
 */
export function isValidExportConfig(config: unknown): config is SVGExportConfig;

/**
 * Sanitize user input for SVG safety
 *
 * @param text - Text to sanitize
 * @returns Sanitized text safe for SVG
 */
export function sanitizeTextForSVG(text: string): string;
```

---

## Custom Hooks

### `useFonts` (`hooks/useFonts.ts`)

```typescript
import { Font, FontFilter, UseFontsReturn } from '../types';

/**
 * Hook for managing font state and operations
 *
 * @param initialFonts - Initial font collection
 * @returns Font management utilities
 */
export function useFonts(initialFonts?: Font[]): UseFontsReturn;
```

**Usage**:
```typescript
const { fonts, selectedFont, selectFont, loadFont, filterFonts } = useFonts();
```

---

### `useSignature` (`hooks/useSignature.ts`)

```typescript
import { Font, UseSignatureReturn } from '../types';

/**
 * Hook for managing signature state
 *
 * @param initialFont - Initial selected font
 * @returns Signature management utilities
 */
export function useSignature(initialFont?: Font): UseSignatureReturn;
```

**Usage**:
```typescript
const {
  text,
  setText,
  textStyle,
  updateTextStyle,
  downloadSignature
} = useSignature();
```

---

### `useFontLoader` (`hooks/useFontLoader.ts`)

```typescript
import { Font } from '../types';

interface UseFontLoaderReturn {
  loadFont: (font: Font) => Promise<void>;
  isLoading: boolean;
  loadedFonts: Set<string>;
  error: string | null;
}

/**
 * Hook for loading fonts dynamically
 *
 * @returns Font loading utilities
 */
export function useFontLoader(): UseFontLoaderReturn;
```

---

### `useTextMeasurement` (`hooks/useTextMeasurement.ts`)

```typescript
import { TextDimensions, TextMeasurementOptions } from '../types';

interface UseTextMeasurementReturn {
  measure: (text: string, options: TextMeasurementOptions) => TextDimensions;
  dimensions: TextDimensions | null;
  isReady: boolean;
}

/**
 * Hook for measuring text dimensions
 *
 * @returns Text measurement utilities
 */
export function useTextMeasurement(): UseTextMeasurementReturn;
```

---

## Data/Configuration

### `data/fonts.ts`

```typescript
import { Font } from '../types';

/**
 * Curated collection of serif fonts for signatures
 */
export const SERIF_FONTS: readonly Font[] = [
  {
    id: 'playfair-display',
    name: 'Playfair Display',
    family: 'Playfair Display, serif',
    category: 'serif',
    weights: [400, 500, 600, 700, 800, 900],
    styles: ['normal', 'italic'],
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap',
    metadata: {
      designer: 'Claus Eggers Sørensen',
      license: 'OFL',
      tags: ['elegant', 'formal', 'display'],
    },
  },
  // ... more fonts
] as const;

/**
 * Get all available fonts
 */
export function getAllFonts(): Font[];

/**
 * Get fonts by category
 */
export function getFontsByCategory(category: Font['category']): Font[];
```

---

## Type Safety Best Practices

### 1. **Use Discriminated Unions for Actions**
The `SignatureAction` type uses discriminated unions for type-safe state updates:

```typescript
function reducer(state: SignatureState, action: SignatureAction): SignatureState {
  switch (action.type) {
    case 'SET_TEXT':
      // TypeScript knows payload is string
      return { ...state, text: action.payload };
    case 'SELECT_FONT':
      // TypeScript knows payload is Font
      return { ...state, selectedFont: action.payload };
    // ...
  }
}
```

### 2. **Leverage Type Guards**
Use the provided type guards for runtime validation:

```typescript
if (isFontWeight(value)) {
  // value is guaranteed to be FontWeight
  updateTextStyle({ fontWeight: value });
}
```

### 3. **Strict Null Checks**
Always handle nullable types explicitly:

```typescript
const font = fonts.find(f => f.id === fontId);
if (font) {
  // Safe to use font here
  selectFont(font);
}
```

### 4. **Generic Constraints**
Use generic constraints for reusable utilities:

```typescript
function createExporter<T extends ExportFormat>(
  format: T
): (text: string, style: TextStyle, config: SVGExportConfig) => Promise<void> {
  return async (text, style, config) => {
    await exportSignature(text, style, format, config);
  };
}
```

### 5. **Const Assertions**
Use const assertions for immutable data:

```typescript
const DEFAULT_PADDING = {
  top: 20,
  right: 40,
  bottom: 20,
  left: 40,
} as const;

// Type is: { readonly top: 20; readonly right: 40; ... }
```

---

## Extension Points

### Adding New Fonts
Simply add to the `SERIF_FONTS` array with type safety:

```typescript
const newFont: Font = {
  id: 'new-font',
  name: 'New Font',
  // TypeScript ensures all required fields are present
  // ...
};
```

### Adding New Export Formats
1. Update `ExportFormat` type
2. Implement format handler
3. Update `exportSignature` function

### Adding Text Effects
1. Extend `TextStyle` interface
2. Update `DEFAULT_TEXT_STYLE`
3. Implement in `generateSVG`

---

## Testing Recommendations

### Type Testing
```typescript
import { expectType, expectError } from 'tsd';
import { Font, FontWeight } from './types';

// Ensure type safety in tests
expectType<FontWeight>(400);
expectError<FontWeight>(450); // Not a valid weight
```

### Component Testing
```typescript
import { render } from '@testing-library/react';
import { FontPreview } from './components/FontPreview';
import type { Font } from './types';

const mockFont: Font = {
  // TypeScript ensures this matches Font interface
  // ...
};

test('renders font preview', () => {
  render(<FontPreview font={mockFont} text="Test" />);
  // ...
});
```

---

## Performance Considerations

1. **Font Loading**: Use `useFontLoader` with intersection observer for lazy loading
2. **Text Measurement**: Cache measurements in `useTextMeasurement`
3. **SVG Generation**: Memoize results when text/style haven't changed
4. **Gallery Rendering**: Consider virtualization for large font lists
5. **Export Operations**: Run in web worker for heavy SVG processing

---

## File Structure Summary

```
signaturizer/
├── types.ts                        # All shared types (created)
├── ARCHITECTURE.md                 # This file
├── src/
│   ├── components/
│   │   ├── SignatureInput.tsx
│   │   ├── FontPreview.tsx
│   │   ├── FontGallery.tsx
│   │   ├── ExportButton.tsx
│   │   └── SignatureEditor.tsx
│   ├── hooks/
│   │   ├── useFonts.ts
│   │   ├── useSignature.ts
│   │   ├── useFontLoader.ts
│   │   └── useTextMeasurement.ts
│   ├── utils/
│   │   ├── svg.ts
│   │   ├── textMeasurement.ts
│   │   ├── fonts.ts
│   │   ├── export.ts
│   │   └── validation.ts
│   ├── data/
│   │   └── fonts.ts
│   └── App.tsx
├── tsconfig.json
└── package.json
```
