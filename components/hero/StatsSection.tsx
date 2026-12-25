import {
  articleMetadata,
  cheatsheetList,
  modelCatalog,
  resourceModules,
  simulationMetadata,
} from "@/lib/content";

const stats = [
  {
    value: String(Object.keys(simulationMetadata).length),
    label: "Simulations",
  },
  {
    value: String(Object.keys(articleMetadata).length),
    label: "Articles",
  },
  {
    value: String(cheatsheetList.length),
    label: "Cheatsheets",
  },
  {
    value: String(resourceModules.length),
    label: "Curriculum Phases",
  },
  {
    value: String(modelCatalog.length),
    label: "Compared Models",
  },
  { value: "100%", label: "Free & Open" },
];

export function StatsSection() {
  return (
    <section className="reveal border-y border-border bg-muted/30">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-6 py-12 text-center sm:grid-cols-3 sm:gap-8 lg:grid-cols-6">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl md:text-4xl">
              {stat.value}
            </div>
            <div className="mt-1 text-xs text-muted-foreground sm:mt-2 sm:text-sm">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
