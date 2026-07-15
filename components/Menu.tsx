import Image from "next/image";
import { menu } from "@/data/content";

export default function Menu() {
  return (
    <section
      id="menu"
      className="px-5 sm:px-16 py-[clamp(72px,11vw,150px)] bg-[#211c15] text-[#f4efe6]"
    >
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center mb-[clamp(44px,6vw,80px)]">
          <div className="text-xs tracking-[0.28em] uppercase text-[#d98a5e] mb-5">
            A small, seasonal plate
          </div>
          <h2 className="font-[family-name:var(--font-cormorant)] font-normal leading-none text-[clamp(38px,5.5vw,72px)]">
            Sample Menu
          </h2>
          <p className="mt-[18px] text-[15px] tracking-[0.04em] text-[#f4efe6]/60">
            A taste of what&apos;s on · six things we love, updated seasonally
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[clamp(24px,3vw,44px)]">
          {menu.map((item) => (
            <div key={item.name} className="flex flex-col">
              <div className="relative aspect-square bg-[#2a231a]">
                <Image src={item.img} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex justify-between items-baseline gap-3 mt-4">
                <div className="font-[family-name:var(--font-cormorant)] text-2xl leading-[1.1]">
                  {item.name}
                </div>
                <div className="font-[family-name:var(--font-cormorant)] text-[22px] text-[#d98a5e] whitespace-nowrap">
                  {item.price}
                </div>
              </div>
              <div className="mt-1.5 text-sm leading-[1.55] text-[#f4efe6]/58">
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
