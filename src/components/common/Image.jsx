import { forwardRef } from "react";
import NextImage from "next/image";
import IMAGE_SIZES from "@/lib/generated/image-sizes.json";

/**
 * Drop-in replacement for `next/image` for files in /public.
 *
 * Use plain public paths — no static imports:
 *   <Image src="/pages/about-tis/awards-achievements/2023.webp" alt="..." />
 *
 * `width`/`height` are filled in from the generated manifest
 * (scripts/generate-image-manifest.mjs, runs on predev/prebuild), so images
 * keep their intrinsic size and the browser reserves space before load
 * (no layout shift). Pass width/height yourself for remote images, or `fill`.
 */
const Image = forwardRef(function Image({ src, width, height, fill, ...props }, ref) {
  const size = !fill && typeof src === "string" ? IMAGE_SIZES[src] : undefined;

  return (
    <NextImage
      ref={ref}
      src={src}
      fill={fill}
      width={fill ? undefined : width ?? size?.[0]}
      height={fill ? undefined : height ?? size?.[1]}
      {...props}
    />
  );
});

export default Image;
