"use client";

import NextImage, { type ImageProps } from "next/image";
import imageLoader from "@/lib/image-loader";

/**
 * next/image with the Unsplash-aware loader applied explicitly.
 * Use this everywhere instead of importing next/image directly.
 */
export default function Image(props: ImageProps) {
  return <NextImage loader={imageLoader} {...props} />;
}
