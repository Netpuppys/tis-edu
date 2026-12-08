"use client";

// Shown (inside the site navbar/footer) when a page fails to render, e.g. the
// blog API is down. The response keeps its 5xx status so search engines retry.
export default function PageError({ reset }) {
  return (
    <div
      style={{ fontFamily: "TT Chocolates" }}
      className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-40 pb-20"
    >
      <h1 className="font-[Mirador800] text-[#b90124] text-[clamp(32px,6vw,64px)] leading-tight">
        Something went wrong
      </h1>
      <p className="mt-4 text-lg text-gray-700 max-w-xl">
        We couldn&apos;t load this page right now. Please try again in a moment.
      </p>
      <div className="mt-8 flex gap-4">
        <button onClick={reset} className="bg-[#b90124] text-white px-8 py-3 rounded-md font-semibold">
          Try again
        </button>
        {/* A full page load, not client navigation, so the failed state is cleared. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="border border-[#b90124] text-[#b90124] px-8 py-3 rounded-md font-semibold">
          Back to Home
        </a>
      </div>
    </div>
  );
}
