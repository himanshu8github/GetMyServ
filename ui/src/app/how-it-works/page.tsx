import Link from "next/link";
import { ArrowRight, Check, FilePlus2, MessageSquareText, Sparkles } from "lucide-react";
import SiteHeader from "@/components/site-header";

const steps = [
  {
    number: "01",
    icon: FilePlus2,
    title: "Tell us what you need",
    description: "Describe your project, choose a category, and share your budget and location. The more detail you add, the more useful the quotes will be.",
  },
  {
    number: "02",
    icon: MessageSquareText,
    title: "Compare local quotes",
    description: "Interested professionals in your area can respond with quotes. Keep track of replies from your requests dashboard.",
  },
  {
    number: "03",
    icon: Check,
    title: "Choose what works for you",
    description: "Review your options, ask questions, and choose the professional that feels right. There is no obligation to hire.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#f4f3f1] text-[#20201f]">
      <SiteHeader />
      <main className="mx-auto max-w-[1120px] px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <section className="relative overflow-hidden rounded-[26px] bg-[#df6846] px-6 py-9 text-white sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-10 -top-32 size-[340px] rounded-full border border-white/15" />
          <div className="relative z-10 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-medium tracking-wide">
              <Sparkles size={13} /> SIMPLE FROM START TO FINISH
            </span>
            <h1 className="text-[32px] font-semibold leading-tight tracking-[-1.3px] sm:text-[42px]">Your project, made easy.</h1>
            <p className="mt-3 max-w-lg text-[13px] leading-6 text-white/85 sm:text-[14px]">
              Find a local professional in three simple steps. No endless searching, just quotes that fit what you need.
            </p>
            <Link className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[12px] font-semibold text-[#32302d] transition hover:bg-[#fff7f3]" href="/requests#new-request">
              Create a request <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        <section className="pt-12 sm:pt-16">
          <div className="mb-6">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[1.6px] text-[#c86a4c]">Three easy steps</p>
            <h2 className="text-[23px] font-semibold tracking-[-0.7px] sm:text-[26px]">From request to done</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {steps.map(({ number, icon: Icon, title, description }) => (
              <article key={number} className="rounded-[20px] border border-black/[0.035] bg-white p-5 shadow-[0_2px_8px_rgba(35,32,25,0.035)] sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-[14px] bg-[#fdf0eb] text-[#d66a49]"><Icon size={18} /></span>
                  <span className="text-[11px] font-semibold tracking-wide text-[#c7c3bc]">{number}</span>
                </div>
                <h3 className="mt-5 text-[14px] font-semibold text-[#302f2c]">{title}</h3>
                <p className="mt-2 text-[11px] leading-5 text-[#77746e]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] bg-[#e9e8e5] p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-[15px] font-semibold text-[#383733]">Ready to find the right pro?</h2>
            <p className="mt-1 text-[11px] text-[#77746e]">Post your request for free and start comparing quotes.</p>
          </div>
          <Link className="inline-flex h-10 items-center gap-2 rounded-full bg-[#292825] px-4 text-[11px] font-semibold text-white transition hover:bg-[#45433f]" href="/requests#new-request">
            Get started <ArrowRight size={14} />
          </Link>
        </section>
      </main>
    </div>
  );
}
