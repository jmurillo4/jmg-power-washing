"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, Menu, X } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight"
        >
          <Image
            src="/logo.jpg"
            alt="JMG Power Washing Services logo"
            width={36}
            height={36}
            className="rounded-sm"
          />
          JMG <span className="spray-gradient-text">POWER WASHING</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          <a href="#services" className="hover:text-cyan transition-colors">
            Services
          </a>
          <a href="#why" className="hover:text-cyan transition-colors">
            Why JMG
          </a>
          <a href="#area" className="hover:text-cyan transition-colors">
            Service Area
          </a>
          <a href="#faq" className="hover:text-cyan transition-colors">
            FAQ
          </a>
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-white/90 hover:text-cyan transition-colors"
          >
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
          <a
            href="#estimate"
            className="spray-gradient rounded-sm px-4 py-2 font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
          >
            Get a Free Estimate
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-5 text-sm font-medium md:hidden">
          <a href="#services" onClick={() => setOpen(false)}>
            Services
          </a>
          <a href="#why" onClick={() => setOpen(false)}>
            Why JMG
          </a>
          <a href="#area" onClick={() => setOpen(false)}>
            Service Area
          </a>
          <a href="#faq" onClick={() => setOpen(false)}>
            FAQ
          </a>
          <a href={PHONE_HREF} className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
          <a
            href="#estimate"
            className="spray-gradient rounded-sm px-4 py-2 text-center font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Get a Free Estimate
          </a>
        </div>
      )}
    </header>
  );
}
