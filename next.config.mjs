/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,

  // React Compiler memoises components automatically (Next 16).
  reactCompiler: true,

  images: {
    // Images are served as-is from /public. Turning optimization on would
    // serve resized WebP/AVIF (big LCP win) but counts against the host's
    // image-optimization quota — decide before enabling.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "admin.tis.edu.in", pathname: "/**" },
      { protocol: "https", hostname: "tis.edu.in", pathname: "/**" },
      { protocol: "https", hostname: "blog.tis.edu.in", pathname: "/**" },
      { protocol: "https", hostname: "tis-blog-assets.s3.ap-south-1.amazonaws.com", pathname: "/**" },
    ],
  },

  async headers() {
    // Public files get `max-age=0` by default. Page images rarely change, so
    // let browsers/CDN reuse them for a week. If you replace an image, give
    // the new file a new name.
    const cacheImages = [
      { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
    ];
    return [
      { source: "/pages/:path*", headers: cacheImages },
      { source: "/common/:path*", headers: cacheImages },
    ];
  },
};

export default nextConfig;
