"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toolMap } from "@/lib/tools";

type ToolClientProps = {
  id: string;
};

export default function ToolClient({ id }: ToolClientProps) {
  const tool = toolMap.get(id);
  const [Comp, setComp] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    if (!tool) return;
    tool.component().then((component) => setComp(() => component));
  }, [tool]);

  if (!tool) {
    return (
      <main className="min-h-screen px-4 pb-6 pt-28 sm:px-6 sm:pb-8 sm:pt-32">
        <div className="mx-auto max-w-4xl rounded-2xl border-4 border-black bg-white p-6 shadow-[8px_8px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:text-white dark:shadow-[8px_8px_0_0_#fff]">
          <p className="text-lg font-bold">未找到工具。</p>
          <Link href="/" className="mt-4 inline-flex rounded-full border-2 border-black px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_#000] dark:border-white dark:shadow-[3px_3px_0_0_#fff]">
            返回首页
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 pb-6 pt-28 sm:px-6 sm:pb-8 sm:pt-32">
      <div className="mx-auto max-w-4xl space-y-4">
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-4 border-black bg-[#fef3c7] p-4 shadow-[8px_8px_0_0_#000] dark:border-white dark:bg-zinc-900 dark:text-white dark:shadow-[8px_8px_0_0_#fff]">
          <div>
            <p className="text-xs font-bold opacity-70">工具详情</p>
            <p className="text-sm opacity-90">首页 / {tool.category} / {tool.name}</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_#000] transition hover:-translate-y-0.5 dark:border-white dark:bg-zinc-950 dark:shadow-[3px_3px_0_0_#fff]"
          >
            返回首页
          </Link>
        </section>
        <section className="rounded-2xl border-4 border-black bg-white p-5 shadow-[8px_8px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:text-white dark:shadow-[8px_8px_0_0_#fff]">
          <h1 className="text-2xl font-black">{tool.name}</h1>
          <p className="mt-1 text-sm opacity-70">{tool.description}</p>
          <div className="mt-5">{Comp ? <Comp /> : <p className="text-sm opacity-70">加载中...</p>}</div>
        </section>
      </div>
    </main>
  );
}
