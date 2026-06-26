## 1. 产品概述 (Product Overview)

Engineer Community Roadmap 数字风格展示页 — 面向全球分布式研发团队，清晰展示各 Value Stream / Location 小型工程师社区的知识分享路径，以及经过精选后上升到 Cross-Value-Stream / Cross-Location 层级的分享会，并通过往期讲师档案（头像、姓名、主题）建立工程师个人品牌与社区记忆点。

- **核心问题**：分散在不同 Value Stream 与 Location 的工程师社区各自沉淀大量技术分享，缺少统一、可视化、可发现的内容地图。
- **目标用户**：研发组织内的工程师、工程经理、社区运营者。
- **价值**：以"自下而上精选"机制放大高质量分享；以"Roadmap 视图"让工程师一眼看到下一场分享会在哪一层、由谁主导。

## 2. 核心功能 (Core Features)

### 2.1 用户角色
本项目为单页静态展示页，无登录态与权限区分。

| 角色 | 描述 |
|------|------|
| 访客 (Visitor) | 浏览 Roadmap、往期讲师、社区结构 |

### 2.2 功能模块

1. **顶部 Hero 区**：标题、副标题、当前季度活动数字、滚动动效
2. **Roadmap 横向时间轴 / 分层图**：展示 4 层（Team → Value Stream → Cross VS → Cross Location）
3. **Value Stream 矩阵**：3 个 VS × 多个 Location 的社区卡片矩阵
4. **精选分享展示区**：从 VS 层提升到 Cross VS / Cross Location 的精选主题卡片
5. **往期讲师 / 分享墙**：姓名、头像、主题、归属 Stream、日期，每人一卡
6. **页脚**：组织信息、订阅入口

### 2.3 页面详情

| 页面 | 模块 | 描述 |
|------|------|------|
| Home | Hero | 数字大屏风标题 + 副标语 + Live 数据 |
| Home | Roadmap | 4 层金字塔 / 阶梯式 Roadmap，含连接线与方向箭头 |
| Home | Value Stream Matrix | VS × Location 二维矩阵，每个 cell 展示社区 |
| Home | Featured Talks | 精选主题卡片，hover 弹出讲师 |
| Home | Past Speakers Wall | 网格卡片墙：头像、姓名、主题、Stream Tag |
| Home | Footer | 社区规则、加入方式 |

## 3. 核心流程 (Core Flow)

用户进入首页后，沿"自下而上"路径理解社区分享的流动逻辑：Team 内分享 → 沉淀到 Value Stream → 精选后上升到 Cross VS → 顶级分享流向 Cross Location。访客可在 Roadmap、Value Stream Matrix、Featured Talks、Past Speakers Wall 四个模块之间自由浏览。

```mermaid
flowchart TD
    A["Visitor lands on Home"] --> B["Hero impression"]
    B --> C["Roadmap 4-layer view"]
    C --> D["Value Stream Matrix"]
    D --> E["Featured Talks (Curated)"]
    E --> F["Past Speakers Wall"]
    F --> G["Join / Subscribe CTA"]
```

## 4. 用户界面设计 (UI Design)

### 4.1 设计风格

- **风格关键词**：Digital / Tech Dashboard / Cyber-Grid / Monospace-First
- **主色板**：
  - 背景：`#05060B` (near black with cool tint)
  - 表面：`#0B0F1A` (panel)
  - 主强调：`#00F0FF` (electric cyan)
  - 次强调：`#7C5CFF` (violet)
  - 警示 / 高亮：`#FFD23F` (amber pulse)
  - 文本：`#E6EDF3` / `#8B95A7`
- **字体**：
  - 标题：JetBrains Mono / Space Mono（等宽，数字感）
  - 正文：Inter（仅用于长段文本，避免 AI 默认字体滥用）
- **按钮 / 卡片**：
  - 1px 发光描边 (cyan / violet)
  - 内嵌 `MONO-LABEL` 标签 + 序号 `// 01`、`// 02`
  - 角落有十字定位点 / 终端式 `> _` 光标
- **图标**：使用 `lucide-react` 图标库
- **布局**：
  - 12-column 桌面优先
  - 不对称网格 + 大量留白
  - 卡片使用 `clip-path` 切角（梯形 / 六边形）凸显数字风
- **动效**：
  - 入场：staggered fade-up（每 80ms 错峰）
  - 持续：scanline 微动、cyan 发光呼吸
  - 交互：hover 时边框扫光、卡片微浮
  - 数字递增：Hero 区统计数字 count-up

### 4.2 页面设计概览

| 页面 | 模块 | UI 元素 |
|------|------|---------|
| Home | Hero | 顶部 HUD 栏（时间 / 版本号 / 状态点）、超大等宽标题、Live counter、扫描线 |
| Home | Roadmap | 4 段竖直/水平阶梯 + 连接箭头 + 每段标号、状态点（已发生 / 进行中 / 即将） |
| Home | Value Stream Matrix | 表格化矩阵 + 单元格小卡（社区名、Lead、下场分享） |
| Home | Featured Talks | 大卡 + 渐变描边 + 角标（Curated / Cross-VS / Cross-Location） |
| Home | Past Speakers Wall | 头像 + 姓名 + 主题 + Stream Tag，6 列网格，hover 翻转信息 |
| Home | Footer | 三栏（About / Join / Connect），底部状态栏 |

### 4.3 响应式 (Responsiveness)
- Desktop-first（≥1280px）
- Tablet (768–1279px)：Roadmap 折叠为 2×2 网格，矩阵变 2 列
- Mobile (≤767px)：所有模块单列堆叠；保留 Hero 标题动效

### 4.4 3D 场景
- 不使用 3D 场景
- 数字风格通过 CSS 扫描线、网格背景、glow 描边、counter 动效实现

## 5. 内容结构 (Content Structure - English)

### 5.1 Value Streams & Locations
- **Platform Infra** — Singapore, Berlin
- **Data & AI** — Toronto, Bengaluru
- **Developer Experience** — London, São Paulo, Remote

### 5.2 Sample Featured Talk Titles
- "From Postgres to Planet-Scale: Our Sharding Journey" — Cross-Location
- "LLM Evals in CI: Lessons from 6 Months in Production" — Cross-Value-Stream
- "Designing for Multi-Region Active-Active" — Cross-Value-Stream

### 5.3 Past Speakers (示例 12 位)
- Alex Chen — "Rust at the Edge"
- Priya Subramanian — "Vector Search @ Scale"
- Diego Alvarez — "GitOps for ML Pipelines"
- Hannah Becker — "Zero-Trust Service Mesh"
- Yuki Tanaka — "Type-Safe APIs with tRPC"
- Olivia Brown — "Observability Cost Tuning"
- Marcus O'Neil — "Bun + Edge Functions"
- Sara Lindqvist — "GraphQL Federation Patterns"
- Felix Hoffmann — "Postgres Logical Replication Deep Dive"
- Naomi Park — "Feature Flags at Scale"
- Karim El-Sayed — "Real-time CDC with Kafka & Flink"
- Jenna Whitfield — "Designing for Cognitive Load"
