/**
 * Core type definitions for the Signaturizer application
 *
 * This file contains all shared types, interfaces, and enums used across
 * the signature generator application. Designed for extensibility and type safety.
 */

/**
 * Supported font weights in the application
 */
export type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

/**
 * Font style variants
 */
export type FontStyle = 'normal' | 'italic';

/**
 * Supported image export formats
 */
export type ExportFormat = 'svg' | 'png' | 'jpeg';

/**
 * Font definition with all necessary metadata
 *
 * @example
 * const font: Font = {
 *   id: 'playfair',
 *   name: 'Playfair Display',
 *   family: 'Playfair Display, serif',
 *   category: 'serif',
 *   weights: [400, 700],
 *   styles: ['normal', 'italic'],
 *   googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700'
 * }
 */
export interface Font {
  /** Unique identifier for the font */
  id: string;

  /** Display name shown to users */
  name: string;

  /** CSS font-family value */
  family: string;

  /** Font category for organization and filtering */
  category: 'serif' | 'sans-serif' | 'script' | 'handwriting' | 'display';

  /** Available font weights */
  weights: FontWeight[];

  /** Available font styles */
  styles: FontStyle[];

  /** Google Fonts URL for loading the font (optional if using local fonts) */
  googleFontsUrl?: string;

  /** Local font file paths (alternative to Google Fonts) */
  localFontPaths?: {
    woff2?: string;
    woff?: string;
    ttf?: string;
  };

  /** Additional metadata */
  metadata?: {
    /** Font designer/foundry */
    designer?: string;
    /** License information */
    license?: string;
    /** Tags for searchability */
    tags?: string[];
  };
}

/**
 * Configuration for text rendering
 */
export interface TextStyle {
  /** Font family to use */
  fontFamily: string;

  /** Font size in pixels */
  fontSize: number;

  /** Font weight */
  fontWeight: FontWeight;

  /** Font style */
  fontStyle: FontStyle;

  /** Text color in any CSS-compatible format */
  color: string;

  /** Letter spacing in em units */
  letterSpacing?: number;

  /** Line height multiplier */
  lineHeight?: number;

  /** Text alignment */
  textAlign?: 'left' | 'center' | 'right';
}

/**
 * SVG export configuration options
 */
export interface SVGExportConfig {
  /** Width of the SVG canvas in pixels */
  width: number;

  /** Height of the SVG canvas in pixels */
  height: number;

  /** Background color (transparent if undefined) */
  backgroundColor?: string;

  /** Padding around the text in pixels */
  padding?: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };

  /** Whether to include font embedding in SVG */
  embedFonts?: boolean;

  /** File name for the download (without extension) */
  fileName?: string;

  /** Quality for raster exports (0-1), only applies to PNG/JPEG */
  quality?: number;

  /** DPI for raster exports, defaults to 72 */
  dpi?: number;
}

/**
 * Result of SVG generation with metadata
 */
export interface SVGGenerationResult {
  /** SVG content as a string */
  svgContent: string;

  /** Data URL for the SVG */
  dataUrl: string;

  /** Actual dimensions of the generated SVG */
  dimensions: {
    width: number;
    height: number;
  };

  /** Blob object for download */
  blob: Blob;
}

/**
 * Props for the main signature input component
 */
export interface SignatureInputProps {
  /** Current text value */
  value: string;

  /** Callback when text changes */
  onChange: (value: string) => void;

  /** Placeholder text */
  placeholder?: string;

  /** Maximum character length */
  maxLength?: number;

  /** Whether the input is disabled */
  disabled?: boolean;

  /** Custom CSS class name */
  className?: string;

  /** ARIA label for accessibility */
  ariaLabel?: string;
}

/**
 * Props for individual font preview components
 */
export interface FontPreviewProps {
  /** The font to preview */
  font: Font;

  /** Text to display in the preview */
  text: string;

  /** Selected font weight */
  fontWeight?: FontWeight;

  /** Selected font style */
  fontStyle?: FontStyle;

  /** Font size in pixels */
  fontSize?: number;

  /** Text color */
  color?: string;

  /** Whether this preview is selected */
  isSelected?: boolean;

  /** Callback when preview is clicked */
  onClick?: (font: Font) => void;

  /** Callback for download action */
  onDownload?: (font: Font, format: ExportFormat) => void;

  /** Custom CSS class name */
  className?: string;

  /** Show download button */
  showDownloadButton?: boolean;

  /** Custom export configuration */
  exportConfig?: Partial<SVGExportConfig>;
}

/**
 * Props for the font gallery/grid component
 */
export interface FontGalleryProps {
  /** Array of fonts to display */
  fonts: Font[];

  /** Text to preview in all fonts */
  previewText: string;

  /** Currently selected font ID */
  selectedFontId?: string;

  /** Callback when a font is selected */
  onFontSelect?: (font: Font) => void;

  /** Filter by font category */
  categoryFilter?: Font['category'] | 'all';

  /** Search query to filter fonts */
  searchQuery?: string;

  /** Custom CSS class name */
  className?: string;

  /** Number of columns in the grid */
  columns?: number;

  /** Loading state */
  isLoading?: boolean;
}

/**
 * Props for the download/export button component
 */
export interface ExportButtonProps {
  /** Text content to export */
  text: string;

  /** Text style configuration */
  textStyle: TextStyle;

  /** Export format */
  format: ExportFormat;

  /** Export configuration options */
  config?: Partial<SVGExportConfig>;

