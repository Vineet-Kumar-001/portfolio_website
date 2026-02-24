import Link from "next/link";

export default function RecsysCaseStudy() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-4xl px-4 pb-16 pt-8">
        <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-violet-400">
          Case study · Recommender systems
        </p>
        <h1 className="mb-2 font-display text-2xl font-semibold">
          Personalized content recommendations
        </h1>
        <p className="mb-4 text-sm text-slate-300">
          A recommendation engine that combines behavioural, semantic, and
          contextual signals to rank content for each user.
        </p>

        <div className="mb-6 flex flex-wrap gap-2 text-[11px] text-slate-300">
          <span className="rounded-full border border-violet-400/70 bg-violet-950/60 px-2 py-0.5 text-violet-100">
            PyTorch
          </span>
          <span className="rounded-full border border-slate-500 px-2 py-0.5">
            Embeddings
          </span>
          <span className="rounded-full border border-slate-500 px-2 py-0.5">
            Ranking
          </span>
        </div>

        <div className="space-y-4 text-sm text-slate-200">
          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              Problem
            </h2>
            <p className="text-xs text-slate-300">
              With a growing catalog, showing the same &quot;trending&quot; items to
              everyone was leaving value on the table. The goal was to create a
              feed that adapts to individual preferences.
            </p>
          </section>

          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              Approach
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
              <li>
                Built user and item embeddings from behavioural logs and content
                metadata.
              </li>
              <li>
                Combined multiple candidate generators (e.g. similar users,
                similar items, trending) and passed them through a ranking
                model.
              </li>
              <li>
                Evaluated offline with ranking metrics, then ran A/B tests to
                measure online impact on engagement and guardrail metrics.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              What I learned
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
              <li>
                How cold-start and long-tail content issues show up in real
                data.
              </li>
              <li>
                Why calibration and diversity matter alongside pure click-through
                lift.
              </li>
              <li>
                How to partner with product on defining success metrics that
                balance user experience and business goals.
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-6 flex items-center justify-between text-[11px] text-slate-400">
          <Link href="/projects" className="hover:text-slate-100">
            ← Back to all projects
          </Link>
        </div>
      </section>
    </main>
  );
}

