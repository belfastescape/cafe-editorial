import { brand } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#211c15] text-[#f4efe6] px-5 sm:px-16 py-[clamp(48px,7vw,80px)]">
      <div className="max-w-[1180px] mx-auto flex justify-between items-end flex-wrap gap-6">
        <div className="font-[family-name:var(--font-cormorant)] leading-[0.9] text-[clamp(40px,7vw,88px)]">
          {brand.name}
        </div>
        <div className="flex flex-col gap-1.5 text-[13px] tracking-[0.06em] text-[#f4efe6]/65 text-right">
          <a href={brand.instagram} target="_blank" rel="noopener" className="opacity-85">
            Instagram
          </a>
          <a href={`mailto:${brand.email}`} className="opacity-85">
            {brand.email}
          </a>
          <span className="mt-2 opacity-50">© 2026 · Coffee & Kitchen</span>
        </div>
      </div>
    </footer>
  );
}
