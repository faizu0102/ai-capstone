// Health page — Server Component.
// Fetches real external data on the server and renders the result.
// No "use client" needed — no interactivity required.

import type { Metadata } from "next";
import Link from "next/link";
import { fetchHealthData } from "@/lib/health";

export const metadata: Metadata = {
  title: "Health Check",
};

// Revalidate every 30 seconds so the page stays fresh without full rebuild
export const revalidate = 30;

export default async function HealthPage() {
  const result = await fetchHealthData();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary mb-2">Health Check</h1>
        <p className="text-muted">
          Verifies that the application is running and can reach external services.
        </p>
      </div>

      {/* Application status */}
      <div className="bg-white rounded-lg border border-border shadow-sm p-6 mb-4">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-success inline-block" aria-hidden="true" />
          Application Status
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div>
            <dt className="text-muted font-medium">Status</dt>
            <dd className="text-success font-semibold">✅ Running</dd>
          </div>
          <div>
            <dt className="text-muted font-medium">Environment</dt>
            <dd className="font-mono">{process.env.NODE_ENV ?? "unknown"}</dd>
          </div>
          <div>
            <dt className="text-muted font-medium">Page checked at</dt>
            <dd className="font-mono text-xs">{result.fetchedAt}</dd>
          </div>
          <div>
            <dt className="text-muted font-medium">API endpoint</dt>
            <dd>
              <Link
                href="/api/health"
                className="text-primary underline hover:no-underline text-xs font-mono"
                target="_blank"
              >
                /api/health ↗
              </Link>
            </dd>
          </div>
        </dl>
      </div>

      {/* External data fetch */}
      <div className={`bg-white rounded-lg border shadow-sm p-6 ${
        result.ok ? "border-border" : "border-error"
      }`}>
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <span
            className={`w-3 h-3 rounded-full inline-block ${
              result.ok ? "bg-success" : "bg-error"
            }`}
            aria-hidden="true"
          />
          External API
          <span className={`text-sm font-normal ${result.ok ? "text-success" : "text-error"}`}>
            ({result.ok ? "reachable" : "unreachable"})
          </span>
        </h2>

        <p className="text-sm text-muted mb-4">
          Source:{" "}
          <span className="font-mono text-xs">
            {process.env.HEALTH_DATA_URL ||
              "https://jsonplaceholder.typicode.com/todos/1"}
          </span>
        </p>

        {result.ok && result.data ? (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div>
              <dt className="text-muted font-medium">Record ID</dt>
              <dd className="font-mono">{result.data.id}</dd>
            </div>
            <div>
              <dt className="text-muted font-medium">User ID</dt>
              <dd className="font-mono">{result.data.userId}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted font-medium">Title</dt>
              <dd>{result.data.title}</dd>
            </div>
            <div>
              <dt className="text-muted font-medium">Completed</dt>
              <dd>{result.data.completed ? "Yes" : "No"}</dd>
            </div>
          </dl>
        ) : (
          <div
            role="alert"
            className="p-4 bg-red-50 border border-error rounded-md text-sm text-error"
          >
            <strong>Fetch failed:</strong> {result.error}
          </div>
        )}
      </div>
    </div>
  );
}
