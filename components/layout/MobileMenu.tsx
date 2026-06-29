"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect } from "react";

interface NavLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  links: NavLink[];
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ links, open, onClose }: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
    >
      <div
        className="absolute inset-0 bg-navy/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between border-b border-navy/10 p-5">
          <span className="font-heading text-lg font-bold text-navy">Menu</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-navy/5"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="flex flex-col p-5" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex min-h-[44px] items-center border-b border-navy/5 py-3 text-base font-medium text-navy"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={onClose}
            className="mt-4 flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-5 py-3 text-center font-semibold text-navy shadow-card"
          >
            Book Now
          </Link>
        </nav>
      </div>
    </div>
  );
}
