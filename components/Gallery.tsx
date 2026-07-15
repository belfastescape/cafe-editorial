import Image from "next/image";
import { gallery } from "@/data/content";

export default function Gallery() {
  return (
    <section id="gallery" className="px-5 sm:px-16 py-[clamp(72px,11vw,150px)]">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-5 mb-[clamp(36px,5vw,60px)]">
          <div>
            <div className="text-xs tracking-[0.28em] uppercase text-[#a8492a] mb-[18px]">
              {gallery.eyebrow}
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] font-normal leading-none text-[clamp(32px,4.6vw,60px)]">
              {gallery.heading}
            </h2>
          </div>
          <p className="max-w-[340px] text-[15px] leading-[1.7] text-[#4a4236]">
            {gallery.caption}
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[160px] sm:auto-rows-[220px] gap-3.5">
          {gallery.images.map((img, i) => (
            <div
              key={i}
              className="relative"
              style={{
                gridColumn: `span ${img.colSpan}`,
                gridRow: `span ${img.rowSpan}`,
              }}
            >
              <Image
                src={img.src}
                alt="The neighbourhood"
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