  /** Button label */
  label?: string;

  /** Whether the button is disabled */
  disabled?: boolean;

  /** Callback before export starts */
  onExportStart?: () => void;

  /** Callback after export completes */
  onExportComplete?: (success: boolean) => void;

  /** Custom CSS class name */
  className?: string;

  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline';
}

/**
 * Application state for signature customization
 */
export interface SignatureState {
  /** Current signature text */
  text: string;

  /** Currently selected font */
  selectedFont: Font | null;

  /** Available fonts */
  fonts: Font[];

  /** Current text style settings */
  textStyle: TextStyle;

  /** Export configuration */
  exportConfig: SVGExportConfig;

  /** Loading state for fonts */
  fontsLoading: boolean;

  /** Error state */
  error: string | null;
}

/**
 * Actions for state management (if using reducer pattern)
 */
export type SignatureAction =
  | { type: 'SET_TEXT'; payload: string }
  | { type: 'SELECT_FONT'; payload: Font }
  | { type: 'SET_FONTS'; payload: Font[] }
  | { type: 'UPDATE_TEXT_STYLE'; payload: Partial<TextStyle> }
  | { type: 'UPDATE_EXPORT_CONFIG'; payload: Partial<SVGExportConfig> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET_STATE' };

/**
 * Options for measuring text dimensions
 */
export interface TextMeasurementOptions {
  /** Font family to measure */
  fontFamily: string;

  /** Font size in pixels */
  fontSize: number;

  /** Font weight */
  fontWeight: FontWeight;

  /** Font style */
  fontStyle: FontStyle;

  /** Letter spacing in em units */
  letterSpacing?: number;
}

/**
 * Result of text dimension measurement
 */
export interface TextDimensions {
  /** Width of the text in pixels */
  width: number;

  /** Height of the text in pixels */
  height: number;

  /** Ascent from baseline in pixels */
  ascent: number;

  /** Descent from baseline in pixels */
  descent: number;
}

/**
 * Configuration for font loading
 */
export interface FontLoadConfig {
  /** Font to load */
  font: Font;

  /** Specific weights to load (loads all if undefined) */
  weights?: FontWeight[];

  /** Specific styles to load (loads all if undefined) */
  styles?: FontStyle[];

  /** Timeout in milliseconds */
  timeout?: number;

  /** Display mode during loading */
  display?: 'auto' | 'block' | 'swap' | 'fallback' | 'optional';
}

/**
 * Result of font loading operation
 */
export interface FontLoadResult {
  /** Whether the font loaded successfully */
  success: boolean;

  /** Font that was loaded */
  font: Font;

  /** Error message if loading failed */
  error?: string;

  /** Time taken to load in milliseconds */
  loadTime?: number;
}

/**
 * Utility type for font filtering
 */
export type FontFilter = {
  /** Filter by category */
  category?: Font['category'];

  /** Filter by search query (matches name or tags) */
  search?: string;

  /** Filter by minimum weight availability */
  minWeight?: FontWeight;

  /** Filter by maximum weight availability */
  maxWeight?: FontWeight;

  /** Filter by style availability */
  hasStyle?: FontStyle;
};

/**
 * Hook return type for useFonts custom hook
 */
export interface UseFontsReturn {
  /** All available fonts */
  fonts: Font[];

  /** Currently selected font */
  selectedFont: Font | null;

  /** Function to select a font */
  selectFont: (font: Font) => void;

  /** Function to load a specific font */
  loadFont: (font: Font) => Promise<FontLoadResult>;

  /** Loading state */
  isLoading: boolean;

  /** Error state */
  error: string | null;

  /** Filter fonts */
  filterFonts: (filter: FontFilter) => Font[];
}

/**
 * Hook return type for useSignature custom hook
 */
export interface UseSignatureReturn {
  /** Current signature text */
  text: string;

  /** Update signature text */
  setText: (text: string) => void;

  /** Current text style */
  textStyle: TextStyle;

  /** Update text style */
  updateTextStyle: (style: Partial<TextStyle>) => void;

  /** Export configuration */
  exportConfig: SVGExportConfig;

  /** Update export configuration */
  updateExportConfig: (config: Partial<SVGExportConfig>) => void;

  /** Generate and download signature */
  downloadSignature: (format: ExportFormat) => Promise<void>;

  /** Reset to default state */
  reset: () => void;
}

/**
 * Default configuration values
 */
export const DEFAULT_TEXT_STYLE: TextStyle = {
  fontFamily: 'serif',
  fontSize: 48,
  fontWeight: 400,
  fontStyle: 'normal',
  color: '#000000',
  letterSpacing: 0,
  lineHeight: 1.2,
  textAlign: 'center',
};

export const DEFAULT_EXPORT_CONFIG: SVGExportConfig = {
  width: 800,
  height: 200,
  padding: {
    top: 20,
    right: 40,
    bottom: 20,
    left: 40,
  },
  embedFonts: true,
  quality: 1,
  dpi: 144,
};

/**
 * Type guard to check if a value is a valid FontWeight
 */
export function isFontWeight(value: unknown): value is FontWeight {
  return typeof value === 'number' && [100, 200, 300, 400, 500, 600, 700, 800, 900].includes(value);
}

/**
 * Type guard to check if a value is a valid ExportFormat
 */
export function isExportFormat(value: unknown): value is ExportFormat {
  return typeof value === 'string' && ['svg', 'png', 'jpeg'].includes(value);
}
