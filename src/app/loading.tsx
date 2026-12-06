export default function Loading() {
  return (
    <div className="flex items-center justify-center py-24" role="status" aria-label="Loading">
      <div className="w-8 h-8 border-4 border-border border-t-primary rounded-full animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
