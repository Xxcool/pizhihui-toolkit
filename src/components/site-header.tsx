"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { categoryAnchors, categoryOrder, tools } from "@/lib/tools";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-4 border-black bg-[#fef3c7]/95 backdrop-blur dark:border-white dark:bg-zinc-950/95">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 rounded-lg border-2 border-black bg-white px-3 py-1.5 shadow-[3px_3px_0_0_#000] dark:border-white dark:bg-zinc-900 dark:shadow-[3px_3px_0_0_#fff]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-black text-xs font-black text-amber-300 dark:bg-white dark:text-black">工</span>
          <div className="leading-tight">
            <p className="text-sm font-black">皮智慧工具站</p>
            <p className="text-[10px] opacity-70">50+ 前端工具</p>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center gap-2 md:flex">
          {categoryOrder.map((category) => {
            const list = tools.filter((t) => t.category === category);
            return (
              <div key={category} className="group relative">
                <Link
                  href={`/#${categoryAnchors[category]}`}
                  className="inline-flex items-center rounded-full border-2 border-black bg-white px-3 py-1 text-xs font-bold transition hover:-translate-y-0.5 dark:border-white dark:bg-zinc-900"
                >
                  {category}
                </Link>
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="w-64 rounded-xl border-2 border-black bg-white p-2 shadow-[5px_5px_0_0_#000] dark:border-white dark:bg-zinc-900 dark:shadow-[5px_5px_0_0_#fff]">
                    <div className="max-h-64 overflow-auto pr-1">
                      {list.map((tool) => (
                        <Link
                          key={tool.id}
                          href={`/tool/${tool.id}`}
                          className="block rounded-md px-2 py-1.5 transition hover:bg-black/10 dark:hover:bg-white/10"
                        >
                          <p className="text-xs font-bold">{tool.description}</p>
                          <p className="mt-0.5 text-[10px] opacity-60">{tool.name}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <ThemeToggle />
      </div>

      <div className="md:hidden border-t border-black/20 px-4 pb-2 dark:border-white/20">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pt-2">
          {categoryOrder.map((category) => (
            <Link
              key={category}
              href={`/#${categoryAnchors[category]}`}
              className="whitespace-nowrap rounded-full border-2 border-black bg-white px-3 py-1 text-xs font-bold dark:border-white dark:bg-zinc-900"
            >
              {category}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
