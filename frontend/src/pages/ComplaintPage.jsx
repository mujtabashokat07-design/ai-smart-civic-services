import { ArrowDownRight, Cpu, ShieldCheck, Sparkles, SquarePlus } from "lucide-react";
import Navbar from "../components/Navbar";
import ComplaintForm from "../components/ComplaintForm";

const heroImage =
  "https://images.unsplash.com/photo-1523289333742-bea0d90fe604?auto=format&fit=crop&w=1600&q=80";

const features = [
  {
    icon: Cpu,
    title: "AI Analysis",
    description: "Automated classification with intelligent insights for every report.",
  },
  {
    icon: ShieldCheck,
    title: "Smart Categorization",
    description: "Complaint routing to the right city department instantly.",
  },
  {
    icon: Sparkles,
    title: "Priority Detection",
    description: "Urgent issues are flagged and accelerated by AI logic.",
  },
  {
    icon: SquarePlus,
    title: "Real-time Tracking",
    description: "Monitor complaint progress through the dashboard.",
  },
];

const steps = [
  {
    title: "Submit Complaint",
    description: "Describe the city issue and upload a photo if available.",
  },
  {
    title: "AI Analyzes",
    description: "Our model classifies category, priority, and summary instantly.",
  },
  {
    title: "Authorities Take Action",
    description: "City teams receive a structured report for fast response.",
  },
];

export default function ComplaintPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="relative overflow-hidden">
        <section
          className="relative isolate overflow-hidden bg-slate-950 py-24 sm:py-32"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(15,23,42,0.9), rgba(15,23,42,0.95)), url('${heroImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 via-indigo-500/10 to-cyan-400/10 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto grid max-w-2xl gap-12 text-center sm:gap-16">
              <div className="rounded-[40px] border border-white/10 bg-white/10 p-8 shadow-[0_25px_100px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-200/90">AI powered civic intelligence</p>
                <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  AI-Powered Smart Civic Complaint System
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-200/90 sm:text-lg">
                  Report city issues and let AI handle classification, prioritization, and resolution with a modern civic platform.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
                  <a href="#submit-complaint" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-600 px-8 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-cyan-500/30">
                    Report a Complaint
                    <ArrowDownRight className="ml-3 h-5 w-5" />
                  </a>
                  <a href="#how-it-works" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white/20 hover:bg-white/20">
                    How it works
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Powerful civic features</p>
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Built for city operations and citizen trust.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-slate-300">
                A modern dashboard experience that gives teams instant visibility, faster response, and smarter analytics.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-[32px] border border-white/10 bg-slate-900/80 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-slate-900/95">
                  <feature.icon className="h-7 w-7 text-cyan-400" />
                  <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Workflow</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                From report to resolution in three simple steps.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                The platform guides citizens and city teams with a clear, transparent workflow powered by AI classification and analytics.
              </p>
            </div>
            <div className="grid gap-4">
              {steps.map((step, index) => (
                <div key={step.title} className="rounded-[32px] border border-white/10 bg-slate-900/80 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-slate-900/95">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20">
                      <span className="text-sm font-semibold">{index + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="submit-complaint" className="mx-auto max-w-6xl px-6 pb-24 lg:px-8">
          <div className="rounded-[40px] border border-white/10 bg-white/10 p-8 shadow-[0_25px_100px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
            <div className="grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Submit your report</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Send your civic complaint with ease.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                  Fill out the form below and our AI will analyze the issue automatically for city services.
                </p>
              </div>
              <div className="rounded-[32px] border border-slate-200/10 bg-slate-950/80 p-6 shadow-soft">
                <ComplaintForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
