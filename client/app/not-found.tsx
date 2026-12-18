"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Home, LogIn } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-600 px-6 py-24 text-zinc-100 selection:bg-zinc-800 selection:text-zinc-100">
      <div className="w-full max-w-md">
        {/* Status Code */}
        <p className="font-mono text-sm font-medium text-zinc-100">404</p>

        {/* Heading */}
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
          Page not found
        </h1>

        {/* Copy */}
        <p className="mt-4 text-sm leading-relaxed text-zinc-100">
          We couldn’t find the page you’re looking for. It might have been
          moved, deleted, or the URL could be slightly off.
        </p>

        {/* Divider */}
        <hr className="my-8 border-zinc-800/80" />

        {/* Primary Actions */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
          >
            <Home className="h-4 w-4" />
            Back to home
          </Link>

          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-blue-500/40 bg-transparent px-4 text-sm font-medium text-blue-300 transition-colors hover:border-blue-400 hover:bg-blue-500/10 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f1c]"
          >
            <LogIn className="h-4 w-4" />
            Sign in
          </Link>
        </div>

        {/* Secondary Action */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-8 inline-flex items-center gap-1.5 text-sm text-zinc-100 transition-colors hover:text-blue-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Go back to previous page
        </button>
      </div>
    </main>
  );
}
