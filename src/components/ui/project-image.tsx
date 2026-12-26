"use client";

import { useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type ProjectImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
};

export function ProjectImage({ src, alt, className, imgClassName, eager = false }: ProjectImageProps) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // If the image is already in cache, skip the shimmer entirely.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg bg-card",
        className
      )}
    >
      {!loaded && <Skeleton className="absolute inset-0 h-full w-full" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition-[opacity,transform] duration-500",
          imgClassName,
          loaded ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}
