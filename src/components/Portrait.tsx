"use client";

import { useState } from "react";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Plain <img> with an initials fallback so a dead URL never breaks a card. */
export function Portrait({
  src,
  name,
  className = "",
  priority = false,
}: {
  src: string;
  name: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={`Portrait of ${name}`}
        className={`flex items-center justify-center bg-neutral-300 font-display text-[22cqw] text-neutral-600 ${className}`}
      >
        {initials(name)}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`Portrait of ${name}`}
      width={128}
      height={128}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
