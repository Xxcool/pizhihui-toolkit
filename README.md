# 皮智慧工具站

一个纯前端的在线工具集合平台，包含 50+ 实用小工具，所有操作均在浏览器本地完成，无需上传数据到服务器。

## 特性

- **隐私优先** - 所有数据处理均在浏览器本地完成，不上传任何隐私信息
- **即开即用** - 无需注册登录，打开即用
- **RetroUI 风格** - 复古像素美学设计，支持浅色/深色主题切换
- **响应式设计** - 完美适配桌面端和移动端
- **高扩展性** - 插件化架构，易于添加新工具

## 技术栈

- **框架**: Next.js 14 + TypeScript
- **样式**: TailwindCSS
- **UI 组件**: 自定义 RetroUI 组件库
- **构建工具**: Vite (Next.js 默认)

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
pnpm build
pnpm start
```

## 工具分类

| 分类 | 说明 |
|------|------|
| 开发工具 | JSON 格式化、正则测试、时间戳转换、UUID 生成等 |
| 编码/解码 | Base64 编解码、URL 编解码、Hash 生成等 |
| 网络工具 | URL 解析、查询参数解析等 |
| 文本处理 | Markdown 预览、大小写转换、字数统计等 |
| 随机生成 | 密码生成、随机颜色、名字生成等 |
| 文件处理 | CSV 转 JSON、JSON 转 CSV 等 |
| 图片工具 | 图片压缩、图片尺寸调整等 |
| AI 工具 | JSON 解释、正则生成等（本地规则版） |

## 项目结构

```
src/
├── app/                    # Next.js 页面
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 布局
│   └── tool/[id]/         # 工具详情页
├── components/            # 组件
│   ├── retro/             # RetroUI 组件库
│   ├── site-header.tsx    # 网站头部
│   └── theme-toggle.tsx   # 主题切换
├── lib/                   # 工具库
│   └── tools.ts           # 工具定义和配置
├── tools/                 # 工具实现
│   └── core-tools.tsx     # 核心工具组件
└── types/                 # TypeScript 类型定义
```

## 添加新工具

1. 在 `src/lib/tools.ts` 中添加工具定义：

```typescript
{
  id: "tool-id",
  name: "工具名称",
  description: "工具描述",
  category: "分类名称",
  featured: true, // 是否为精选工具
  component: () => loadCore("ToolComponent"),
}
```

2. 在 `src/tools/core-tools.tsx` 中实现工具组件。

## 部署

推荐使用 [Vercel](https://vercel.com) 进行部署：

```bash
vercel
```

或使用 Docker：

```bash
docker build -t pizhihui-toolkit .
docker run -p 3000:3000 pizhihui-toolkit
```

## 许可证

MIT License
