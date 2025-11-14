import { useEffect, useState } from 'react';
import { Font, ExportFormat } from '../types';
import { loadGoogleFont } from '../utils/svg';

interface FontPreviewProps {
  font: Font;
  text: string;
  onDownload: (font: Font, format: ExportFormat) => void;
}

/**
 * FontPreview component displays text in a specific font with download capability
 */
export function FontPreview({ font, text, onDownload }: FontPreviewProps) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (font.googleFontsUrl) {
      loadGoogleFont(font.googleFontsUrl)
        .then(() => {
          setFontLoaded(true);
          setLoadError(false);
        })
        .catch((error) => {
          console.error(`Failed to load font ${font.name}:`, error);
          setLoadError(true);
        });
    } else {
      setFontLoaded(true);
    }
  }, [font]);

  const handleDownloadSVG = () => {
    onDownload(font, 'svg');
  };

  const handleDownloadPNG = () => {
    onDownload(font, 'png');
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 hover:border-indigo-400 transition-all duration-200 overflow-hidden group">
      {/* Preview Area */}
      <div className="p-8 bg-gray-50 min-h-[120px] flex items-center justify-center relative">
        {!text ? (
          <p className="text-gray-400 italic text-sm">Enter text above</p>
        ) : loadError ? (
          <p className="text-red-500 text-sm">Failed to load font</p>
        ) : (
          <div
            className={`text-4xl transition-opacity duration-300 ${
              fontLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              fontFamily: font.family,
              fontWeight: 400,
            }}
          >
            {text}
          </div>
        )}
      </div>

      {/* Font Info and Download Buttons */}
      <div className="p-4 bg-white flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">{font.name}</h3>
          <p className="text-xs text-gray-500 capitalize">{font.category}</p>
        </div>
        <div className="ml-4 flex gap-2">
          {/* SVG Download Button */}
          <button
            onClick={handleDownloadSVG}
            disabled={!text || loadError}
            className="p-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            aria-label={`Download ${font.name} signature as SVG`}
            title="Download SVG"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span className="sr-only">SVG</span>
          </button>
          {/* PNG Download Button */}
          <button
            onClick={handleDownloadPNG}
            disabled={!text || loadError}
            className="p-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            aria-label={`Download ${font.name} signature as PNG`}
            title="Download PNG"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="sr-only">PNG</span>
          </button>
        </div>
      </div>
    </div>
  );
}
