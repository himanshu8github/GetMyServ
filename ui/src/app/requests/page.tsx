"use client";

import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import SiteHeader from "@/components/site-header";
import {
  ArrowDownUp,
  ArrowRight,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  FilePlus2,
  Filter,
  MapPin,
  Plus,
  Search,
  Send,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";

type RequestCategory =
  | "Home services"
  | "Events"
  | "Design & creative"
  | "Moving"
  | "Technology";

type QuoteRequest = {
  id: number;
  title: string;
  category: RequestCategory;
  budget: number;
  city: string;
  quotes: number;
  createdAt: string;
  status: "Open" | "Getting quotes";
  initials: string;
  color: string;
};

const categories: RequestCategory[] = [
  "Home services",
  "Events",
  "Design & creative",
  "Moving",
  "Technology",
];

const startingRequests: QuoteRequest[] = [
  {
    id: 1,
    title: "Deep clean for a 2-bedroom apartment",
    category: "Home services",
    budget: 650,
    city: "Dubai Marina",
    quotes: 4,
    createdAt: "12 min ago",
    status: "Getting quotes",
    initials: "HC",
    color: "bg-[#f5e1d8] text-[#c96643]",
  },
  {
    id: 2,
    title: "Photographer for an intimate wedding",
    category: "Events",
    budget: 4200,
    city: "Jumeirah",
    quotes: 2,
    createdAt: "1 hour ago",
    status: "Getting quotes",
    initials: "EV",
    color: "bg-[#e4e9df] text-[#637455]",
  },
  {
    id: 3,
    title: "Brand identity for a new coffee shop",
    category: "Design & creative",
    budget: 3000,
    city: "Business Bay",
    quotes: 0,
    createdAt: "3 hours ago",
    status: "Open",
    initials: "DC",
    color: "bg-[#e5e3f1] text-[#756c9a]",
  },
  {
    id: 4,
    title: "Move a one-bedroom apartment",
    category: "Moving",
    budget: 1800,
    city: "Al Barsha",
    quotes: 6,
    createdAt: "Yesterday",
    status: "Getting quotes",
    initials: "MV",
    color: "bg-[#f4ecd8] text-[#a3843f]",
  },
];

const filters = ["All requests", ...categories] as const;
type RequestFilter = (typeof filters)[number];

function formatBudget(amount: number) {
  return new Intl.NumberFormat("en-AE", {
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Home() {
  const [requests, setRequests] = useState(startingRequests);
  const [activeFilter, setActiveFilter] = useState<RequestFilter>("All requests");
  const [search, setSearch] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<QuoteRequest | null>(null);
  const detailsDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = detailsDialogRef.current;
    if (!dialog) return;

    if (selectedRequest && !dialog.open) {
      dialog.showModal();
    } else if (!selectedRequest && dialog.open) {
      dialog.close();
    }
  }, [selectedRequest]);

  function closeRequestDetails() {
    detailsDialogRef.current?.close();
    setSelectedRequest(null);
  }

  const visibleRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    return requests.filter((request) => {
      const matchesCategory =
        activeFilter === "All requests" || request.category === activeFilter;
      const matchesSearch =
        query.length === 0 ||
        `${request.title} ${request.category} ${request.city}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, requests, search]);

  function addRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSubmitted(false);
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const category = String(formData.get("category") ?? "");
    const selectedCategory = categories.find((item) => item === category);
    const budget = Number(formData.get("budget"));
    const city = String(formData.get("city") ?? "").trim();

    if (title.length < 5) {
      setFormError("Add a little more detail to your request title.");
      return;
    }
    if (!selectedCategory) {
      setFormError("Choose a category to help us find the right pros.");
      return;
    }
    if (!Number.isFinite(budget) || budget <= 0) {
      setFormError("Enter a budget greater than AED 0.");
      return;
    }
    if (city.length < 2) {
      setFormError("Enter the city or neighborhood for this request.");
      return;
    }

    const initials = selectedCategory
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    setRequests((current) => [
      {
        id: Date.now(),
        title,
        category: selectedCategory,
        budget,
        city,
        quotes: 0,
        createdAt: "Just now",
        status: "Open",
        initials,
        color: "bg-[#f5e1d8] text-[#c96643]",
      },
      ...current,
    ]);
    setActiveFilter("All requests");
    setSearch("");
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-[#f4f3f1] text-[#20201f]">
      <SiteHeader />

      <main className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 sm:px-8 sm:pt-11 lg:px-12">
        <section className="relative mb-8 overflow-hidden rounded-[26px] bg-[#df6846] px-6 py-7 text-white sm:px-10 sm:py-9 lg:px-12">
          <div className="pointer-events-none absolute -right-10 -top-32 size-[340px] rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -right-2 -top-24 size-[260px] rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -right-[-110px] -top-16 size-[180px] rounded-full border border-white/15" />
          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-medium tracking-wide text-white/90">
              <Sparkles size={13} />
              YOUR SPACE, MADE EASIER
            </div>
            <h1 className="max-w-xl text-[30px] font-semibold leading-[1.13] tracking-[-1.2px] sm:text-[38px] sm:tracking-[-1.7px]">
              Good things start with a request.
            </h1>
            <p className="mt-2 max-w-md text-[13px] leading-6 text-white/80 sm:text-[14px]">
              Tell us what you need. Local professionals will send their best quotes, all in one place.
            </p>
            <a
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[12px] font-semibold text-[#32302d] shadow-sm transition hover:bg-[#fff7f3]"
              href="#new-request"
            >
              Make a request <ArrowRight size={15} />
            </a>
          </div>
          <div className="absolute bottom-[-52px] right-[7%] hidden size-[205px] items-center justify-center rounded-full bg-white/10 sm:flex">
            <div className="flex size-[145px] items-center justify-center rounded-full border border-white/35">
              <div className="flex size-[92px] items-center justify-center rounded-full bg-white/15">
                <FilePlus2 size={37} strokeWidth={1.3} />
              </div>
            </div>
          </div>
        </section>

        <section className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.82fr)] lg:gap-7">
          <div id="requests" className="min-w-0">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[1.6px] text-[#96938d]">Your activity</p>
                <h2 className="text-[23px] font-semibold tracking-[-0.7px]">My requests</h2>
                <p className="mt-1 text-[12px] text-[#85827d]">Keep track of your projects and incoming quotes.</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[11px] text-[#66635e] shadow-[0_1px_4px_rgba(27,25,20,0.04)]">
                <span className="size-1.5 rounded-full bg-[#df6846]" />
                <span><strong className="font-semibold text-[#242321]">{requests.length}</strong> active requests</span>
              </div>
            </div>

            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={`shrink-0 rounded-full px-3.5 py-2 text-[11px] font-medium transition ${
                      activeFilter === filter
                        ? "bg-[#292825] text-white shadow-sm"
                        : "bg-white text-[#77746f] hover:bg-[#ebe9e6]"
                    }`}
                    onClick={() => setActiveFilter(filter)}
                    type="button"
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <label className="flex h-9 min-w-[180px] items-center gap-2 rounded-full border border-[#e9e7e4] bg-white px-3 text-[#98958f] sm:max-w-[205px]">
                <Search size={14} />
                <input
                  aria-label="Search requests"
                  className="min-w-0 flex-1 bg-transparent text-[11px] text-[#33312e] outline-none placeholder:text-[#aaa7a1]"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search requests"
                  value={search}
                />
              </label>
            </div>

            <div className="space-y-3">
              {visibleRequests.map((request) => (
                <article
                  key={request.id}
                  className="group rounded-[20px] border border-black/[0.035] bg-white p-4 shadow-[0_2px_8px_rgba(35,32,25,0.035)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(35,32,25,0.07)] sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-[14px] text-[10px] font-semibold tracking-wide ${request.color}`}>
                      {request.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[10px] text-[#92908b]">{request.category}</span>
                        <span className="size-0.5 rounded-full bg-[#bdbab4]" />
                        <span className="inline-flex items-center gap-1 text-[10px] text-[#92908b]"><Clock3 size={11} /> {request.createdAt}</span>
                      </div>
                      <h3 className="mt-1.5 text-[14px] font-semibold leading-[1.4] tracking-[-0.15px] text-[#272623] sm:text-[15px]">
                        {request.title}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-[#77746e]">
                        <span className="inline-flex items-center gap-1"><MapPin size={12} /> {request.city}</span>
                        <span className="inline-flex items-center gap-1"><Wallet size={12} /> AED {formatBudget(request.budget)}</span>
                      </div>
                    </div>
                    <button aria-label={`More options for ${request.title}`} className="hidden size-8 shrink-0 items-center justify-center rounded-full text-[#9a9791] hover:bg-[#f5f4f2] sm:flex" type="button">
                      <ArrowDownUp size={15} />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#f1f0ee] pt-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-medium ${
                      request.quotes > 0
                        ? "bg-[#fdf0eb] text-[#bf5a3b]"
                        : "bg-[#f3f2ef] text-[#77746e]"
                    }`}>
                      <span className={`size-1.5 rounded-full ${request.quotes > 0 ? "bg-[#df6846]" : "bg-[#aaa7a0]"}`} />
                      {request.quotes > 0 ? `${request.quotes} quotes received` : "Waiting for quotes"}
                    </span>
                    <button
                      aria-label={`View details for ${request.title}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#373531] transition group-hover:text-[#cf5f3e]"
                      onClick={() => setSelectedRequest(request)}
                      type="button"
                    >
                      View details <ArrowRight size={13} />
                    </button>
                  </div>
                </article>
              ))}
              {visibleRequests.length === 0 && (
                <div className="rounded-[20px] border border-dashed border-[#d9d6d1] bg-white/60 px-5 py-12 text-center">
                  <Search className="mx-auto text-[#aaa7a0]" size={22} />
                  <p className="mt-3 text-[13px] font-medium text-[#45433f]">No requests found</p>
                  <p className="mt-1 text-[11px] text-[#85827d]">Try another search or category.</p>
                </div>
              )}
            </div>
          </div>

          <aside id="new-request" className="scroll-mt-24">
            <div className="rounded-[22px] border border-black/[0.035] bg-white p-5 shadow-[0_2px_8px_rgba(35,32,25,0.035)] sm:p-6">
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#c86a4c]">Let&apos;s get started</p>
                  <h2 className="text-[19px] font-semibold tracking-[-0.6px]">Create a request</h2>
                  <p className="mt-1 text-[11px] text-[#85827d]">It only takes a minute.</p>
                </div>
                <span className="flex size-9 items-center justify-center rounded-[13px] bg-[#fdf0eb] text-[#d66a49]">
                  <Plus size={19} />
                </span>
              </div>

              <form className="space-y-4" onSubmit={addRequest} noValidate>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium text-[#4c4a46]">What do you need?</span>
                  <input
                    className="h-10 w-full rounded-[11px] border border-[#e9e7e4] bg-[#fcfbfa] px-3 text-[12px] text-[#302f2c] outline-none transition placeholder:text-[#aaa7a1] focus:border-[#df886f] focus:bg-white focus:ring-2 focus:ring-[#df6846]/10"
                    maxLength={100}
                    name="title"
                    placeholder="e.g. Fix a leaking kitchen tap"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium text-[#4c4a46]">Category</span>
                  <span className="relative block">
                    <select className="h-10 w-full appearance-none rounded-[11px] border border-[#e9e7e4] bg-[#fcfbfa] px-3 pr-9 text-[12px] text-[#77746f] outline-none transition focus:border-[#df886f] focus:bg-white focus:ring-2 focus:ring-[#df6846]/10" defaultValue="" name="category" required>
                      <option disabled value="">Choose a category</option>
                      {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#99968f]" size={15} />
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-medium text-[#4c4a46]">Your budget</span>
                    <span className="flex h-10 items-center rounded-[11px] border border-[#e9e7e4] bg-[#fcfbfa] pl-3 transition focus-within:border-[#df886f] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#df6846]/10">
                      <span className="text-[10px] text-[#99968f]">AED</span>
                      <input className="min-w-0 flex-1 bg-transparent px-2 text-[12px] text-[#302f2c] outline-none placeholder:text-[#aaa7a1]" min="1" name="budget" placeholder="0" required type="number" />
                    </span>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-medium text-[#4c4a46]">City / area</span>
                    <span className="flex h-10 items-center gap-2 rounded-[11px] border border-[#e9e7e4] bg-[#fcfbfa] px-3 transition focus-within:border-[#df886f] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#df6846]/10">
                      <MapPin className="shrink-0 text-[#99968f]" size={14} />
                      <input className="min-w-0 flex-1 bg-transparent text-[12px] text-[#302f2c] outline-none placeholder:text-[#aaa7a1]" maxLength={60} name="city" placeholder="e.g. Dubai" required />
                    </span>
                  </label>
                </div>

                {formError && (
                  <p className="rounded-[10px] bg-[#fff0ed] px-3 py-2.5 text-[11px] leading-4 text-[#b44532]" role="alert">
                    {formError}
                  </p>
                )}
                {submitted && (
                  <p className="flex items-center gap-1.5 rounded-[10px] bg-[#edf6ee] px-3 py-2.5 text-[11px] text-[#477551]" role="status">
                    <Check size={14} /> Your request is live. Pros can now send you quotes.
                  </p>
                )}

                <button className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#df6846] text-[12px] font-semibold text-white shadow-[0_4px_10px_rgba(223,104,70,0.2)] transition hover:bg-[#cc5b3b] active:scale-[0.99]" type="submit">
                  <Send size={14} /> Post my request
                </button>
                <p className="text-center text-[10px] leading-4 text-[#96938d]">
                  Free to post. No obligation to hire.
                </p>
              </form>
            </div>

            <div className="mt-4 rounded-[20px] bg-[#e9e8e5] p-5">
              <div className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[#d66a49]"><Sparkles size={15} /></span>
                <div>
                  <h3 className="text-[12px] font-semibold text-[#383733]">A better way to get it done</h3>
                  <p className="mt-1 text-[10px] leading-[1.65] text-[#77746e]">Compare quotes from trusted local pros and choose what works for you.</p>
                  <a className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#bd5b3e]" href="/how-it-works">How it works <ArrowRight size={12} /></a>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-[#94918b]">
              <CircleHelp size={13} /> Need a hand? <a className="font-medium text-[#6f6c66] underline decoration-[#c6c3bd] underline-offset-2" href="mailto:hello@homi.example">Talk to our team</a>
            </div>
          </aside>
        </section>

      </main>
      <dialog
        aria-labelledby="request-detail-title"
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[540px] rounded-[24px] border-0 bg-transparent p-0 text-[#20201f] backdrop:bg-black/40 backdrop:backdrop-blur-sm"
        onClose={() => setSelectedRequest(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeRequestDetails();
        }}
        ref={detailsDialogRef}
      >
        {selectedRequest && (
          <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[24px] bg-white p-5 shadow-[0_20px_70px_rgba(20,18,16,0.2)] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-[15px] text-[10px] font-semibold tracking-wide ${selectedRequest.color}`}>
                  {selectedRequest.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#92908b]">{selectedRequest.category}</p>
                  <h2 className="mt-1 text-[18px] font-semibold leading-snug tracking-[-0.5px]" id="request-detail-title">
                    {selectedRequest.title}
                  </h2>
                </div>
              </div>
              <button
                aria-label="Close request details"
                autoFocus
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f4f3f1] text-[#77746e] transition hover:bg-[#ebe9e6]"
                onClick={closeRequestDetails}
                type="button"
              >
                <X size={17} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-[15px] bg-[#f8f7f5] p-4">
                <p className="text-[10px] text-[#8c8983]">Budget</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-[14px] font-semibold text-[#302f2c]">
                  <Wallet size={15} className="text-[#d66a49]" /> AED {formatBudget(selectedRequest.budget)}
                </p>
              </div>
              <div className="rounded-[15px] bg-[#f8f7f5] p-4">
                <p className="text-[10px] text-[#8c8983]">Location</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-[14px] font-semibold text-[#302f2c]">
                  <MapPin size={15} className="text-[#d66a49]" /> {selectedRequest.city}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[16px] border border-[#f0eeeb] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-[12px] font-semibold text-[#383733]">Quote activity</h3>
                  <p className="mt-1 text-[10px] text-[#85827d]">
                    {selectedRequest.quotes > 0
                      ? `${selectedRequest.quotes} professionals have responded`
                      : "Professionals can respond to your request"}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1.5 text-[10px] font-medium ${
                  selectedRequest.quotes > 0
                    ? "bg-[#fdf0eb] text-[#bf5a3b]"
                    : "bg-[#f3f2ef] text-[#77746e]"
                }`}>
                  {selectedRequest.status}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-[#f1f0ee] pt-3 text-[10px] text-[#85827d]">
                <Clock3 size={13} />
                Posted {selectedRequest.createdAt}
                <span className="mx-1 size-0.5 rounded-full bg-[#bdbab4]" />
                {selectedRequest.quotes} {selectedRequest.quotes === 1 ? "quote" : "quotes"}
              </div>
            </div>

            <button
              className="mt-5 h-10 w-full rounded-full bg-[#292825] text-[11px] font-semibold text-white transition hover:bg-[#45433f]"
              onClick={closeRequestDetails}
              type="button"
            >
              Close details
            </button>
          </div>
        )}
      </dialog>
      <div className="fixed bottom-4 right-4 hidden sm:block">
        <button aria-label="Filter requests" className="flex size-11 items-center justify-center rounded-full bg-white text-[#5f5c56] shadow-[0_4px_16px_rgba(35,32,25,0.13)] transition hover:text-[#d66a49]" type="button">
          <Filter size={17} />
        </button>
      </div>
    </div>
  );
}
