"use client";

// SettingsForm is a Client Component because it needs:
// - useState for field values, errors, success state
// - onChange/onSubmit event handlers
// The parent page.tsx remains a Server Component.

import { useState, type FormEvent } from "react";

interface FormErrors {
  name?: string;
  email?: string;
}

export default function SettingsForm() {
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [errors, setErrors]   = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(n: string, e: string): FormErrors {
    const errs: FormErrors = {};
    const trimmedName  = n.trim();
    const trimmedEmail = e.trim();

    if (!trimmedName) {
      errs.name = "Full name is required.";
    } else if (trimmedName.length < 2) {
      errs.name = "Full name must be at least 2 characters.";
    }

    if (!trimmedEmail) {
      errs.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = "Please enter a valid email address.";
    }

    return errs;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess(false);

    const errs = validate(name, email);
    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    // Simulate save (no backend in Foundations phase)
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 600);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>

      {/* Success banner */}
      {success && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 p-4 bg-green-50 border border-success text-success rounded-md text-sm font-medium"
        >
          ✅ Settings saved successfully.
        </div>
      )}

      {/* Full Name field */}
      <div className="mb-5">
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Full Name <span aria-hidden="true" className="text-error">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setSuccess(false); }}
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          autoComplete="name"
          placeholder="Jane Doe"
          className={`w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
            errors.name
              ? "border-error bg-red-50"
              : "border-border bg-white hover:border-primary"
          }`}
        />
        {errors.name && (
          <p
            id="name-error"
            role="alert"
            className="mt-1 text-xs text-error"
          >
            {errors.name}
          </p>
        )}
      </div>

      {/* Email Address field */}
      <div className="mb-6">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email Address <span aria-hidden="true" className="text-error">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setSuccess(false); }}
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          autoComplete="email"
          placeholder="jane@example.com"
          className={`w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
            errors.email
              ? "border-error bg-red-50"
              : "border-border bg-white hover:border-primary"
          }`}
        />
        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="mt-1 text-xs text-error"
          >
            {errors.email}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 px-6 bg-primary text-white font-semibold rounded-md hover:bg-primary-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}
