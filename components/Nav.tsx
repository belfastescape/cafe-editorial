"use client";

import { useEffect, useState } from "react";
import { brand, navLinks } from "@/data/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const s = document.getElementById(id);
      if (s) obs.observe(s);
    });
    return () => obs.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `text-[12.5px] tracking-[0.18em] uppercase transition-opacity transition-colors duration-200 ${
      active === id ? "opacity-100 text-[#a8492a]" : "opacity-[0.62]"
    }`;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-16 h-[74px] bg-[#f4efe6]/82 backdrop-blur-md border-b border-[#211c15]/8">
        <a
          href="#home"
          className="font-[family-name:var(--font-cormorant)] text-[26px] font-semibold tracking-[0.02em]"
        >
          {brand.name}
        </a>
        <div className="hidden md:flex items-center gap-5 lg:gap-9">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)}>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-[12.5px] tracking-[0.16em] uppercase px-[18px] py-[9px] bg-[#211c15] text-[#f4efe6] rounded-full transition-colors duration-200 hover:bg-[#a8492a]"
          >
            Visit
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            className="flex items-center text-[#211c15] opacity-60 hover:opacity-100 transition-opacity"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          className="flex md:hidden items-center justify-center w-[42px] h-[42px] border border-[#211c15]/30 text-[#211c15] text-[19px] leading-none cursor-pointer rounded-full"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>
      <div
        className={`${
          open ? "flex" : "hidden"
        } md:hidden flex-col fixed top-[74px] left-0 right-0 z-40 bg-[#f4efe6]/98 backdrop-blur-md border-b border-[#211c15]/10 px-6 pb-[22px] pt-1.5`}
      >
        {navLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={() => setOpen(false)}
            className="py-[15px] border-b border-[#211c15]/10 text-[13px] tracking-[0.18em] uppercase"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-4 px-5 py-[15px] text-center bg-[#211c15] text-[#f4efe6] rounded-full text-[13px] tracking-[0.16em] uppercase"
        >
          Visit
        </a>
      </div>
    </>
  );
}
