import Image from "next/image";
import Link from "next/link";
import type { Plant } from "@/data/plants";
import { groupMeta } from "@/data/plants";
import { plantPhotos } from "@/data/photos";
import { PlantArt } from "./PlantArt";

// Shows the plant's first photo, or the watercolor art until it has one. The
// photographer is credited under that photo on the page the card links to.
export default function PlantCard({
  plant,
  eager = false,
}: {
  plant: Plant;
  /** Load the photo right away — for cards near the top of a page. */
  eager?: boolean;
}) {
  const photo = plantPhotos[plant.slug]?.[0];

  return (
    <Link
      href={`/plants/${plant.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-mist bg-linen/50 transition-all duration-300 hover:-translate-y-1 hover:border-tan hover:shadow-[0_18px_40px_-24px_rgba(28,27,24,0.45)]"
    >
      {/* Photo panel */}
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-paper/70 p-8">
        {plant.photoCount > 0 ? (
          <Image
            src={`/plants/${plant.slug}/1.jpg`}
            alt={photo?.alt ?? plant.common}
            fill
            sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
            loading={eager ? "eager" : "lazy"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            style={{ objectPosition: photo?.position }}
          />
        ) : (
          <PlantArt
            slug={plant.slug}
            className="h-full w-auto transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 font-serif text-[0.6rem] uppercase tracking-[0.2em] text-stone">
          {groupMeta[plant.group].short}
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col border-t border-mist px-5 py-5">
        <h3 className="font-display text-xl leading-tight text-ink">
          {plant.common}
        </h3>
        <p className="mt-0.5 font-serif text-sm italic text-stone">
          {plant.botanical}
        </p>
        <p className="mt-3 flex-1 font-serif text-sm leading-relaxed text-stone/90">
          {plant.tagline}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-mist/70 pt-3">
          <span className="font-display text-lg text-moss">${plant.price}</span>
          <span className="font-serif text-xs uppercase tracking-widest text-clay">
            {plant.potSize}
          </span>
        </div>
      </div>
    </Link>
  );
}
