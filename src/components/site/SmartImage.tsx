import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { FALLBACK_IMAGE } from "@/lib/site-data";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  priority?: boolean;
};

/** Image that swaps to the bundled fallback artwork when its source fails to load. */
export function SmartImage({ src, alt, priority = false, ...rest }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    // An image that failed before the page became interactive fires no error event.
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  return (
    <img
      ref={ref}
      src={failed || !src ? FALLBACK_IMAGE : src}
      alt={alt ?? ""}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
