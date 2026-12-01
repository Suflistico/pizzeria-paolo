import React, { useState } from "react";

export default function ProductImage({
  pizza,
  className,
  decorative = false,
  lazy = false,
}) {
  const [fallback, setFallback] = useState(false);
  const base = process.env.PUBLIC_URL || "";
  return (
    <img
      src={`${base}${fallback ? "/mamm-mia.jpg" : pizza.img}`}
      alt={decorative ? "" : pizza.name}
      className={className}
      loading={lazy ? "lazy" : "eager"}
      onError={() => {
        if (!fallback) setFallback(true);
      }}
    />
  );
}
