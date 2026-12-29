import Link from "next/link";
import { BriefcaseBusiness } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/[0.06] bg-[#f8f7f5]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/requests" className="flex items-center gap-2.5" aria-label="Homi home">
          <span className="flex size-9 items-center justify-center rounded-[13px] bg-[#df6846] text-white shadow-sm shadow-[#df6846]/20">
            <BriefcaseBusiness size={18} strokeWidth={2.2} />
          </span>
          <span className="text-[20px] font-semibold tracking-[-0.7px]">
            homi<span className="text-[#df6846]">.</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-[13px] font-medium text-[#777572] md:flex">
          <Link className="transition hover:text-[#262522]" href="/requests">My requests</Link>
          <Link className="transition hover:text-[#262522]" href="/how-it-works">How it works</Link>
          <Link className="transition hover:text-[#262522]" href="/help">Help center</Link>
        </nav>
      </div>
      <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-5 pb-3 md:hidden sm:px-8">
        <Link className="shrink-0 rounded-full bg-white px-3.5 py-2 text-[11px] font-medium text-[#55524d]" href="/requests">My requests</Link>
        <Link className="shrink-0 rounded-full bg-white px-3.5 py-2 text-[11px] font-medium text-[#55524d]" href="/how-it-works">How it works</Link>
        <Link className="shrink-0 rounded-full bg-white px-3.5 py-2 text-[11px] font-medium text-[#55524d]" href="/help">Help center</Link>
      </nav>
    </header>
  );
}
