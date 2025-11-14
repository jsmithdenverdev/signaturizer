import { TextStyle, SVGExportConfig, DEFAULT_EXPORT_CONFIG } from '../types';

/**
 * Measures the dimensions of text using canvas
 */
export function measureText(
  text: string,
  fontFamily: string,
  fontSize: number,
  fontWeight: number
): { width: number; height: number } {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  if (!context) {
    // Fallback dimensions if canvas is not available
    return { width: text.length * fontSize * 0.6, height: fontSize };
  }

  context.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  const metrics = context.measureText(text);

  const width = metrics.width;
  const height = fontSize * 1.2; // Approximate height based on font size

  return { width, height };
}

/**
 * Fetches Google Font CSS and converts font URLs to base64 data URIs
 * This ensures fonts are properly embedded in SVG for PNG conversion
 */
async function fetchGoogleFontCSS(fontUrl: string): Promise<string> {
  try {
    // Fetch the CSS with a user agent that requests woff2 format
    const response = await fetch(fontUrl);
    let css = await response.text();

    // Find all font URLs in the CSS and convert them to base64 data URIs
    const fontUrlRegex = /url\((https:\/\/[^)]+)\)/g;
    const fontUrls = [...css.matchAll(fontUrlRegex)].map(match => match[1]);

    // Fetch and convert each font file to base64
    for (const url of fontUrls) {
      try {
        const fontResponse = await fetch(url);
        const fontBlob = await fontResponse.blob();
        const base64 = await blobToBase64(fontBlob);

        // Determine the font format from the URL
        const format = url.includes('.woff2') ? 'woff2' : 'woff';
        const dataUri = `data:font/${format};charset=utf-8;base64,${base64}`;

        // Replace the URL in the CSS
        css = css.replace(url, dataUri);
      } catch (fontError) {
        console.error(`Failed to fetch font: ${url}`, fontError);
      }
    }

    return css;
  } catch (error) {
    console.error('Failed to fetch Google Font CSS:', error);
    return '';
  }
}

/**
 * Converts a Blob to base64 string
 */
function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Generates an SVG string from text and style configuration
 */
export function generateSVG(
  text: string,
  textStyle: TextStyle,
  config: Partial<SVGExportConfig> = {},
  fontCSS: string = ''
): string {
  const fullConfig = { ...DEFAULT_EXPORT_CONFIG, ...config };
  const { width, height, backgroundColor, embedFonts } = fullConfig;

  // Calculate text position (centered)
  const textX = width / 2;
  const textY = height / 2 + textStyle.fontSize / 3; // Adjust for baseline

  // Build SVG string
  const bgRect = backgroundColor
    ? `<rect width="${width}" height="${height}" fill="${backgroundColor}"/>`
    : '';

  const letterSpacingAttr = textStyle.letterSpacing
    ? `letter-spacing="${textStyle.letterSpacing}em"`
    : '';

  // Include font CSS in a style tag if embedFonts is true and fontCSS is provided
  const styleTag = embedFonts && fontCSS
    ? `<defs>
    <style type="text/css">
      ${fontCSS}
    </style>
  </defs>`
    : '';

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${styleTag}
  ${bgRect}
  <text
    x="${textX}"
    y="${textY}"
    font-family="${textStyle.fontFamily}"
    font-size="${textStyle.fontSize}"
    font-weight="${textStyle.fontWeight}"
    font-style="${textStyle.fontStyle}"
    fill="${textStyle.color}"
    text-anchor="middle"
    dominant-baseline="middle"
    ${letterSpacingAttr}
  >${escapeXml(text)}</text>
</svg>`;

  return svg;
}

/**
 * Escapes special XML characters in text
 */
function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Converts SVG string to a data URL
 */
export function svgToDataUrl(svgString: string): string {
  const encoded = encodeURIComponent(svgString);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

/**
 * Creates a Blob from SVG string
 */
export function svgToBlob(svgString: string): Blob {
  return new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
}

/**
 * Triggers a download of the SVG file with embedded fonts
 */
export async function downloadSVG(
  text: string,
  textStyle: TextStyle,
  config: Partial<SVGExportConfig> = {},
  fontUrl?: string
): Promise<void> {
  const fullConfig = { ...DEFAULT_EXPORT_CONFIG, ...config };
  let fontCSS = '';

  // Fetch font CSS if embedFonts is enabled and fontUrl is provided
  if (fullConfig.embedFonts && fontUrl) {
    fontCSS = await fetchGoogleFontCSS(fontUrl);
  }

  const svgString = generateSVG(text, textStyle, config, fontCSS);
  const blob = svgToBlob(svgString);
  const url = URL.createObjectURL(blob);

  const fileName = config.fileName || 'signature';
  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.svg`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Clean up the URL object
  setTimeout(() => URL.revokeObjectURL(url), 100);
}

/**
 * Converts SVG to PNG using canvas with proper font loading
 */
async function svgToPNG(
  svgString: string,
  width: number,
  height: number,
  scale: number = 2
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Failed to get canvas context'));
      return;
    }

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      // Wait for fonts to load in the SVG before rendering to canvas
      // Increased timeout to ensure embedded base64 fonts are loaded
      setTimeout(() => {
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);

        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to convert canvas to blob'));
          }
        }, 'image/png');
      }, 500);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load SVG image'));
    };

    img.src = url;
  });
}

/**
 * Triggers a download of the PNG file
 */
export async function downloadPNG(
  text: string,
  textStyle: TextStyle,
  config: Partial<SVGExportConfig> = {},
  fontUrl?: string
): Promise<void> {
  const fullConfig = { ...DEFAULT_EXPORT_CONFIG, ...config };
  let fontCSS = '';

  // Fetch font CSS if embedFonts is enabled and fontUrl is provided
  if (fullConfig.embedFonts && fontUrl) {
    fontCSS = await fetchGoogleFontCSS(fontUrl);
  }

  const svgString = generateSVG(text, textStyle, config, fontCSS);

  // Convert SVG to PNG
  const blob = await svgToPNG(svgString, fullConfig.width, fullConfig.height, 2);
  const url = URL.createObjectURL(blob);

  const fileName = config.fileName || 'signature';
  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.png`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Clean up the URL object
  setTimeout(() => URL.revokeObjectURL(url), 100);
}

/**
 * Loads a Google Font dynamically
 */
export function loadGoogleFont(fontUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    // Check if already loaded
    const existingLink = document.querySelector(`link[href="${fontUrl}"]`);
    if (existingLink) {
      resolve();
      return;
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = fontUrl;

    link.onload = () => resolve();
    link.onerror = () => reject(new Error(`Failed to load font: ${fontUrl}`));

    document.head.appendChild(link);
  });
}
