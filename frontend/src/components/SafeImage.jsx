import { useState } from "react";
import { ImageIcon } from "lucide-react";

export default function SafeImage({
  src,
  alt,
  width,
  height,
  className = "",
  fallbackClassName = "",
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={`${alt} image unavailable`}
        className={`flex items-center justify-center bg-slate-100 text-slate-400 ${fallbackClassName || className}`}
      >
        <ImageIcon aria-hidden="true" className="h-8 w-8" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
