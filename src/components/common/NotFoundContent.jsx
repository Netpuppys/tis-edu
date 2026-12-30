import Link from "next/link";

export default function NotFoundContent() {
  return (
    <>
      {/* Dark band behind the header, which is white on banner pages */}
      <div className="h-60 bg-dark-red" />
      <div
        style={{ fontFamily: "TT Chocolates" }}
        className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20"
      >
        <p className="text-[#b90124] font-[TTChocolatesBold] text-xl">404</p>
        <h1 className="font-[Mirador800] text-[#b90124] text-[clamp(32px,6vw,64px)] leading-tight mt-2">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-gray-700 max-w-xl">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="mt-8 bg-[#b90124] text-white px-8 py-3 rounded-md font-semibold">
          Back to Home
        </Link>
      </div>
    </>
  );
}
