"use client";
// error.tsx must be a Client Component (Next.js requirement).

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="max-w-md mx-auto text-center py-24 px-4">
      <p className="text-5xl mb-4" aria-hidden="true">⚠️</p>
      <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
      <p className="text-muted mb-8">
        An unexpected error occurred. The issue has been logged.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={reset}
          className="px-6 py-2.5 bg-primary text-white rounded-md font-medium hover:bg-primary-hover transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 border border-border text-muted rounded-md font-medium hover:border-primary hover:text-primary transition-colors"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
