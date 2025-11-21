'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const generateImage = async () => {
    setLoading(true);
    setError('');
    setImageUrl('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();
      setImageUrl(data.output);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Professional Studio Portrait Generator
          </h1>
          <p className="text-center text-gray-400 mb-12">
            High-contrast black and white studio photography with dramatic perspective
          </p>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Portrait Specifications</h2>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>High-contrast black and white studio portrait</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Stylish subject in mid-stride with combat boots</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Extreme low-angle (worm's-eye view) with wide-angle lens</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Pure white background with high-key studio lighting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Dynamic pose with dramatic forced perspective</span>
                </li>
              </ul>
            </div>

            <button
              onClick={generateImage}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Portrait...
                </span>
              ) : (
                'Generate Portrait'
              )}
            </button>

            {error && (
              <div className="mt-6 p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-200">
                <p className="font-semibold">Error:</p>
                <p>{error}</p>
              </div>
            )}

            {imageUrl && (
              <div className="mt-8">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-2xl border-4 border-gray-700">
                  <Image
                    src={imageUrl}
                    alt="Generated portrait"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <a
                  href={imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block text-center text-blue-400 hover:text-blue-300 underline"
                >
                  Open full resolution image
                </a>
              </div>
            )}
          </div>

          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>Powered by AI image generation technology</p>
          </div>
        </div>
      </div>
    </main>
  );
}
