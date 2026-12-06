// Home page — Server Component
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto text-center py-16 px-4">
      <h1 className="text-3xl font-bold text-primary mb-4">
        AI Capstone — Foundations
      </h1>
      <p className="text-muted text-lg mb-8">
        An AI-assisted software development capstone project demonstrating
        Next.js, Tailwind CSS, and professional development practices.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 max-w-md mx-auto">
        <Link
          href="/settings"
          className="block p-6 bg-white rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary transition-all"
        >
          <div className="text-3xl mb-2" aria-hidden="true">⚙️</div>
          <h2 className="font-semibold text-lg mb-1">Settings</h2>
          <p className="text-sm text-muted">
            Update your profile name and email address.
          </p>
        </Link>

        <Link
          href="/health"
          className="block p-6 bg-white rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary transition-all"
        >
          <div className="text-3xl mb-2" aria-hidden="true">🏥</div>
          <h2 className="font-semibold text-lg mb-1">Health Check</h2>
          <p className="text-sm text-muted">
            Verify the application and external API are running.
          </p>
        </Link>
      </div>
    </div>
  );
}
