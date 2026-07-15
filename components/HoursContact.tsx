"use client";

import { useState, FormEvent } from "react";
import { hours, location, contact } from "@/data/content";

export default function HoursContact() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="hours-contact" className="bg-[#e9e1d3]">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
        <div
          id="hours"
          className="px-6 sm:px-14 py-[clamp(56px,8vw,110px)] border-b md:border-b-0 md:border-r border-[#211c15]/10"
        >
          <div className="text-xs tracking-[0.28em] uppercase text-[#a8492a] mb-6">
            Opening hours
          </div>
          <div className="flex flex-col gap-0.5">
            {hours.map((row) => (
              <div
                key={row.day}
                className="flex justify-between gap-4 py-[15px] border-b border-[#211c15]/10 text-base"
              >
                <span className="tracking-[0.02em]">{row.day}</span>
                <span className="text-[#4a4236]">{row.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-[34px] text-[15px] leading-[1.7] text-[#4a4236]">
            <div className="font-[family-name:var(--font-cormorant)] text-[22px] text-[#211c15]">
              {location.heading}
            </div>
            <div className="mt-2">
              {location.lines.map((l, i) => (
                <span key={i}>
                  {l}
                  {i < location.lines.length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div id="contact" className="px-6 sm:px-16 py-[clamp(56px,8vw,110px)]">
          <div className="text-xs tracking-[0.28em] uppercase text-[#a8492a] mb-[22px]">
            {contact.eyebrow}
          </div>
          <h2 className="font-[family-name:var(--font-cormorant)] font-normal leading-[1.05] text-[clamp(30px,4vw,50px)] mb-2">
            {contact.heading}
          </h2>
          {sent ? (
            <div className="mt-[30px] p-[30px] bg-[#211c15] text-[#f4efe6] font-[family-name:var(--font-cormorant)] text-[26px]">
              {contact.thanks}
            </div>
          ) : (
            <form onSubmit={submit} className="mt-[30px] flex flex-col gap-4 max-w-[520px]">
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Name"
                  className="px-4 py-[15px] bg-transparent border border-[#211c15]/25 text-[15px] text-[#211c15] outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className="px-4 py-[15px] bg-transparent border border-[#211c15]/25 text-[15px] text-[#211c15] outline-none"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Your message"
                className="px-4 py-[15px] bg-transparent border border-[#211c15]/25 text-[15px] text-[#211c15] outline-none resize-y"
              />
              <button
                type="submit"
                className="self-start px-[34px] py-[15px] bg-[#211c15] text-[#f4efe6] rounded-full text-[13px] tracking-[0.14em] uppercase cursor-pointer transition-colors duration-200 hover:bg-[#a8492a]"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
