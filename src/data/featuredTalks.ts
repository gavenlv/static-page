export type FeaturedScope = "Cross-Value-Stream" | "Cross-Location";

export interface FeaturedTalk {
  id: string;
  index: string; // FT-001 etc.
  title: string;
  speaker: string;
  speakerRole: string;
  avatar: string;
  scope: FeaturedScope;
  originStream: string;
  originLocations: string[];
  date: string;
  duration: string;
  tags: string[];
  abstract: string;
}

const avatar = (seed: string) => `https://i.pravatar.cc/200?u=${seed}`;

export const featuredTalks: FeaturedTalk[] = [
  {
    id: "ft-001",
    index: "FT // 001",
    title: "From Postgres to Planet-Scale: Our Sharding Journey",
    speaker: "Alex Chen",
    speakerRole: "Staff Engineer · Platform Infra",
    avatar: avatar("alex-chen-1"),
    scope: "Cross-Location",
    originStream: "Platform Infra",
    originLocations: ["Singapore", "Berlin", "Toronto"],
    date: "Q2 · 2026",
    duration: "45 min",
    tags: ["postgres", "sharding", "scalability"],
    abstract:
      "How we tore apart a 14 TB single-node Postgres and reassembled it into a globally distributed cluster — and the three things we wish we'd known in 2023.",
  },
  {
    id: "ft-002",
    index: "FT // 002",
    title: "LLM Evals in CI: Lessons from 6 Months in Production",
    speaker: "Karim El-Sayed",
    speakerRole: "Principal ML Engineer · Data & AI",
    avatar: avatar("karim-el-2"),
    scope: "Cross-Value-Stream",
    originStream: "Data & AI",
    originLocations: ["Bengaluru", "London"],
    date: "Q2 · 2026",
    duration: "35 min",
    tags: ["llm", "evals", "ci-cd"],
    abstract:
      "A field report on what actually breaks when you treat evals as a first-class CI signal — flaky prompts, drifting baselines, and the 4 dashboards we built.",
  },
  {
    id: "ft-003",
    index: "FT // 003",
    title: "Designing for Multi-Region Active-Active",
    speaker: "Marcus O'Neil",
    speakerRole: "Senior SRE · Platform Infra",
    avatar: avatar("marcus-oneil-3"),
    scope: "Cross-Value-Stream",
    originStream: "Platform Infra",
    originLocations: ["Berlin", "São Paulo"],
    date: "Q2 · 2026",
    duration: "40 min",
    tags: ["multi-region", "sre", "resilience"],
    abstract:
      "What 'active-active' really means at 80 ms p99, why we abandoned eventual consistency for vector clocks, and the migration playbook we used.",
  },
  {
    id: "ft-004",
    index: "FT // 004",
    title: "Cognitive Load is a Latency Problem",
    speaker: "Jenna Whitfield",
    speakerRole: "Engineering Manager · Developer Experience",
    avatar: avatar("jenna-w-4"),
    scope: "Cross-Location",
    originStream: "Developer Experience",
    originLocations: ["London", "Remote", "Toronto"],
    date: "Q3 · 2026",
    duration: "30 min",
    tags: ["dx", "design", "process"],
    abstract:
      "Why cognitive load is the dominant latency in shipping software, and three concrete UI patterns that took 4 hours off our weekly standup.",
  },
];
