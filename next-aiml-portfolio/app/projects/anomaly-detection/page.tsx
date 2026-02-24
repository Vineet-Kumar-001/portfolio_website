import Link from "next/link";

export default function AnomalyDetectionCaseStudy() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-4xl px-4 pb-16 pt-8">
        <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-emerald-400">
          Case study · Time-series
        </p>
        <h1 className="mb-2 font-display text-2xl font-semibold">
          Real-time anomaly detection pipeline
        </h1>
        <p className="mb-4 text-sm text-slate-300">
          A streaming anomaly detection system for product metrics, designed to
          surface regressions before customers feel them.
        </p>

        <div className="mb-6 flex flex-wrap gap-2 text-[11px] text-slate-300">
          <span className="rounded-full border border-emerald-400/70 bg-emerald-950/60 px-2 py-0.5 text-emerald-100">
            Python
          </span>
          <span className="rounded-full border border-slate-500 px-2 py-0.5">
            scikit-learn
          </span>
          <span className="rounded-full border border-slate-500 px-2 py-0.5">
            Time-series
          </span>
        </div>

        <div className="space-y-4 text-sm text-slate-200">
          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              Problem
            </h2>
            <p className="text-xs text-slate-300">
              Teams needed a way to detect unusual behaviour in key product
              metrics quickly, without drowning in false positives or manual
              dashboards.
            </p>
          </section>

          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              Approach
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
              <li>
                Modeled metrics as time series and evaluated multiple detection
                strategies (e.g. statistical tests, isolation forests, simple
                forecasting baselines).
              </li>
              <li>
                Chose a configuration that balanced sensitivity and precision for
                the most critical metrics.
              </li>
              <li>
                Exposed alerts through a simple API and notification hooks so
                other services or dashboards could consume them.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              What I learned
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
              <li>
                Why labeling &quot;true anomalies&quot; is hard in practice and how to
                iterate with partial feedback.
              </li>
              <li>
                How alert fatigue can be reduced with aggregation, cooldowns,
                and clear severity levels.
              </li>
              <li>
                How to present anomaly output so on-call engineers can quickly
                see what changed and why it matters.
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

