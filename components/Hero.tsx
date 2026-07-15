import Image from "next/image";
import { brand } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-end overflow-hidden"
    >
      <Image
        src="/images/moro-hero.jpg"
        alt="MORO coffee and kitchen"
        fill
        priority
        className="object-cover animate-kb"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#14100b]/32 via-[#14100b]/5 to-[#14100b]/72" />
      <div className="relative px-5 sm:px-16 pb-12 sm:pb-16 lg:pb-24 text-[#f7f2e8] max-w-[1000px]">
        <div className="animate-rise [animation-delay:.1s] text-[12.5px] tracking-[0.32em] uppercase opacity-85 mb-[22px]">
          {brand.eyebrow}
        </div>
        <h1 className="animate-rise [animation-delay:.2s] font-[family-name:var(--font-cormorant)] font-normal leading-[0.94] tracking-[-0.01em] text-[clamp(52px,9vw,128px)]">
          {brand.heroHeading[0]}
          <br />
          <em className="italic">{brand.heroHeading[1]}</em>
        </h1>
        <p className="animate-rise [animation-delay:.35s] mt-[26px] max-w-[520px] text-[clamp(16px,1.5vw,19px)] leading-relaxed opacity-90">
          {brand.heroSub}
        </p>
        <div className="animate-rise [animation-delay:.5s] mt-[34px] flex gap-3.5 flex-wrap">
          <a
            href="#menu"
            className="px-[30px] py-[15px] bg-[#f7f2e8] text-[#211c15] rounded-full text-[13px] tracking-[0.14em] uppercase transition-transform duration-200 hover:-translate-y-0.5"
          >
            See the menu
          </a>
          <a
            href="#contact"
            className="px-[30px] py-[15px] border border-[#f7f2e8]/55 text-[#f7f2e8] rounded-full text-[13px] tracking-[0.14em] uppercase transition-colors duration-200 hover:bg-[#f7f2e8]/12"
          >
            Find us
          </a>
        </div>
      </div>
    </section>
  );
}
