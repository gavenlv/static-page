export type StageStatus = "completed" | "in-progress" | "upcoming";

export interface RoadmapStage {
  id: string;
  level: number;
  title: string;
  subtitle: string;
  cadence: string;
  status: StageStatus;
  metric: { label: string; value: string };
  scope: string;
  description: string;
}

export const roadmap: RoadmapStage[] = [
  {
    id: "L1",
    level: 1,
    title: "Team Local",
    subtitle: "Inside the squad",
    cadence: "Weekly",
    status: "completed",
    metric: { label: "talks / wk", value: "128" },
    scope: "Single team",
    description:
      "Each product team runs a 30-min show-and-tell. Anything is fair game — incidents, RFCs, postmortems, side projects.",
  },
  {
    id: "L2",
    level: 2,
    title: "Value Stream",
    subtitle: "Within one stream",
    cadence: "Bi-weekly",
    status: "in-progress",
    metric: { label: "communities", value: "09" },
    scope: "Value Stream",
    description:
      "Curated from team-local talks. Each Value Stream runs its own community across locations — pick a track, see a deeper cut.",
  },
  {
    id: "L3",
    level: 3,
    title: "Cross Value-Stream",
    subtitle: "Streams collide",
    cadence: "Monthly",
    status: "upcoming",
    metric: { label: "talks / mo", value: "06" },
    scope: "Cross VS",
    description:
      "Editors select the strongest talks from each Value Stream and re-broadcast them to the whole org. Pattern-shared, not product-shared.",
  },
  {
    id: "L4",
    level: 4,
    title: "Cross Location",
    subtitle: "Global stage",
    cadence: "Quarterly",
    status: "upcoming",
    metric: { label: "registrations", value: "2.4k" },
    scope: "Global",
    description:
      "Flagship summit. Two talks per quarter, livestreamed across every hub, archived forever in the public handbook.",
  },
];
