// Settings page — Server Component wrapper.
// The form itself is a Client Component (needs useState for validation).
import type { Metadata } from "next";
import SettingsForm from "./SettingsForm";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary mb-2">Settings</h1>
        <p className="text-muted">
          Update your profile information below.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-border shadow-sm p-6">
        <SettingsForm />
      </div>
    </div>
  );
}
