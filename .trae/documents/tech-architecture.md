## 1. 架构设计 (Architecture)

纯前端单页应用，组件化拆分，所有数据使用本地 mock 数组（无后端、无 API）。

```mermaid
flowchart TB
    subgraph Frontend["Frontend (React + Vite + Tailwind)"]
        A["App.tsx (Layout / HUD)"] --> B["HeroSection"]
        A --> C["RoadmapSection"]
        A --> D["ValueStreamMatrix"]
        A --> E["FeaturedTalks"]
        A --> F["PastSpeakersWall"]
        A --> G["FooterSection"]
        B --> H["hooks/useCountUp"]
        C --> I["data/roadmap.ts"]
        D --> J["data/valueStreams.ts"]
        E --> K["data/featuredTalks.ts"]
        F --> L["data/speakers.ts"]
    end
    subgraph DataLayer["Static Data (TS)"]
        I
        J
        K
        L
    end
```

## 2. 技术栈 (Tech Stack)

- **Frontend**: React 18 + TypeScript + Vite
- **样式**: Tailwind CSS 3 + 自定义 CSS（扫描线、网格、glow 动效）
- **图标**: lucide-react
- **字体**: JetBrains Mono (display) + Inter (body)，通过 Google Fonts 引入
- **后端**: 无
- **数据**: 静态 mock（src/data/*.ts）
- **状态管理**: React useState / useMemo 即可，无需 zustand（无跨页共享状态）
- **包管理**: pnpm（优先） / npm

## 3. 路由 (Routes)

单页应用，仅一个路由：

| Route | 用途 |
|-------|------|
| `/` | 主页 — Hero + Roadmap + Value Stream Matrix + Featured Talks + Past Speakers + Footer |

## 4. 组件拆分 (Component Breakdown)

```
src/
├── App.tsx                       # 顶层布局 + HUD
├── main.tsx
├── index.css                     # Tailwind + 全局动效
├── components/
│   ├── hud/
│   │   └── TopBar.tsx           # 顶部时间 / 版本号 / 状态指示
│   ├── hero/
│   │   ├── HeroSection.tsx
│   │   └── LiveCounter.tsx      # 数字递增
│   ├── roadmap/
│   │   └── RoadmapSection.tsx   # 4 层金字塔
│   ├── matrix/
│   │   └── ValueStreamMatrix.tsx
│   ├── featured/
│   │   └── FeaturedTalks.tsx
│   ├── speakers/
│   │   └── PastSpeakersWall.tsx
│   ├── speaker/
│   │   └── SpeakerCard.tsx
│   ├── ui/
│   │   ├── Panel.tsx            # 切角发光面板
│   │   ├── MonoLabel.tsx        # // 01 标签
│   │   └── SectionHeader.tsx
│   └── footer/
│       └── FooterSection.tsx
├── hooks/
│   └── useCountUp.ts
└── data/
    ├── roadmap.ts
    ├── valueStreams.ts
    ├── featuredTalks.ts
    └── speakers.ts
```

## 5. 数据模型 (Data Models)

### 5.1 Roadmap Stage
```ts
type StageStatus = 'completed' | 'in-progress' | 'upcoming';
interface RoadmapStage {
  id: string;            // "L1", "L2", "L3", "L4"
  level: number;         // 1..4
  title: string;
  subtitle: string;
  cadence: string;       // "Weekly" / "Monthly" / "Quarterly"
  status: StageStatus;
  metric: { label: string; value: string };
}
```

### 5.2 Value Stream
```ts
interface Community {
  name: string;
  lead: string;
  nextTalk: string;
}
interface ValueStream {
  id: string;
  name: string;
  color: string;         // cyan / violet / amber
  locations: string[];
  communities: Record<string, Community>;  // location -> community
}
```

### 5.3 Featured Talk
```ts
interface FeaturedTalk {
  id: string;
  title: string;
  speaker: string;
  scope: 'Cross-Value-Stream' | 'Cross-Location';
  originStream: string;
  date: string;
  tags: string[];
}
```

### 5.4 Speaker
```ts
interface Speaker {
  id: string;
  name: string;
  avatar: string;        // URL
  topic: string;
  stream: string;
  location: string;
  date: string;
}
```

## 6. 视觉实现要点 (Visual Implementation Notes)

- **背景层**：`fixed inset-0` 网格背景（CSS linear-gradient 实现 32px 网格），叠加 `scanline` 动画
- **切角卡片**：使用 `clip-path: polygon(...)` 实现梯形 / 六边形切角
- **Glow 描边**：`box-shadow: 0 0 0 1px rgba(0,240,255,.4), 0 0 24px rgba(0,240,255,.2)`
- **HUD 风格**：`TopBar` 显示 `// V 2.4.0  •  SYS_ONLINE  •  ${liveTime}`，使用 `MonoLabel` 组件
- **数字递增**：使用 `requestAnimationFrame` + `easeOutCubic` 实现 count-up
- **动效**：使用 CSS animation + Tailwind `animate-*` 自定义 keyframes；不引入 framer-motion 以保持轻量
- **图片头像**：使用 `https://i.pravatar.cc/200?u={seed}` API（免登录、确定性种子）

## 7. 性能与可访问性 (Performance & A11y)

- 全部数据 mock，无网络请求
- 头像图片 `loading="lazy"`
- 关键内容使用语义化标签（`section` / `article` / `h2`）
- 颜色对比度满足 WCAG AA
- 动效尊重 `prefers-reduced-motion`
