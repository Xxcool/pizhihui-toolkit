"use client";

import { marked } from "marked";
import Papa from "papaparse";
import { useMemo, useState } from "react";
import {
  RetroButton,
  RetroCode,
  RetroField,
  RetroHint,
  RetroInput,
  RetroTextarea,
} from "@/components/retro/retro-ui";

export function ComingSoonTool() {
  return (
    <div className="rounded-2xl border-4 border-dashed border-black/30 bg-[#fef3c7]/60 p-6 shadow-[6px_6px_0_0_#000] dark:border-white/20 dark:bg-zinc-950/50 dark:shadow-[6px_6px_0_0_#fff]">
      <h3 className="text-lg font-bold">该工具即将上线</h3>
      <p className="mt-2 text-sm text-black/70 dark:text-white/70">已预留插件位，后续可以按统一规范快速接入。</p>
    </div>
  );
}

export function JsonFormatterTool() {
  const [source, setSource] = useState('{"hello":"world"}');
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const formatJson = () => {
    try {
      const parsed = JSON.parse(source);
      setResult(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (err) {
      setError((err as Error).message);
      setResult("");
    }
  };

  return (
    <div className="space-y-4">
      <RetroField label="输入 JSON">
        <RetroTextarea className="min-h-44" value={source} onChange={(e) => setSource(e.target.value)} />
      </RetroField>
      <RetroButton onClick={formatJson}>格式化并校验</RetroButton>
      {error ? <RetroHint tone="danger">错误: {error}</RetroHint> : null}
      {result ? <RetroCode label="格式化结果" text={result} /> : null}
    </div>
  );
}

export function Base64Tool() {
  const [text, setText] = useState("Hello 皮智慧");
  const [base64, setBase64] = useState("");

  return (
    <div className="space-y-4">
      <RetroField label="原文">
        <RetroTextarea className="min-h-28" value={text} onChange={(e) => setText(e.target.value)} />
      </RetroField>
      <div className="flex flex-wrap gap-2">
        <RetroButton onClick={() => setBase64(btoa(unescape(encodeURIComponent(text))))}>编码</RetroButton>
        <RetroButton onClick={() => setText(decodeURIComponent(escape(atob(base64))))}>解码到原文</RetroButton>
      </div>
      <RetroField label="Base64">
        <RetroTextarea className="min-h-28" value={base64} onChange={(e) => setBase64(e.target.value)} />
      </RetroField>
    </div>
  );
}

export function TimestampConverterTool() {
  const [timestamp, setTimestamp] = useState(Math.floor(Date.now() / 1000).toString());
  const [dateStr, setDateStr] = useState(new Date().toISOString().slice(0, 19));

  const localFromTimestamp = useMemo(() => {
    const n = Number(timestamp);
    if (!Number.isFinite(n)) return "无效时间戳";
    return new Date(n < 1e12 ? n * 1000 : n).toLocaleString();
  }, [timestamp]);

  return (
    <div className="space-y-4">
      <RetroField label="Unix 时间戳（秒或毫秒）">
        <RetroInput value={timestamp} onChange={(e) => setTimestamp(e.target.value)} />
      </RetroField>
      <p className="text-sm">本地时间: <span className="font-semibold">{localFromTimestamp}</span></p>
      <RetroField label="日期时间（YYYY-MM-DDTHH:mm:ss）">
        <RetroInput value={dateStr} onChange={(e) => setDateStr(e.target.value)} />
      </RetroField>
      <p className="text-sm">秒级时间戳: <span className="font-semibold">{Math.floor(new Date(dateStr).getTime() / 1000) || "无效"}</span></p>
    </div>
  );
}

export function UuidGeneratorTool() {
  const [value, setValue] = useState(crypto.randomUUID());

  return (
    <div className="space-y-4">
      <RetroField label="UUID v4">
        <RetroInput value={value} readOnly />
      </RetroField>
      <div className="flex gap-2">
        <RetroButton onClick={() => setValue(crypto.randomUUID())}>重新生成</RetroButton>
        <RetroButton onClick={() => navigator.clipboard.writeText(value)}>复制</RetroButton>
      </div>
    </div>
  );
}

export function RegexTesterTool() {
  const [pattern, setPattern] = useState("\\btool\\b");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState("tool station\nthis is a tool");
  const [error, setError] = useState("");

  const matches = useMemo(() => {
    try {
      const reg = new RegExp(pattern, flags);
      setError("");
      return Array.from(text.matchAll(reg)).map((m) => m[0]);
    } catch (err) {
      setError((err as Error).message);
      return [];
    }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <RetroField label="Pattern">
          <RetroInput value={pattern} onChange={(e) => setPattern(e.target.value)} />
        </RetroField>
        <RetroField label="Flags">
          <RetroInput value={flags} onChange={(e) => setFlags(e.target.value)} />
        </RetroField>
      </div>
      <RetroField label="测试文本">
        <RetroTextarea className="min-h-32" value={text} onChange={(e) => setText(e.target.value)} />
      </RetroField>
      {error ? <RetroHint tone="danger">错误: {error}</RetroHint> : <RetroHint tone="info">命中数量: {matches.length}</RetroHint>}
      {!!matches.length ? <RetroCode label="匹配结果" text={JSON.stringify(matches, null, 2)} /> : null}
    </div>
  );
}

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [value, setValue] = useState("");

  const generate = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    setValue(Array.from(arr, (n) => chars[n % chars.length]).join(""));
  };

  return (
    <div className="space-y-4">
      <RetroField label="密码长度">
        <RetroInput type="number" min={6} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} />
      </RetroField>
      <RetroButton onClick={generate}>生成密码</RetroButton>
      <RetroField label="结果">
        <RetroInput value={value} readOnly />
      </RetroField>
    </div>
  );
}

