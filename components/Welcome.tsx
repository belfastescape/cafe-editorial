import Image from "next/image";
import { brand, welcome } from "@/data/content";

export default function Welcome() {
  return (
    <section
      id="welcome"
      className="px-5 sm:px-16 py-[clamp(72px,11vw,150px)]"
    >
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[clamp(30px,7vw,44px)] md:gap-[clamp(36px,6vw,90px)] items-center">
        <div className="relative">
          <div className="relative aspect-[4/5]">
            <Image
              src={welcome.image}
              alt="Inside MORO"
              fill
              className="object-cover"
            />
          </div>
          <div
            className="absolute top-5 -right-3.5 bg-[#a8492a] text-[#f7f2e8] px-2 py-3.5 text-[11px] tracking-[0.24em] uppercase"
            style={{ writingMode: "vertical-rl" }}
          >
            {brand.estYear}
          </div>
        </div>
        <div>
          <div className="text-xs tracking-[0.28em] uppercase text-[#a8492a] mb-[22px]">
            {welcome.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-cormorant)] font-normal leading-[1.08] tracking-[-0.01em] text-[clamp(32px,4.3vw,56px)]">
            {welcome.heading}
          </h2>
          {welcome.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`${i === 0 ? "mt-[26px]" : "mt-[18px]"} text-[17px] leading-[1.75] text-[#4a4236] max-w-[520px]`}
            >
              {p}
            </p>
          ))}
          <div className="mt-8 font-[family-name:var(--font-cormorant)] italic text-[27px]">
            {welcome.signature}
          </div>
        </div>
      </div>
    </section>
  );
}
