"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import ChevronDownIcon from "@/icons/ChevronDownIcon";

type Props = {
  label: string;
  options: { label: string; href: string; isCurrent: boolean }[];
};

/** A single select (the sort) as a drop-down of links; it opens without JavaScript too */
const LinkMenu = ({ label, options }: Props) => {
  const menu = useRef<HTMLDetailsElement>(null);

  // a click elsewhere or Escape closes the menu
  useEffect(() => {
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key !== "Escape" : menu.current?.contains(event.target as Node)) return;

      menu.current?.removeAttribute("open");
    };

    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);

    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={menu} className="group relative">
      <summary className="flex h-9 cursor-pointer list-none items-center justify-between gap-2 rounded-full border border-stone-700 bg-surface px-4 text-sm font-medium text-foreground transition hover:border-brand [&::-webkit-details-marker]:hidden">
        <span>
          <span className="text-stone-400">{label}: </span>
          {options.find((option) => option.isCurrent)?.label}
        </span>
        <ChevronDownIcon className="size-4 transition group-open:rotate-180" />
      </summary>
      <ul className="absolute right-0 z-20 mt-2 flex w-full min-w-max flex-col rounded-xl border border-stone-700 bg-surface p-1 text-sm shadow-lg">
        {options.map((option) => (
          <li key={option.href}>
            {/* nofollow: the same drinks in another order are not new pages for Google */}
            <Link
              href={option.href}
              rel="nofollow"
              scroll={false}
              aria-current={option.isCurrent ? "true" : undefined}
              className={`block rounded-lg px-3 py-2 hover:text-brand ${option.isCurrent ? "text-brand" : "text-foreground"}`}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
};

export default LinkMenu;