function randomHex() {
  const n = Math.floor(Math.random() * 0xffffff);
  return `#${n.toString(16).padStart(6, "0")}`;
}

export function RandomColorTool() {
  const [colors, setColors] = useState([randomHex(), randomHex(), randomHex(), randomHex()]);

  return (
    <div className="space-y-4">
      <RetroButton onClick={() => setColors([randomHex(), randomHex(), randomHex(), randomHex()])}>随机生成</RetroButton>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {colors.map((c, idx) => (
          <button
            key={c + idx}
            className="h-24 rounded-lg border-2 border-black/20 text-xs font-bold shadow-[2px_2px_0_0_#000] transition hover:-translate-y-0.5 active:translate-y-0 dark:border-white/20 dark:shadow-[2px_2px_0_0_#fff]"
            style={{ background: c }}
            onClick={() => navigator.clipboard.writeText(c)}
          >
            <span className="rounded bg-white/80 px-2 py-1 text-black">{c}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function MarkdownPreviewTool() {
  const [md, setMd] = useState("# 你好\n\n- 这是一个 markdown 预览工具");

  const html = useMemo(() => marked.parse(md), [md]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <RetroField label="Markdown 输入">
        <RetroTextarea className="min-h-64" value={md} onChange={(e) => setMd(e.target.value)} />
      </RetroField>
      <div>
        <p className="mb-2 text-sm font-semibold">实时预览</p>
        <article className="prose max-w-none rounded-2xl border-4 border-black/20 bg-white/70 p-4 shadow-[6px_6px_0_0_#000] dark:prose-invert dark:border-white/20 dark:bg-zinc-950/40 dark:shadow-[6px_6px_0_0_#fff]" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}

export function CsvToJsonTool() {
  const [csv, setCsv] = useState("name,age\nAlice,20\nBob,22");

  const parsed = useMemo(() => Papa.parse(csv, { header: true, skipEmptyLines: true }), [csv]);

  return (
    <div className="space-y-4">
      <RetroField label="CSV 输入">
        <RetroTextarea className="min-h-44" value={csv} onChange={(e) => setCsv(e.target.value)} />
      </RetroField>
      <RetroHint tone="info">行数: {parsed.data.length}</RetroHint>
      <RetroCode label="转换结果" text={JSON.stringify(parsed.data, null, 2)} />
    </div>
  );
}

export function ImageCompressTool() {
  const [src, setSrc] = useState<string>("");
  const [out, setOut] = useState<string>("");
  const [quality, setQuality] = useState(0.7);
  const [inSize, setInSize] = useState<number | null>(null);
  const [outSize, setOutSize] = useState<number | null>(null);
  const [compare, setCompare] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imgDimensions, setImgDimensions] = useState({ width: 0, height: 0 });

  const onFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setSrc(url);
    setInSize(file.size);
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = url;
    });
    setImgDimensions({ width: img.width, height: img.height });
    compressImage(img, quality);
  };

  const compressImage = async (img: HTMLImageElement, q: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0);
    const outUrl = canvas.toDataURL("image/jpeg", q);
    setOut(outUrl);
    try {
      const blob = await (await fetch(outUrl)).blob();
      setOutSize(blob.size);
    } catch {
      setOutSize(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const prettyBytes = (n: number | null) => {
    if (n == null) return "—";
    const kb = n / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(2)} MB`;
  };

  const savingsPercent = inSize && outSize ? ((1 - outSize / inSize) * 100).toFixed(1) : "—";

  const handleQualityChange = async (q: number) => {
    setQuality(q);
    if (src) {
      const img = await new Promise<HTMLImageElement>((resolve) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.src = src;
      });
      compressImage(img, q);
    }
  };

  return (
    <div className="space-y-5">
      {!src ? (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => document.getElementById("image-upload-input")?.click()}
          className={`group relative flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-2xl border-4 border-dashed p-8 text-center transition-all ${
            isDragging
              ? "border-amber-400 bg-amber-50 dark:border-amber-500 dark:bg-amber-950/30"
              : "border-black/30 bg-[#fef3c7]/50 hover:border-black/50 hover:bg-[#fef3c7]/70 dark:border-white/20 dark:bg-zinc-950/40 dark:hover:border-white/40 dark:hover:bg-zinc-950/60"
          }`}
        >
          <div className="mb-6 text-6xl transition-transform group-hover:scale-110">🖼️</div>
          <h3 className="text-xl font-black">拖放或点击上传图片</h3>
          <p className="mt-2 text-sm opacity-70">支持 JPG、PNG、WebP、GIF 格式</p>
          <div className="mt-4">
            <RetroHint tone="info">
              🔒 所有处理在本地完成，图片不会上传到任何服务器
            </RetroHint>
          </div>
          <input
            id="image-upload-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
          />
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold">压缩质量</span>
              <div className="flex gap-2">
                {[0.5, 0.7, 0.85, 1].map((q) => (
                  <RetroButton
                    key={q}
                    tone={quality === q ? "success" : undefined}
                    onClick={() => handleQualityChange(q)}
                  >
                    {q === 1 ? "100%" : `${Math.round(q * 100)}%`}
                  </RetroButton>
                ))}
              </div>
            </div>
            <RetroButton variant="ghost" onClick={() => { setSrc(""); setOut(""); setInSize(null); setOutSize(null); }}>
              重新上传
            </RetroButton>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border-2 border-black bg-white p-4 shadow-[3px_3px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:shadow-[3px_3px_0_0_#fff]">
              <p className="text-xs font-bold opacity-60">原始大小</p>
              <p className="mt-2 text-2xl font-black">{prettyBytes(inSize)}</p>
            </div>
            <div className="rounded-xl border-2 border-black bg-white p-4 shadow-[3px_3px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:shadow-[3px_3px_0_0_#fff]">
              <p className="text-xs font-bold opacity-60">压缩后大小</p>
              <p className="mt-2 text-2xl font-black text-emerald-600 dark:text-emerald-400">{prettyBytes(outSize)}</p>
            </div>
            <div className="rounded-xl border-2 border-black bg-white p-4 shadow-[3px_3px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:shadow-[3px_3px_0_0_#fff]">
              <p className="text-xs font-bold opacity-60">节省空间</p>
              <p className="mt-2 text-2xl font-black text-amber-600 dark:text-amber-400">{savingsPercent}%</p>
            </div>
          </div>

          <div className="rounded-2xl border-4 border-black bg-[#fef3c7] p-4 shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:shadow-[6px_6px_0_0_#fff]">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold">对比效果</span>
              <span className="text-xs opacity-60">拖动滑块查看压缩前后</span>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border-2 border-black/20 bg-zinc-100 dark:border-white/10 dark:bg-zinc-800">
              <div className="absolute inset-0 h-full w-full">
                <img src={src} alt="原始" className="absolute inset-0 h-full w-full object-contain" />
              </div>
              <div className="absolute inset-y-0 left-0 h-full overflow-hidden border-r-2 border-black dark:border-white" style={{ width: `${compare}%` }}>
                <div className="absolute inset-0 h-full w-full">
                  <img src={out} alt="压缩后" className="absolute inset-0 h-full w-full object-contain" />
                </div>
              </div>
              <div className="absolute left-3 top-3 rounded-lg border-2 border-black bg-black/80 px-2 py-1 text-xs font-bold text-white shadow-[2px_2px_0_0_#000] dark:border-white">
                原始
              </div>
              <div className="absolute right-3 top-3 rounded-lg border-2 border-black bg-emerald-600/90 px-2 py-1 text-xs font-bold text-white shadow-[2px_2px_0_0_#000] dark:border-white">
                压缩后
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={compare}
              onChange={(e) => setCompare(Number(e.target.value))}
              className="mt-3 w-full accent-black dark:accent-white"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={out}
              download="compressed.jpg"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-black px-6 py-3 text-sm font-bold text-white shadow-[4px_4px_0_0_#000] transition hover:-translate-y-0.5 dark:border-white dark:bg-white dark:text-black dark:shadow-[4px_4px_0_0_#fff]"
            >
              <span>📥</span>
              下载压缩图片
            </a>
            <RetroButton onClick={() => { setSrc(""); setOut(""); setInSize(null); setOutSize(null); }}>
              压缩其他图片
            </RetroButton>
          </div>

          {imgDimensions.width > 0 && (
            <p className="text-center text-xs opacity-50">
              图片尺寸: {imgDimensions.width} × {imgDimensions.height} px
            </p>
          )}
        </>
      )}
    </div>
  );
}
