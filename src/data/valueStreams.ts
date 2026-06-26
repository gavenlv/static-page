export interface Community {
  name: string;
  lead: string;
  leadInitials: string;
  nextTalk: string;
  nextDate: string;
  members: number;
}

export interface ValueStream {
  id: string;
  code: string;
  name: string;
  tagline: string;
  color: "cyan" | "violet" | "amber";
  locations: string[];
  communities: Record<string, Community>;
}

export const valueStreams: ValueStream[] = [
  {
    id: "vs-1",
    code: "VS // 01",
    name: "Platform Infra",
    tagline: "Compute, storage, edge — the substrate everything else runs on.",
    color: "cyan",
    locations: ["Singapore", "Berlin"],
    communities: {
      "Singapore": {
        name: "SGP // Platform Pod",
        lead: "Hiroshi Nakamura",
        leadInitials: "HN",
        nextTalk: "Tuning Linux cgroups for noisy-neighbor workloads",
        nextDate: "Wed 14:00 SGT",
        members: 42,
      },
      "Berlin": {
        name: "BER // Edge Guild",
        lead: "Lena Voss",
        leadInitials: "LV",
        nextTalk: "Rust at the edge: lessons from 8 months in prod",
        nextDate: "Thu 17:00 CET",
        members: 31,
      },
    },
  },
  {
    id: "vs-2",
    code: "VS // 02",
    name: "Data & AI",
    tagline: "Pipelines, models, evals — from raw bytes to reliable inference.",
    color: "violet",
    locations: ["Toronto", "Bengaluru"],
    communities: {
      "Toronto": {
        name: "YYZ // Vector Lab",
        lead: "Priya Subramanian",
        leadInitials: "PS",
        nextTalk: "Vector search at scale: HNSW vs. IVF, revisited",
        nextDate: "Tue 11:00 EST",
        members: 38,
      },
      "Bengaluru": {
        name: "BLR // Eval Society",
        lead: "Karim El-Sayed",
        leadInitials: "KE",
        nextTalk: "LLM evals in CI: 6 months of postmortems",
        nextDate: "Fri 15:30 IST",
        members: 56,
      },
    },
  },
  {
    id: "vs-3",
    code: "VS // 03",
    name: "Developer Experience",
    tagline: "Tools, frameworks, and the inner loop that ships product.",
    color: "amber",
    locations: ["London", "São Paulo", "Remote"],
    communities: {
      "London": {
        name: "LDN // DX Collective",
        lead: "Sara Lindqvist",
        leadInitials: "SL",
        nextTalk: "GraphQL federation: schema design at the seams",
        nextDate: "Mon 16:00 GMT",
        members: 27,
      },
      "São Paulo": {
        name: "GRU // Frontend Ops",
        lead: "Diego Alvarez",
        leadInitials: "DA",
        nextTalk: "From CRA to Bun: our 3-week migration",
        nextDate: "Wed 12:00 BRT",
        members: 19,
      },
      "Remote": {
        name: "REM // Async Hours",
        lead: "Naomi Park",
        leadInitials: "NP",
        nextTalk: "Feature flags as a platform, not a config file",
        nextDate: "Daily · async",
        members: 84,
      },
    },
  },
];

// Unique location list (for matrix headers)
export const allLocations = Array.from(
  new Set(valueStreams.flatMap((vs) => vs.locations)),
);
