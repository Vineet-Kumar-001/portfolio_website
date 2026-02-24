import Link from "next/link";

export default function NewsSentimentCaseStudy() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-4xl px-4 pb-16 pt-8">
        <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-sky-400">
          Case study · LLM · RAG
        </p>
        <h1 className="mb-2 font-display text-2xl font-semibold">
          Real-time news sentiment &amp; forecast engine
        </h1>
        <p className="mb-4 text-sm text-slate-300">
          An end-to-end system that ingests news in real time, extracts
          sentiment, and forecasts sentiment trends across topics.
        </p>

        <div className="mb-6 flex flex-wrap gap-2 text-[11px] text-slate-300">
          <span className="rounded-full border border-sky-400/70 bg-sky-950/60 px-2 py-0.5 text-sky-100">
            Python
          </span>
          <span className="rounded-full border border-slate-500 px-2 py-0.5">
            NLP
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
              News moves quickly. The goal was to track how sentiment around
              certain topics (companies, sectors, events) evolves over time and
              to forecast where it might be heading next.
            </p>
          </section>

          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              Approach
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
              <li>
                Built an ingestion pipeline that periodically fetches news
                articles and headlines from configured feeds.
              </li>
              <li>
                Cleaned and normalized text, then applied a sentiment model to
                score each item.
              </li>
              <li>
                Aggregated sentiment across topics and time windows to build
                sentiment indices.
              </li>
              <li>
                Used time-series modeling to forecast future sentiment levels,
                providing a &quot;sentiment outlook&quot; for each topic.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-1 text-sm font-semibold text-slate-100">
              What I learned
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
              <li>
                The importance of robust text cleaning and deduplication before
                running models.
              </li>
              <li>
                How sentiment noise can affect forecasts and how to smooth it
                with the right time windows.
              </li>
              <li>
                How to design a simple, inspectable set of metrics and plots so
                non-technical collaborators can understand model behaviour.
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-6 flex items-center justify-between text-[11px] text-slate-400">
          <Link href="/projects" className="hover:text-slate-100">
            ← Back to all projects
          </Link>
          <a
            href="https://github.com/Vineet-Kumar-001/Real-Time-News-Sentiment---Forecast-Engine"
            target="_blank"
            rel="noreferrer"
            className="text-sky-400 hover:text-sky-300"
          >
            View code on GitHub
          </a>
        </div>
      </section>
    </main>
  );
}

