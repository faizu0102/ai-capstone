// Server-side data fetching helper for the health check page.
// Runs only on the server — never exposed to the browser.

export interface HealthData {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface HealthResult {
  ok: boolean;
  data?: HealthData;
  error?: string;
  fetchedAt: string;
}

export async function fetchHealthData(): Promise<HealthResult> {
  const url =
    process.env.HEALTH_DATA_URL ||
    "https://jsonplaceholder.typicode.com/todos/1";

  try {
    const res = await fetch(url, {
      next: { revalidate: 30 }, // cache for 30s, revalidate in background
      signal: AbortSignal.timeout(5000), // 5-second timeout
    });

    if (!res.ok) {
      return {
        ok: false,
        error: `External API responded with HTTP ${res.status}`,
        fetchedAt: new Date().toISOString(),
      };
    }

    const data: HealthData = await res.json();
    return {
      ok: true,
      data,
      fetchedAt: new Date().toISOString(),
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown fetch error",
      fetchedAt: new Date().toISOString(),
    };
  }
}
