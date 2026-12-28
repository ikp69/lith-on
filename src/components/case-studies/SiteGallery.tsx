import Image from "next/image";
import { cn } from "@/lib/utils";

export interface SitePhoto {
  src: string;
  alt: string;
  /** Short label shown on the photo. */
  caption: string;
  width: number;
  height: number;
}

export interface SiteGalleryPhotos {
  /** Large photo on the left, about 4:3. */
  lead: SitePhoto;
  /** Wide photo at the top right, about 2.2:1. */
  wide: SitePhoto;
  /** Two landscape photos under it, about 12:7. */
  pair: [SitePhoto, SitePhoto];
  /** Bottom row. The first is landscape, the others portrait; on phones the first takes the full width. */
  row: SitePhoto[];
}

/** Shared shape of the portrait tiles, so they line up on phones too. */
const PORTRAIT = 0.85;

function Photo({ photo, sizes, priority = false, className, style }: { photo: SitePhoto; sizes: string; priority?: boolean; className?: string; style?: React.CSSProperties }) {
  return (
    <figure className={cn("relative overflow-hidden rounded-media bg-surface", className)} style={{ aspectRatio: `${photo.width}/${photo.height}`, ...style }}>
      <Image src={photo.src} alt={photo.alt} fill priority={priority} sizes={sizes} quality={80} className="object-cover" />
      <figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded-full bg-black/60 px-2.5 py-1 text-[12px] leading-tight font-[500] text-white backdrop-blur-sm sm:bottom-3 sm:left-3">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

/**
 * Site photographs as one mosaic, shown right under the case-study heading
 * (owner, 28 Dec 2026). Each tile keeps its photo's own shape, so nothing is
 * cropped by more than a few pixels.
 */
export function SiteGallery({ photos: { lead, wide, pair, row } }: { photos: SiteGalleryPhotos }) {
  return (
    <div className="space-y-3 lg:space-y-4">
      <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
        <Photo photo={lead} priority sizes="(min-width: 1024px) 50vw, 100vw" className="lg:!aspect-auto lg:h-full" />
        <div className="grid content-start gap-3 lg:gap-4">
          <Photo photo={wide} priority sizes="(min-width: 1024px) 50vw, 100vw" />
          <div className="grid grid-cols-2 gap-3 lg:gap-4">
            {pair.map((p) => (
              <Photo key={p.src} photo={p} sizes="(min-width: 1024px) 25vw, 50vw" />
            ))}
          </div>
        </div>
      </div>
      {/* From 640px the widths follow the photo ratios, so every tile in the row has the same height. */}
      <div className="grid grid-cols-3 gap-3 sm:flex lg:gap-4">
        {row.map((p, i) => (
          <Photo
            key={p.src}
            photo={p}
            sizes={i === 0 ? "(min-width: 640px) 42vw, 100vw" : "(min-width: 640px) 20vw, 33vw"}
            className={i === 0 ? "col-span-3" : undefined}
            style={i === 0 ? { flex: `${p.width / p.height} 1 0` } : { flex: `${PORTRAIT} 1 0`, aspectRatio: PORTRAIT }}
          />
        ))}
      </div>
    </div>
  );
}
