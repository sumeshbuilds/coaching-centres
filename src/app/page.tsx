import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Rocket } from "lucide-react";
import { institutes, instituteSlugs } from "@/data/institutes";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFDF7] px-5 py-10 text-slate-950 sm:py-16">
      <section className="mx-auto max-w-[1180px]">
        <div className="rounded-[2rem] border border-teal-100 bg-white p-6 shadow-2xl shadow-slate-900/8 sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-700 text-white">
            <GraduationCap className="h-8 w-8" />
          </div>
          <p className="mt-6 text-sm font-black uppercase tracking-[0.2em] text-teal-700">
            Coaching Centre Demo System
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
            One Next.js template, many Sambalpur coaching demos.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Share a separate demo link with each coaching centre while keeping one
            GitHub repo and one Vercel project.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/demo/lalan-commerce"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-black text-white shadow-lg shadow-teal-900/20 transition hover:bg-teal-800"
            >
              Open Lalan Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://vercel.com/docs/git/vercel-for-github"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-black text-slate-900 transition hover:bg-teal-50"
            >
              Vercel + GitHub Setup
              <Rocket className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {instituteSlugs.map((slug) => {
            const institute = institutes[slug];

            return (
              <Link
                key={slug}
                href={`/demo/${slug}`}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
                    /demo/{slug}
                  </span>
                </div>
                <h2 className="mt-5 text-xl font-black">{institute.name}</h2>
                <p className="mt-2 text-sm font-bold text-teal-700">
                  {institute.niche}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {institute.area}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-teal-700">
                  View demo
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
