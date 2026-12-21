import { useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Skeleton loading: a shimmering placeholder that the real image fades and sharpens
 * into, instead of the image popping in all at once.
 */
export const FadeImg = ({
  className,
  wrapperClassName,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { wrapperClassName?: string }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className={cn("skeleton block", loaded && "is-loaded", wrapperClassName)}>
      <img
        {...props}
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0 && !loaded) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        className={cn("fade-img", loaded && "is-loaded", className)}
      />
    </span>
  );
};
