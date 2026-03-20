 "use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categoryAnchors, categoryOrder, tools } from "@/lib/tools";

export default function Home() {
  const [query, setQuery] = useState("");
  const featuredTools = tools.filter((t) => t.featured).slice(0, 8);
  const quickMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return tools
      .filter((tool) =>
        [tool.name, tool.description, tool.id, tool.category].join(" ").toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_1px_1px,_#00000010_1px,_transparent_0)] [background-size:16px_16px] px-4 pb-6 pt-28 text-black dark:bg-[radial-gradient(circle_at_1px_1px,_#ffffff12_1px,_transparent_0)] dark:text-white sm:px-6 sm:pb-8 sm:pt-32">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-2xl border-4 border-black bg-[#fef3c7] p-5 shadow-[8px_8px_0_0_#000] dark:border-white dark:bg-zinc-900 dark:shadow-[8px_8px_0_0_#fff] sm:p-7">
          <p className="text-xs font-black tracking-wide opacity-70">PIZHIHUI TOOL STATION</p>
          <h1 className="mt-2 text-3xl font-black sm:text-5xl">一个页面，解决开发与内容处理的日常小事</h1>
          <p className="mt-3 max-w-2xl text-sm opacity-80 sm:text-base">
            全部工具本地浏览器运行，无需上传隐私数据。先从高频精选开始，再按分类进入完整工具库。
          </p>
          <div className="mt-4 max-w-2xl space-y-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索工具，例如：json、密码、markdown、image..."
              className="w-full rounded-xl border-2 border-black bg-white px-4 py-3 text-sm font-medium outline-none shadow-[4px_4px_0_0_#000] focus:-translate-y-0.5 dark:border-white dark:bg-zinc-950 dark:shadow-[4px_4px_0_0_#fff]"
            />
            {query.trim() ? (
              <div className="rounded-xl border-2 border-black bg-white p-2 dark:border-white dark:bg-zinc-950">
                {quickMatches.length ? (
                  quickMatches.map((tool) => (
                    <Link
                      key={tool.id}
                      href={`/tool/${tool.id}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm transition hover:bg-black/10 dark:hover:bg-white/10"
                    >
                      <span>{tool.name}</span>
                      <span className="text-xs opacity-60">{tool.category}</span>
                    </Link>
                  ))
                ) : (
                  <p className="px-3 py-2 text-sm opacity-70">没有匹配到工具，试试别的关键词。</p>
                )}
              </div>
            ) : null}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="#featured-tools"
              className="rounded-full border-2 border-black bg-black px-5 py-2 text-sm font-black text-[#fef3c7] shadow-[4px_4px_0_0_#000] transition hover:-translate-y-0.5 dark:border-white dark:bg-white dark:text-black dark:shadow-[4px_4px_0_0_#fff]"
            >
              开始使用
            </a>
            <a
              href="#category-entry"
              className="rounded-full border-2 border-black bg-white px-5 py-2 text-sm font-black shadow-[4px_4px_0_0_#000] transition hover:-translate-y-0.5 dark:border-white dark:bg-zinc-950 dark:shadow-[4px_4px_0_0_#fff]"
            >
              查看分类
            </a>
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border-2 border-black bg-white p-4 dark:border-white dark:bg-zinc-950">
            <p className="text-2xl">🔒</p>
            <p className="mt-2 text-sm font-black">隐私优先</p>
            <p className="mt-1 text-xs opacity-70">所有数据仅在浏览器处理，绝不上传服务器</p>
          </div>
          <div className="rounded-xl border-2 border-black bg-white p-4 dark:border-white dark:bg-zinc-950">
            <p className="text-2xl">⚡</p>
            <p className="mt-2 text-sm font-black">即开即用</p>
            <p className="mt-1 text-xs opacity-70">无需注册登录，打开即用，零等待</p>
          </div>
          <div className="rounded-xl border-2 border-black bg-white p-4 dark:border-white dark:bg-zinc-950">
            <p className="text-2xl">🎨</p>
            <p className="mt-2 text-sm font-black">RetroUI 风格</p>
            <p className="mt-1 text-xs opacity-70">复古像素美学，支持浅/深色主题切换</p>
          </div>
        </section>

        <section id="featured-tools" className="scroll-mt-36 space-y-3">
          <h2 className="text-lg font-black sm:text-xl">精选工具</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTools.map((tool) => (
              <Link
                href={`/tool/${tool.id}`}
                key={tool.id}
                className="group rounded-xl border-2 border-black bg-white p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:hover:shadow-[6px_6px_0_0_#fff]"
              >
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-bold">{tool.name}</p>
                  <span className="rounded bg-amber-300 px-2 py-0.5 text-xs font-black text-black">HOT</span>
                </div>
                <p className="text-sm opacity-80">{tool.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="scroll-mt-36 space-y-3">
          <h2 className="text-lg font-black sm:text-xl">使用场景</h2>
          <p className="text-sm opacity-70">按你的需求快速找到合适的工具</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/tool/json-formatter"
              className="group rounded-xl border-2 border-black bg-white p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:hover:shadow-[6px_6px_0_0_#fff]"
            >
              <p className="text-xl">📋</p>
              <p className="mt-2 font-black">格式化数据</p>
              <p className="mt-1 text-xs opacity-70">JSON/CSV 数据整理与转换</p>
              <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">json-formatter · csv-to-json</p>
            </Link>
            <Link
              href="/tool/base64-encode"
              className="group rounded-xl border-2 border-black bg-white p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:hover:shadow-[6px_6px_0_0_#fff]"
            >
              <p className="text-xl">🔐</p>
              <p className="mt-2 font-black">编码解码</p>
              <p className="mt-1 text-xs opacity-70">Base64/URL/Hash 处理</p>
              <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">base64-encode · hash-generator</p>
            </Link>
            <Link
              href="/tool/image-compress"
              className="group rounded-xl border-2 border-black bg-white p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:hover:shadow-[6px_6px_0_0_#fff]"
            >
              <p className="text-xl">🖼️</p>
              <p className="mt-2 font-black">处理图片</p>
              <p className="mt-1 text-xs opacity-70">压缩/调整/转换图片</p>
              <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">image-compress · image-resize</p>
            </Link>
            <Link
              href="/tool/password-generator"
              className="group rounded-xl border-2 border-black bg-white p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:hover:shadow-[6px_6px_0_0_#fff]"
            >
              <p className="text-xl">🎲</p>
              <p className="mt-2 font-black">生成随机内容</p>
              <p className="mt-1 text-xs opacity-70">密码/颜色/UUID 生成</p>
              <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">password-generator · random-color</p>
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border-2 border-dashed border-black/40 bg-white/50 p-4 dark:border-white/30 dark:bg-zinc-950/40">
          <p className="text-sm font-bold">完整工具库</p>
          <p className="mt-1 text-xs opacity-70">默认收起，避免首屏信息过载；需要时展开查看全部工具卡片。</p>
          <details className="mt-3">
            <summary className="cursor-pointer rounded-lg border-2 border-black bg-white px-3 py-2 text-sm font-bold dark:border-white dark:bg-zinc-900">
              展开全部工具
            </summary>
            <div className="mt-4 space-y-6">
        {categoryOrder.map((category) => {
          const list = tools.filter((t) => t.category === category);
          return (
            <section id={categoryAnchors[category]} key={category} className="scroll-mt-36 space-y-3">
              <h2 className="text-lg font-black sm:text-xl">{category} <span className="text-sm font-medium opacity-70">({list.length})</span></h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((tool) => (
                  <Link
                    href={`/tool/${tool.id}`}
                    key={tool.id}
                    className="group rounded-xl border-2 border-black bg-white p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:hover:shadow-[6px_6px_0_0_#fff]"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <p className="font-bold">{tool.name}</p>
                      {tool.featured && <span className="rounded bg-amber-300 px-2 py-0.5 text-xs font-black text-black">HOT</span>}
                    </div>
                    <p className="text-sm opacity-80">{tool.description}</p>
                    <p className="mt-2 text-xs opacity-50">/{tool.id}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
            </div>
          </details>
        </section>
      </div>
    </main>
  );
}
