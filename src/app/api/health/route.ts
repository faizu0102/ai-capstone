// API health endpoint — returns JSON only.
// Safe to expose: no secrets, no credentials.

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      application: "ai-capstone",
      version: "1.0.0",
      environment: process.env.NODE_ENV ?? "unknown",
      timestamp: new Date().toISOString(),
      message: "Application is running.",
    },
    { status: 200 }
  );
}
