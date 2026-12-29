import Link from "next/link";
import { Bell, BriefcaseBusiness, ChevronDown } from "lucide-react";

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
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-full text-[#686661] transition hover:bg-black/[0.05]"
            type="button"
          >
            <Bell size={18} strokeWidth={1.8} />
            <span className="absolute right-[9px] top-[8px] size-1.5 rounded-full bg-[#df6846]" />
          </button>
          <button className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-2.5 shadow-[0_1px_4px_rgba(27,25,20,0.07)]" type="button">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#eee4da] text-[11px] font-semibold text-[#6b5444]">AM</span>
            <span className="hidden text-[12px] font-medium sm:block">Alex Morgan</span>
            <ChevronDown size={14} className="text-[#888680]" />
          </button>
        </div>
      </div>
    </header>
  );
}
