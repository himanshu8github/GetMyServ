import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleHelp, Mail } from "lucide-react";
import SiteHeader from "@/components/site-header";

const questions = [
  {
    question: "Is it free to post a request?",
    answer: "Yes. Posting a request and comparing quotes is free. You decide if and when you want to hire a professional.",
  },
  {
    question: "What should I include in my request?",
    answer: "Add a clear title, choose the closest category, and include your expected budget and city or neighborhood. A specific description helps professionals understand your project.",
  },
  {
    question: "How will I know when I receive a quote?",
    answer: "Your request list shows how many quotes you have received. Open your request to review the responses as they arrive.",
  },
  {
    question: "Do I have to accept a quote?",
    answer: "No. There is no obligation to hire. You can compare your options and decide what works best for you.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-[#f4f3f1] text-[#20201f]">
      <SiteHeader />
      <main className="mx-auto max-w-[900px] px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <Link className="mb-7 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#77746e] transition hover:text-[#c65f40]" href="/requests">
          <ArrowLeft size={14} /> Back to requests
        </Link>
        <section className="rounded-[26px] bg-[#df6846] px-6 py-8 text-white sm:px-10 sm:py-10">
          <span className="mb-3 inline-flex size-10 items-center justify-center rounded-[14px] bg-white/15"><CircleHelp size={20} /></span>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[1.6px] text-white/75">Here to help</p>
          <h1 className="text-[30px] font-semibold tracking-[-1px] sm:text-[38px]">Help center</h1>
          <p className="mt-2 max-w-lg text-[12px] leading-5 text-white/85 sm:text-[13px]">
            Quick answers about posting a request and finding the right professional.
          </p>
        </section>

        <section className="mt-8 space-y-3">
          {questions.map(({ question, answer }) => (
            <article key={question} className="rounded-[18px] border border-black/[0.035] bg-white p-5 shadow-[0_2px_8px_rgba(35,32,25,0.035)] sm:p-6">
              <h2 className="text-[13px] font-semibold text-[#302f2c]">{question}</h2>
              <p className="mt-2 text-[11px] leading-5 text-[#77746e]">{answer}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 flex flex-col gap-4 rounded-[20px] bg-[#e9e8e5] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#d66a49]"><Mail size={16} /></span>
            <div>
              <h2 className="text-[13px] font-semibold text-[#383733]">Still have a question?</h2>
              <p className="mt-1 text-[11px] text-[#77746e]">Send our team a note and we’ll be happy to help.</p>
            </div>
          </div>
          <a className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#292825] px-4 text-[11px] font-semibold text-white transition hover:bg-[#45433f]" href="mailto:hello@homi.example">
            Email our team <ArrowRight size={14} />
          </a>
        </section>
      </main>
    </div>
  );
}
