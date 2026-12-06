import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto text-center py-24 px-4">
      <p className="text-6xl mb-4" aria-hidden="true">404</p>
      <h1 className="text-2xl font-bold mb-2">Page not found</h1>
      <p className="text-muted mb-8">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-block px-6 py-2.5 bg-primary text-white rounded-md font-medium hover:bg-primary-hover transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
