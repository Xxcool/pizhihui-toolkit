import type { ComponentType } from "react";

export type ToolCategory =
  | "开发工具"
  | "编码/解码"
  | "网络工具"
  | "文本处理"
  | "随机生成"
  | "文件处理"
  | "图片工具"
  | "AI工具";

export interface ToolDefinition {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  featured?: boolean;
  component: () => Promise<ComponentType>;
}

const loadCore = (name: string) => import("@/tools/core-tools").then((m) => m[name as keyof typeof m] as ComponentType);
const loadPlaceholder = () => import("@/tools/core-tools").then((m) => m.ComingSoonTool as ComponentType);

export const tools: ToolDefinition[] = [
  { id: "json-formatter", name: "JSON Formatter", description: "JSON 格式化与校验", category: "开发工具", featured: true, component: () => loadCore("JsonFormatterTool") },
  { id: "json-to-ts", name: "JSON → TS", description: "从 JSON 生成 TS 类型", category: "开发工具", component: () => loadPlaceholder() },
  { id: "json-diff", name: "JSON Diff", description: "JSON 对比", category: "开发工具", component: () => loadPlaceholder() },
  { id: "regex-tester", name: "RegEx Tester", description: "正则测试", category: "开发工具", featured: true, component: () => loadCore("RegexTesterTool") },
  { id: "regex-cheatsheet", name: "RegEx CheatSheet", description: "正则速查", category: "开发工具", component: () => loadPlaceholder() },
  { id: "http-status", name: "HTTP Status", description: "状态码查询", category: "开发工具", component: () => loadPlaceholder() },
  { id: "user-agent-parser", name: "UA Parser", description: "浏览器信息解析", category: "开发工具", component: () => loadPlaceholder() },
  { id: "mime-search", name: "MIME Search", description: "MIME 类型查询", category: "开发工具", component: () => loadPlaceholder() },

  { id: "base64-encode", name: "Base64 Encode", description: "Base64 编码/解码", category: "编码/解码", featured: true, component: () => loadCore("Base64Tool") },
  { id: "url-encode", name: "URL Encode", description: "URL 编解码", category: "编码/解码", component: () => loadPlaceholder() },
  { id: "jwt-generator", name: "JWT Generator", description: "本地 JWT 生成", category: "编码/解码", component: () => loadPlaceholder() },
  { id: "hash-generator", name: "Hash Generator", description: "MD5/SHA 摘要", category: "编码/解码", component: () => loadPlaceholder() },

  { id: "url-parser", name: "URL Parser", description: "URL 解析", category: "网络工具", component: () => loadPlaceholder() },
  { id: "query-parser", name: "Query Parser", description: "查询参数解析", category: "网络工具", component: () => loadPlaceholder() },
  { id: "dns-lookup", name: "DNS Lookup", description: "域名解析（待扩展 API）", category: "网络工具", component: () => loadPlaceholder() },
  { id: "ip-info", name: "IP Info", description: "IP / Whois 查询（待扩展 API）", category: "网络工具", component: () => loadPlaceholder() },

  { id: "text-diff", name: "Text Diff", description: "文本对比", category: "文本处理", component: () => loadPlaceholder() },
  { id: "text-case", name: "Case Convert", description: "大小写转换", category: "文本处理", component: () => loadPlaceholder() },
  { id: "word-count", name: "Word Count", description: "字数统计", category: "文本处理", component: () => loadPlaceholder() },
  { id: "markdown-preview", name: "Markdown Preview", description: "Markdown 实时渲染", category: "文本处理", featured: true, component: () => loadCore("MarkdownPreviewTool") },
  { id: "markdown-toc", name: "Markdown TOC", description: "自动目录", category: "文本处理", component: () => loadPlaceholder() },

  { id: "random-color", name: "Random Color", description: "随机颜色与调色板", category: "随机生成", featured: true, component: () => loadCore("RandomColorTool") },
  { id: "password-generator", name: "Password Generator", description: "密码生成", category: "随机生成", featured: true, component: () => loadCore("PasswordGeneratorTool") },
  { id: "name-generator", name: "Name Generator", description: "名字生成", category: "随机生成", component: () => loadPlaceholder() },
  { id: "fake-user", name: "Fake User", description: "虚拟用户数据", category: "随机生成", component: () => loadPlaceholder() },
  { id: "quote-generator", name: "Quote Generator", description: "随机名言", category: "随机生成", component: () => loadPlaceholder() },
  { id: "lorem-image", name: "Placeholder Image", description: "占位图", category: "随机生成", component: () => loadPlaceholder() },
  { id: "dice-roller", name: "Dice Roller", description: "骰子", category: "随机生成", component: () => loadPlaceholder() },
  { id: "lottery-picker", name: "Lottery Picker", description: "抽奖器", category: "随机生成", component: () => loadPlaceholder() },
  { id: "story-prompt", name: "Writing Prompt", description: "写作灵感", category: "随机生成", component: () => loadPlaceholder() },

  { id: "csv-to-json", name: "CSV → JSON", description: "CSV 转 JSON", category: "文件处理", featured: true, component: () => loadCore("CsvToJsonTool") },
  { id: "json-to-csv", name: "JSON → CSV", description: "JSON 转 CSV", category: "文件处理", component: () => loadPlaceholder() },
  { id: "text-to-pdf", name: "Text → PDF", description: "文本转 PDF", category: "文件处理", component: () => loadPlaceholder() },
  { id: "image-to-pdf", name: "Image → PDF", description: "图片转 PDF", category: "文件处理", component: () => loadPlaceholder() },
  { id: "file-hash", name: "File Hash", description: "文件摘要", category: "文件处理", component: () => loadPlaceholder() },

  { id: "image-compress", name: "Image Compress", description: "图片压缩", category: "图片工具", featured: true, component: () => loadCore("ImageCompressTool") },
  { id: "image-resize", name: "Image Resize", description: "图片尺寸调整", category: "图片工具", component: () => loadPlaceholder() },
  { id: "image-crop", name: "Image Crop", description: "图片裁剪", category: "图片工具", component: () => loadPlaceholder() },
  { id: "image-to-base64", name: "Img → Base64", description: "图片转 Base64", category: "图片工具", component: () => loadPlaceholder() },

  { id: "ai-json-explain", name: "AI JSON Explain", description: "JSON 解释（本地规则版）", category: "AI工具", component: () => loadPlaceholder() },
  { id: "ai-regex-generator", name: "AI Regex Gen", description: "正则生成（规则版）", category: "AI工具", component: () => loadPlaceholder() },
  { id: "ai-text-rewrite", name: "AI Rewrite", description: "文本优化（模板版）", category: "AI工具", component: () => loadPlaceholder() },
  { id: "ai-code-explain", name: "AI Code Explain", description: "代码解释（模板版）", category: "AI工具", component: () => loadPlaceholder() },

  { id: "timestamp-converter", name: "Timestamp Converter", description: "时间戳转换", category: "开发工具", featured: true, component: () => loadCore("TimestampConverterTool") },
  { id: "uuid-generator", name: "UUID Generator", description: "UUID 生成", category: "开发工具", featured: true, component: () => loadCore("UuidGeneratorTool") },

  { id: "slugify", name: "Slugify", description: "文本转 URL Slug", category: "文本处理", component: () => loadPlaceholder() },
  { id: "cron-parser", name: "Cron Parser", description: "Cron 表达式解析", category: "开发工具", component: () => loadPlaceholder() },
  { id: "uuid-validator", name: "UUID Validator", description: "UUID 校验", category: "开发工具", component: () => loadPlaceholder() },
  { id: "jwt-decoder", name: "JWT Decoder", description: "JWT 解析", category: "编码/解码", component: () => loadPlaceholder() },
  { id: "html-escape", name: "HTML Escape", description: "HTML 转义", category: "编码/解码", component: () => loadPlaceholder() },
  { id: "yaml-json", name: "YAML ↔ JSON", description: "YAML 与 JSON 转换", category: "文件处理", component: () => loadPlaceholder() },
  { id: "qr-generator", name: "QR Generator", description: "二维码生成", category: "随机生成", component: () => loadPlaceholder() },
  { id: "color-converter", name: "Color Converter", description: "颜色格式转换", category: "图片工具", component: () => loadPlaceholder() },
  { id: "image-metadata", name: "Image Metadata", description: "图片元信息读取", category: "图片工具", component: () => loadPlaceholder() },
  { id: "text-sort", name: "Text Sort", description: "文本排序去重", category: "文本处理", component: () => loadPlaceholder() },
  { id: "unit-converter", name: "Unit Converter", description: "常用单位换算", category: "开发工具", component: () => loadPlaceholder() },
];

export const toolMap = new Map(tools.map((tool) => [tool.id, tool]));

export const categoryOrder: ToolCategory[] = [
  "开发工具",
  "编码/解码",
  "网络工具",
  "文本处理",
  "随机生成",
  "文件处理",
  "图片工具",
  "AI工具",
];

export const categoryAnchors: Record<ToolCategory, string> = {
  "开发工具": "dev-tools",
  "编码/解码": "codec-tools",
  "网络工具": "network-tools",
  "文本处理": "text-tools",
  "随机生成": "random-tools",
  "文件处理": "file-tools",
  "图片工具": "image-tools",
  "AI工具": "ai-tools",
};
