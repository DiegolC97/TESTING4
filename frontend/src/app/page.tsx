'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchHealthCheck();
  }, []);

  const fetchHealthCheck = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/api/health`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      
      const data = await response.json();
      setMessage(data.message);
    } catch (err) {
      setError('Failed to connect to the API');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-8 text-white">
            Welcome to TEST1
          </h1>
          
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-200">
              API Status
            </h2>
            
            {loading && (
              <p className="text-gray-400">Loading...</p>
            )}
            
            {error && (
              <p className="text-red-400">{error}</p>
            )}
            
            {message && (
              <div className="flex items-center justify-center gap-2">
                <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-green-400 font-semibold">{message}</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Frontend
              </h3>
              <p className="text-gray-400">Next.js 14 with TypeScript</p>
            </div>
            
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Backend
              </h3>
              <p className="text-gray-400">FastAPI with Python</p>
            </div>
            
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Database
              </h3>
              <p className="text-gray-400">PostgreSQL 15</p>
            </div>
            
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Docker
              </h3>
              <p className="text-gray-400">Containerized Setup</p>
            </div>
          </div>

          <div className="mt-8">
            <a
              href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/docs`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              View API Documentation
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
