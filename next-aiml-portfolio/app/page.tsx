import dynamic from "next/dynamic";
import Link from "next/link";

const HeroSection = dynamic(
  () => import("@/components/HeroSection").then((m) => m.HeroSection),
  { ssr: false }
);

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <HeroSection />

      <section
        id="about"
        className="mx-auto max-w-5xl px-4 pb-12 pt-4 md:pt-6"
      >
        <h2 className="mb-2 font-display text-xl font-semibold">About</h2>
        <p className="text-sm text-slate-300">
          I enjoy working at the edge where ideas become systems. My work spans
          classical ML, deep learning, and generative models, with a strong bias
          toward production reliability and measurable impact.
        </p>
      </section>

      <section id="skills" className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="mb-2 font-display text-xl font-semibold">
          Skills &amp; stack
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Applied ML &amp; modeling</h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>Supervised &amp; unsupervised learning, sequence models</li>
              <li>Recommender systems, ranking, personalization</li>
              <li>LLMs, prompt‑engineering, RAG, fine‑tuning</li>
              <li>Experiment design, A/B testing, offline metrics</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Data &amp; MLOps</h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>Feature pipelines, data quality &amp; monitoring</li>
              <li>Batch, real‑time, and streaming deployments</li>
              <li>Experiment tracking &amp; model registry</li>
              <li>Observability, drift detection, incident response</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Systems &amp; infra</h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>Cloud, containers, basic Kubernetes</li>
              <li>REST/GraphQL APIs, microservices</li>
              <li>Vector databases, feature stores</li>
              <li>Performance, cost, and reliability trade‑offs</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Languages &amp; tools</h3>
            <p className="text-xs text-slate-300">
              Python, C/C++, R, SQL, PyTorch, TensorFlow, scikit‑learn, pandas,
              NumPy, MLflow, W&amp;B, Git, Docker.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="mb-2 font-display text-xl font-semibold">
          Selected projects
        </h2>
        <p className="mb-4 text-sm text-slate-300">
          Case‑study style highlights. Replace the placeholders below with your
          own work when you are ready.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <div className="mb-2 flex gap-2 text-[11px]">
              <span className="rounded-full border border-sky-400/70 bg-sky-950/60 px-2 py-0.5 text-sky-100">
                LLM · RAG
              </span>
              <span className="rounded-full border border-slate-500 px-2 py-0.5 text-slate-300">
                Production
              </span>
            </div>
            <h3 className="mb-1 text-sm font-semibold">
              Conversational support copilot
            </h3>
            <p className="mb-2 text-xs text-slate-300">
              LLM‑powered assistant that helps support agents answer tickets
              faster with grounded responses.
            </p>
            <Link
              href="/projects/news-sentiment"
              className="text-[11px] font-medium text-sky-400 hover:text-sky-300"
            >
              View case study
            </Link>
          </article>
          <article className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <div className="mb-2 flex gap-2 text-[11px]">
              <span className="rounded-full border border-emerald-400/70 bg-emerald-950/60 px-2 py-0.5 text-emerald-100">
                Time‑series
              </span>
              <span className="rounded-full border border-slate-500 px-2 py-0.5 text-slate-300">
                Real‑time
              </span>
            </div>
            <h3 className="mb-1 text-sm font-semibold">
              Real‑time anomaly detection pipeline
            </h3>
            <p className="mb-2 text-xs text-slate-300">
              Streaming anomaly detection for product metrics, catching
              regressions before customers feel them.
            </p>
            <Link
              href="/projects/anomaly-detection"
              className="text-[11px] font-medium text-emerald-300 hover:text-emerald-200"
            >
              View case study
            </Link>
          </article>
          <article className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <div className="mb-2 flex gap-2 text-[11px]">
              <span className="rounded-full border border-violet-400/70 bg-violet-950/60 px-2 py-0.5 text-violet-100">
                Recsys
              </span>
              <span className="rounded-full border border-slate-500 px-2 py-0.5 text-slate-300">
                Online impact
              </span>
            </div>
            <h3 className="mb-1 text-sm font-semibold">
              Personalized content recommendations
            </h3>
            <p className="mb-2 text-xs text-slate-300">
              Recommendation engine combining behavioural, semantic, and
              contextual signals.
            </p>
            <Link
              href="/projects/recsys"
              className="text-[11px] font-medium text-violet-300 hover:text-violet-200"
            >
              View case study
            </Link>
          </article>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="mb-2 font-display text-xl font-semibold">Experience</h2>
        <div className="border-l border-slate-700 pl-4">
          <div className="relative mb-4">
            <div className="absolute -left-1.5 top-1 h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
            <h3 className="text-sm font-semibold">
              Data Science Engineer Intern · Infosys Springboard
            </h3>
            <p className="text-[11px] text-slate-400">
              AIML Internship · Remote / Online
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Practical data science and ML internship working with real‑world
              datasets, from preprocessing and EDA to modeling and evaluation.
            </p>
          </div>
        </div>
      </section>

      <section id="stack" className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="mb-2 font-display text-xl font-semibold">
          Core features &amp; tech stack (Phase 2)
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Core experience</h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>
                Hero 3D scene built with React Three Fiber and @react-three/drei,
                reactive to mouse and scroll.
              </li>
              <li>
                Projects grid with filters and animated case‑study pages focused
                on problem, approach, and impact.
              </li>
              <li>Human‑readable About section and collaboration principles.</li>
              <li>Contact hub with Calendly link and a reliable email form.</li>
              <li>Sticky navigation and mobile‑first layout.</li>
              <li>SEO/meta tuned for discoverability by hiring managers.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Implementation details</h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>
                <strong>Stack:</strong> Next.js (app router) with React for SSR
                and routing.
              </li>
              <li>
                <strong>3D &amp; motion:</strong> React Three Fiber,
                @react-three/drei, and Framer Motion or GSAP for transitions.
              </li>
              <li>
                <strong>Styling:</strong> Tailwind CSS with custom fonts and
                design tokens.
              </li>
              <li>
                <strong>Contact:</strong> Node/Next API route wired to SendGrid
                for email delivery.
              </li>
              <li>
                <strong>Deployment:</strong> Vercel, with preview deployments on
                branches.
              </li>
              <li>
                <strong>Perf:</strong> Lazy‑loaded 3D, SSR content, and image
                optimization.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-2 font-display text-xl font-semibold">Let&apos;s talk</h2>
        <p className="mb-4 text-sm text-slate-300">
          Interested in working together, hiring, or just geeking out about
          AI/ML systems? I&apos;d love to hear from you.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Book time</h3>
            <p className="mb-3 text-xs text-slate-300">
              Prefer a quick call? Use Calendly to grab a slot that works for
              you.
            </p>
            <a
              href="#"
              className="inline-flex items-center rounded-full border border-sky-500 bg-sky-500 px-4 py-1.5 text-xs font-medium text-slate-950 shadow-lg hover:bg-sky-400"
            >
              Open Calendly
            </a>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
            <h3 className="mb-2 text-sm font-semibold">Email form</h3>
            <p className="mb-3 text-xs text-slate-300">
              Or send a quick message directly. This posts to a Next.js API
              route with room for SendGrid integration.
            </p>
            <form
              className="space-y-2 text-xs"
              method="post"
              action="/api/contact"
            >
              <div>
                <label className="mb-1 block text-slate-300" htmlFor="email">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-slate-300" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={3}
                  className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-100 outline-none focus:border-sky-500"
                />
              </div>
              <button
                type="submit"
                className="rounded-full border border-slate-500 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-50 hover:bg-slate-700"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

