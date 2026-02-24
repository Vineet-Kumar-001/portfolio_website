import Link from "next/link";

const projects = [
  {
    slug: "news-sentiment",
    title: "Real-time news sentiment & forecast engine",
    badge: "LLM · RAG",
    summary:
      "Pipeline that ingests news, extracts sentiment, and forecasts sentiment trends over time.",
    accent: "sky"
  },
  {
    slug: "anomaly-detection",
    title: "Real-time anomaly detection pipeline",
    badge: "Time-series",
    summary:
      "System for catching anomalies in streaming metrics before they reach users.",
    accent: "emerald"
  },
  {
    slug: "recsys",
    title: "Personalized content recommendations",
    badge: "Recsys",
    summary:
      "Recommendation engine combining behaviour, semantics, and context for ranked feeds.",
    accent: "violet"
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-8">
        <h1 className="mb-2 font-display text-2xl font-semibold">
          Project case studies
        </h1>
        <p className="mb-6 text-sm text-slate-300">
          A few applied AI/ML systems I&apos;ve explored. Each case focuses on the
          problem, approach, and what I learned.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl transition hover:border-sky-400/70 hover:shadow-sky-500/20"
            >
              <span className="mb-2 inline-flex rounded-full border border-slate-500 px-2 py-0.5 text-[11px] text-slate-200">
                {p.badge}
              </span>
              <h2 className="mb-1 text-sm font-semibold group-hover:text-sky-200">
                {p.title}
              </h2>
              <p className="text-xs text-slate-300">{p.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

