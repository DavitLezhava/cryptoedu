"use client";

import React, { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#12132A] text-white flex items-center justify-center px-4 py-16 font-sans">
        <div className="max-w-md w-full text-center space-y-5 rounded-2xl bg-slate-900 border border-slate-800 p-8 shadow-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            CryptoLearn
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Application error
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            A critical error occurred while loading the application. Please try
            reloading this view.
          </p>
          {error?.digest && (
            <p className="text-xs font-mono text-slate-500">
              Error ID: {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold shadow-lg cursor-pointer"
          >
            Reload view
          </button>
        </div>
      </body>
    </html>
  );
}