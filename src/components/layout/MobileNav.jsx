"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Mobile navigation (below the xl breakpoint). Escape closes it and returns focus to the button.
export default function MobileNav({ items, label, openLabel, closeLabel }) {
  const [open, setOpen] = useState(false);
  const [shownPath, setShownPath] = useState(null);
  const buttonRef = useRef(null);
  const panelId = useId();
  const pathname = usePathname();

  // Close when the route changes. Done during render (previous-value pattern), not in an effect.
  if (pathname !== shownPath) {
    setShownPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="2xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        className="inline-flex items-center rounded-md border border-white/25 px-3 py-2 text-sm font-medium text-white"
      >
        {label}
      </button>
      {open && (
        <div id={panelId} className="absolute left-0 right-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-ink px-4 pb-6 pt-2 shadow-lg">
          <nav aria-label={label}>
            <ul className="flex flex-col">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-md px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
