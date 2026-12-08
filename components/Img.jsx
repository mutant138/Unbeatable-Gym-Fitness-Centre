"use client";
import { useState, useEffect } from "react";

// Gradient sits behind the photo, so the slot is never blank even if an image fails to load.
export default function Img({ src, alt, className = "", priority = false }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const hasPosition = /(?:^|\s)(absolute|fixed|sticky)(?:\s|$)/.test(className);

  return (
    <div
      className={`${hasPosition ? "" : "relative "}overflow-hidden bg-gradient-to-br from-petrol-2 to-petrol ${className}`}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
