"use client";

import { useState } from "react";
import Image from "next/image";
import { licenseUrls, type PlantPhoto } from "@/data/photos";
import { PlantArt } from "./PlantArt";

// Shows the plant's photos first, with the signature watercolor art as the last
// view (or the only one, until photos are added).
// Photos live at /public/plants/<slug>/1.jpg, 2.jpg, ... — set the plant's
// `photoCount` in src/data/plants.ts to how many you've added. Alt text and
// photographer credits come from src/data/photos.ts.
export default function ProductGallery({
  slug,
  common,
  photoCount,
  photos: details = [],
}: {
  slug: string;
  common: string;
  photoCount: number;
  photos?: PlantPhoto[];
}) {
  const photos = Array.from(
    { length: photoCount },
    (_, i) => `/plants/${slug}/${i + 1}.jpg`,
  );

  // Views 0..n-1 are photos; view n is always the outline.
  const [active, setActive] = useState(0);
  const showingOutline = active === photos.length;
  const detail = showingOutline ? undefined : details[active];
  const credit = detail?.credit;

  return (
    <div>
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-sm border border-mist bg-linen/40">
        {showingOutline ? (
          <>
            <PlantArt slug={slug} className="h-4/5 w-auto" />
            {photoCount === 0 && (
              <span className="absolute bottom-4 left-0 right-0 text-center font-serif text-xs uppercase tracking-widest text-clay">
                Photographs coming soon
              </span>
            )}
          </>
        ) : (
          <Image
            src={photos[active]}
            alt={detail?.alt ?? `${common} — photo ${active + 1}`}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
            style={{ objectPosition: detail?.position }}
          />
        )}
      </div>

      {/* Photographer credit — required by the CC BY / BY-SA licenses */}
      {credit && (
        <p className="mt-2 font-serif text-xs text-stone">
          Photo:{" "}
          <a
            href={credit.source}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-ink"
          >
            {credit.author}
          </a>
          ,{" "}
          <a
            href={licenseUrls[credit.license]}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-ink"
          >
            {credit.license}
          </a>{" "}
          (cropped)
        </p>
      )}

      {/* Thumbnails */}
      {photoCount > 0 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {photos.map((src, i) => (
            <Thumb
              key={src}
              selected={active === i}
              onClick={() => setActive(i)}
              label={`Photo ${i + 1}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </Thumb>
          ))}
          <Thumb
            selected={showingOutline}
            onClick={() => setActive(photos.length)}
            label="Illustration"
          >
            <PlantArt slug={slug} className="h-12 w-auto" />
          </Thumb>
        </div>
      )}
    </div>
  );
}

function Thumb({
  children,
  selected,
  onClick,
  label,
}: {
  children: React.ReactNode;
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={selected}
      className={`relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-sm border bg-paper/70 transition-colors ${
        selected ? "border-moss" : "border-mist hover:border-tan"
      }`}
    >
      {children}
    </button>
  );
}
