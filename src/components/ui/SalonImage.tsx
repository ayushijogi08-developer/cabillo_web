"use client";

import { useEffect, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { getSalonImage, type SalonImageAsset, type SalonImageKey } from "@/data/images";
import { CabilloImageFallback } from "@/components/ui/CabilloImageFallback";

interface SalonImageProps
  extends Omit<ImageProps, "src" | "alt" | "width" | "height" | "sizes"> {
  image: SalonImageKey | SalonImageAsset;
  sizes?: string;
  altOverride?: string;
  containerClassName?: string;
  disableDuotone?: boolean;
  cursorType?: "view" | "plus" | "none";
}

export function SalonImage({
  image,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  altOverride,
  containerClassName = "",
  className = "",
  disableDuotone = false,
  cursorType = "view",
  fill,
  style,
  ...rest
}: SalonImageProps) {
  const asset = typeof image === "string" ? getSalonImage(image) : image;
  const altText = altOverride ?? asset.alt;
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [asset.src]);

  return (
    <div
      data-cursor={cursorType === "none" ? undefined : cursorType}
      className={`${disableDuotone || hasError ? "relative overflow-hidden" : "cabillo-duotone"} ${containerClassName}`}
    >
      {hasError ? (
        <CabilloImageFallback label={altText} />
      ) : (
        <Image
          src={asset.src}
          alt={altText}
          sizes={sizes}
          onError={() => setHasError(true)}
          {...(fill
            ? { fill: true }
            : { width: asset.width, height: asset.height })}
          className={`${disableDuotone ? "" : "cabillo-duotone-img"} object-cover ${className}`}
          style={{
            objectPosition: asset.objectPosition ?? "center center",
            ...style,
          }}
          {...rest}
        />
      )}
    </div>
  );
}
