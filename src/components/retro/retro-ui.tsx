"use client";

import * as React from "react";

function cn(...parts: Array<string | undefined | false | null>) {
  return parts.filter(Boolean).join(" ");
}

type RetroTone = "default" | "success" | "danger" | "info";

function toneStyles(tone: RetroTone) {
  switch (tone) {
    case "success":
      return {
        border: "border-green-300/70 dark:border-green-400/40",
        bg: "bg-green-50/70 dark:bg-green-950/30",
        text: "text-green-900 dark:text-green-300",
      };
    case "danger":
      return {
        border: "border-red-300/70 dark:border-red-400/40",
        bg: "bg-red-50/70 dark:bg-red-950/30",
        text: "text-red-900 dark:text-red-300",
      };
    case "info":
      return {
        border: "border-sky-300/70 dark:border-sky-400/40",
        bg: "bg-sky-50/70 dark:bg-sky-950/30",
        text: "text-sky-900 dark:text-sky-300",
      };
    default:
      return {
        border: "border-black/30 dark:border-white/25",
        bg: "bg-white/70 dark:bg-zinc-900/30",
        text: "text-black/80 dark:text-white/80",
      };
  }
}

export function RetroCard({
  className,
  children,
  tone,
}: {
  className?: string;
  children: React.ReactNode;
  tone?: RetroTone;
}) {
  const t = toneStyles(tone ?? "default");
  return (
    <div
      className={cn(
        "rounded-2xl border-4 border-black bg-[#fef3c7] p-4 shadow-[6px_6px_0_0_#000] dark:border-white dark:bg-zinc-950 dark:shadow-[6px_6px_0_0_#fff]",
        t.border,
        t.bg,
        t.text,
        className
      )}
    >
      {children}
    </div>
  );
}

export function RetroTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="space-y-1">
      <h2 className="text-xl font-black sm:text-2xl">{title}</h2>
      {subtitle && <p className="text-sm opacity-80">{subtitle}</p>}
    </div>
  );
}

export function RetroBadge({ children, tone }: { children: React.ReactNode; tone?: RetroTone }) {
  const t = toneStyles(tone ?? "default");
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-black",
        t.border,
        t.bg,
        t.text
      )}
    >
      {children}
    </span>
  );
}

export function RetroButton({
  className,
  tone,
  variant,
  ...props
}: {
  tone?: Exclude<RetroTone, "default">;
  variant?: "solid" | "ghost";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const t = toneStyles(tone ?? "default");

  const solid =
    "rounded-lg border-2 border-black px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_#000] transition hover:-translate-y-0.5 active:translate-y-0 bg-white";
  const solidDark =
    "dark:border-white dark:bg-zinc-950 dark:shadow-[3px_3px_0_0_#fff]";
  const ghost = "rounded-lg border-2 border-black/30 bg-transparent px-3 py-2 text-sm font-bold dark:border-white/30";

  return (
    <button
      {...props}
      className={cn(
        variant === "ghost" ? ghost : solid,
        variant === "ghost" ? "" : solidDark,
        tone === "danger" ? "border-red-300/70 dark:border-red-400/40" : "",
        tone === "success" ? "border-green-300/70 dark:border-green-400/40" : "",
        tone === "info" ? "border-sky-300/70 dark:border-sky-400/40" : "",
        t.text,
        className
      )}
    />
  );
}

export function RetroLink({
  className,
  tone,
  variant,
  children,
  ...props
}: {
  tone?: Exclude<RetroTone, "default">;
  variant?: "solid" | "ghost";
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const solid =
    "inline-block rounded-lg border-2 border-black px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_#000] transition hover:-translate-y-0.5 active:translate-y-0 bg-white text-black no-underline";
  const solidDark =
    "dark:border-white dark:bg-zinc-950 dark:shadow-[3px_3px_0_0_#fff] dark:text-white";
  const ghost = "rounded-lg border-2 border-black/30 bg-transparent px-3 py-2 text-sm font-bold text-black no-underline dark:border-white/30 dark:text-white";

  return (
    <a
      {...props}
      className={cn(
        variant === "ghost" ? ghost : solid,
        variant === "ghost" ? "" : solidDark,
        tone === "danger" ? "!border-red-400 !text-red-600 dark:!text-red-400" : "",
        tone === "success" ? "!border-green-400 !text-green-600 dark:!text-green-400" : "",
        tone === "info" ? "!border-sky-400 !text-sky-600 dark:!text-sky-400" : "",
        className
      )}
    >
      {children}
    </a>
  );
}

export function RetroInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-lg border-2 border-black/60 bg-white/80 px-3 py-2 text-sm outline-none shadow-[2px_2px_0_0_#000] transition focus:border-black dark:border-white/40 dark:bg-zinc-950/60 dark:shadow-[2px_2px_0_0_#fff]",
        className
      )}
    />
  );
}

export function RetroTextarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "min-h-28 w-full rounded-lg border-2 border-black/60 bg-white/80 px-3 py-2 text-sm outline-none shadow-[2px_2px_0_0_#000] transition focus:border-black dark:border-white/40 dark:bg-zinc-950/60 dark:shadow-[2px_2px_0_0_#fff]",
        className
      )}
    />
  );
}

export function RetroField({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="flex items-center gap-2 font-semibold">
        {label}
      </span>
      {children}
      {hint && <span className="text-xs opacity-70">{hint}</span>}
    </label>
  );
}

export function RetroHint({ children, tone }: { children: React.ReactNode; tone?: RetroTone }) {
  const t = toneStyles(tone ?? "default");
  return <div className={cn("rounded-lg border px-3 py-2 text-xs", t.border, t.bg, t.text)}>{children}</div>;
}

export function RetroCode({
  text,
  label,
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore clipboard errors (non-secure context)
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs font-black opacity-80">{label ?? "结果"}</div>
        <RetroButton variant="ghost" onClick={copy} disabled={!text}>
          {copied ? "已复制" : "复制"}
        </RetroButton>
      </div>
      <pre className="max-h-72 overflow-auto rounded-xl border-2 border-black bg-black p-3 text-xs text-green-300 dark:border-white/20 dark:bg-zinc-950">
        {text}
      </pre>
    </div>
  );
}

export function RetroTwoCol({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

export function RetroRow({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}

export function RetroDivider() {
  return <div className="my-2 h-px w-full bg-black/20 dark:bg-white/20" />;
}

