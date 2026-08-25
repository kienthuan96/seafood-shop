"use client";

import { useState } from "react";

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-64 items-center justify-center rounded-xl bg-brand-cream text-9xl sm:h-80">
        {images[activeIndex]}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${name} - ảnh ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={`flex h-16 flex-1 items-center justify-center rounded-lg bg-brand-cream text-3xl transition-opacity ${
                index === activeIndex
                  ? "ring-2 ring-brand-rust"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              {image}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
