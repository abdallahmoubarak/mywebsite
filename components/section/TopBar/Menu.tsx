"use client";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link";

export default function Menu({
  navItems,
  active,
}: {
  navItems: { path: string; name: string; icon: React.ReactNode }[];
  active: string;
}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center text-3xl">
        {open ? <FiX /> : <FiMenu />}
      </button>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-x-0 top-[4.25rem] h-dvh bg-black/60 transition-opacity motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <nav
        id="menu"
        className={`fixed inset-x-0 top-[4.25rem] border-b border-gray-300 bg-offwhite px-4 pb-6 transition-all duration-200 motion-reduce:transition-none dark:border-blackgray dark:bg-black ${
          open ? "visible opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            onClick={() => setOpen(false)}
            aria-current={active === item.name ? "page" : undefined}
            className={`flex items-center gap-4 border-b border-gray-200 py-4 text-xl last:border-0 dark:border-blackgray ${
              active === item.name ? "font-bold" : ""
            }`}>
            <span aria-hidden>{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
