import { useState } from 'react';
import { FontPreview } from './components/FontPreview';
import { SCRIPT_FONTS } from './data/fonts';
import { downloadSVG, downloadPNG } from './utils/svg';
import { Font, TextStyle, ExportFormat } from './types';

/**
 * Main App Component
 *
 * This is the root component for the Signaturizer application.
 * It manages the signature generation workflow and state.
 */
function App() {
  const [signatureText, setSignatureText] = useState('');

  const handleDownload = async (font: Font, format: ExportFormat) => {
    if (!signatureText) return;

    const textStyle: TextStyle = {
      fontFamily: font.family,
      fontSize: 48,
      fontWeight: 400,
      fontStyle: 'normal',
      color: '#000000',
      letterSpacing: 0,
      lineHeight: 1.2,
      textAlign: 'center',
    };

    const config = {
      width: 800,
      height: 200,
      padding: {
        top: 20,
        right: 40,
        bottom: 20,
        left: 40,
      },
      fileName: `signature-${font.id}`,
      embedFonts: true,
    };

    if (format === 'svg') {
      await downloadSVG(signatureText, textStyle, config, font.googleFontsUrl);
    } else if (format === 'png') {
      await downloadPNG(signatureText, textStyle, config, font.googleFontsUrl);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 pb-16">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Signaturizer
          </h1>
          <p className="text-lg text-gray-600">
            Create beautiful e-signatures in seconds
          </p>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto">
          {/* Input Section */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
            <label
              htmlFor="signature-input"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Enter your name or signature text
            </label>
            <input
              id="signature-input"
              type="text"
              value={signatureText}
              onChange={(e) => setSignatureText(e.target.value)}
              placeholder="John Doe"
              maxLength={50}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors text-lg"
              aria-label="Signature text input"
              autoFocus
            />
            {signatureText && (
              <p className="mt-2 text-sm text-gray-500">
                {signatureText.length} / 50 characters
              </p>
            )}
          </div>

          {/* Font Previews Gallery */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Choose Your Style
            </h2>
            <p className="text-gray-600 mb-6">
              Select from our collection of elegant script fonts and download your signature as SVG
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SCRIPT_FONTS.map((font) => (
                <FontPreview
                  key={font.id}
                  font={font}
                  text={signatureText}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          </div>

          {/* Instructions */}
          {!signatureText && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 text-center">
              <p className="text-indigo-900 font-medium mb-2">
                Get Started
              </p>
              <p className="text-indigo-700 text-sm">
                Enter your name above to see it previewed in multiple elegant fonts.
                Click the download button on any preview to save it as an SVG file.
              </p>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-600 text-sm">
          <p>Built with React, TypeScript, Vite, and Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
