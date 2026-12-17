"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";

export interface FallbackImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string;
  fallbackSrc?: string;
}

export default function FallbackImage({
  src,
  fallbackSrc = "/flagship-tower.jpg",
  alt,
  className = "object-cover",
  ...rest
}: FallbackImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const resolvedSrc = !src || failedSrc === src ? fallbackSrc : src;

  const handleError = () => {
    if (resolvedSrc !== fallbackSrc) {
      setFailedSrc(src);
    }
  };

  return (
    <Image
      {...rest}
      src={resolvedSrc}
      alt={alt}
      className={className}
      onError={handleError}
    />
  );
}
