"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Status = "auto-responded" | "needs-review" | "viewing-booked" | "low-priority";

interface Enquiry {
  id: number;
  name: string;
  property: string;
  budget: string;
  moveDate: string;
  phone: string;
  score: number;
  status: Status;
  source: string;
  timeAgo: string;
  aiSummary: string;
  draftResponse: string;
}

const ENQUIRIES: Enquiry[] = [
  {
    id: 1,
    name: "James Whitfield",
    property: "2-bed flat, Clapham",
    budget: "£2,200/mo",
    moveDate: "1 Jun 2026",
    phone: "+44 7712 001234",
    score: 94,
    status: "auto-responded",
    source: "Rightmove",
    timeAgo: "2m ago",
    aiSummary: "Very strong lead. James is relocating from Leeds for work. Needs a 2-bed in SW4, budget confirmed at £2,200/mo. Fixed move date of 1 June. Immediately asked about viewing availability and mentioned he has a guarantor. High intent.",
    draftResponse: "Hi James, thanks for your enquiry about the 2-bed flat on Voltaire Road, SW4. I have two viewing slots available: Tuesday 13 May at 10am or Thursday 15 May at 3pm. Which works best for you? I can also send over the full brochure and EPC in the meantime.",
  },
  {
    id: 2,
    name: "Sarah Okonkwo",
    property: "1-bed flat, Brixton",
    budget: "£1,600/mo",
    moveDate: "Late May 2026",
    phone: "+44 7890 556677",
    score: 71,
    status: "needs-review",
    source: "Zoopla",
    timeAgo: "14m ago",
    aiSummary: "Moderate lead. Sarah is looking for a 1-bed in SW2/SW9. Budget is at the lower end of market. Mentioned she has a cat — the listing notes 'no pets considered', which needs agent review before responding.",
    draftResponse: "Hi Sarah, thank you for your interest in the 1-bed on Coldharbour Lane. Before I arrange a viewing, could you let me know a little more about your situation? Happy to call at a time that suits you.",
  },
  {
    id: 3,
    name: "Marcus Chen",
    property: "3-bed house, Battersea",
    budget: "£3,500/mo",
    moveDate: "ASAP",
    phone: "+44 7654 998877",
    score: 88,
    status: "viewing-booked",
    source: "Email",
    timeAgo: "31m ago",
    aiSummary: "Strong lead. Marcus is a professional couple looking for a 3-bed in SW11. References confirmed, budget solid. Viewing already booked for Friday 9 May at 11am. Very responsive — replied within 4 minutes of the auto-response.",
    draftResponse: "Hi Marcus, your viewing is confirmed for Friday 9 May at 11am at 14 Battersea Park Road, SW11. Please bring photo ID. We look forward to meeting you and your partner.",
  },
  {
    id: 4,
    name: "Tom Bradley",
    property: "1-bed flat, Stockwell",
    budget: "Unclear",
    moveDate: "August 2026",
    phone: "+44 7321 445566",
    score: 42,
    status: "low-priority",
    source: "OnTheMarket",
    timeAgo: "1h ago",
    aiSummary: "Low priority. Tom has a move date 4 months out and hasn't confirmed a budget. Message was very short — no clear requirements stated. Auto-response sent with general info. Monitor for follow-up.",
    draftResponse: "Hi Tom, thanks for reaching out. We have a 1-bed flat available on Stockwell Road — I'd love to find out more about what you're looking for. Could you let me know your budget and preferred move date so I can match you to the right property?",
  },
  {
    id: 5,
    name: "Priya Sharma",
    property: "2-bed flat, Wandsworth",
    budget: "£2,400/mo",
    moveDate: "1 Jun 2026",
    phone: "+44 7456 112233",
    score: 91,
    status: "auto-responded",
    source: "Rightmove",
    timeAgo: "1h ago",
    aiSummary: "Strong lead. Priya and her partner are both employed professionals. Budget confirmed, references available from previous landlord. Fixed move date. Asked specifically about parking and broadband speed — detail suggests serious intent.",
    draftResponse: "Hi Priya, great to hear from you! The 2-bed on Alma Road, SW18 does have an allocated parking space included in the rent, and the property has fibre broadband (avg 150Mbps). I have viewings available Wednesday 14 May at 6pm or Saturday 17 May at 11am. Which suits you?",
  },
  {
    id: 6,
    name: "Daniel Osei",
    property: "Studio, Stockwell",
    budget: "£1,200/mo",
    moveDate: "Mid-May 2026",
    phone: "+44 7890 334455",
    score: 65,
    status: "needs-review",
    source: "Zoopla",
    timeAgo: "2h ago",
    aiSummary: "Medium lead. Daniel is a student looking for a studio in SW8/SW9. Budget is very tight at £1,200/mo which is below current market for the area. Worth reviewing whether any suitable stock exists before responding with availability.",
    draftResponse: "Hi Daniel, thanks for your enquiry. Studios in SW8 are currently ranging from £1,250–£1,400/mo. I have one studio on Studley Road that may work within your budget — would you like me to send over the details?",
  },
];

const STATUS_CONFIG: Record<Status, { label: string; bg: string; text: string; dot: string }> = {
  "auto-responded": { label: "Auto-responded", bg: "#DBEAFE", text: "#1D4ED8", dot: "#3B82F6" },
  "needs-review":   { label: "Needs review",   bg: "#FEF3C7", text: "#92400E", dot: "#F59E0B" },
  "viewing-booked": { label: "Viewing booked",  bg: "#DCFCE7", text: "#166534", dot: "#22C55E" },
  "low-priority":   { label: "Low priority",    bg: "#F3F4F6", text: "#6B7280", dot: "#9CA3AF" },
};

function scoreStyle(score: number) {
  if (score >= 80) return { bg: "#DBEAFE", color: "#1D4ED8" };
  if (score >= 50) return { bg: "#FEF3C7", color: "#92400E" };
  return { bg: "#F3F4F6", color: "#6B7280" };
}

function scoreLabel(score: number) {
  if (score >= 80) return "Strong lead";
  if (score >= 50) return "Review needed";
  return "Low priority";
}

const FILTERS = ["All", "Needs review", "Auto-sent", "Booked"] as const;

const NAV_ITEMS = [
  { label: "Enquiries", badge: 3, icon: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  )},
  { label: "Pipeline", badge: null, icon: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
    </svg>
  )},
  { label: "Responses", badge: null, icon: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
    </svg>
  )},
  { label: "Analytics", badge: null, icon: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  )},
];

const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function DashboardPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [agencyName, setAgencyName] = useState("My Agency");
  const [enquiries, setEnquiries] = useState<Enquiry[]>(ENQUIRIES);
  const [selectedId, setSelectedId] = useState<number>(ENQUIRIES[0].id);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [activeNav, setActiveNav] = useState("Enquiries");

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) {
        router.push("/login");
        return;
      }

      const userId = session.user.id;

      // Fetch agency name
      const { data: agency } = await supabase
        .from("agencies")
        .select("name")
        .eq("id", userId)
        .single();
      if (agency?.name) setAgencyName(agency.name);

      // Fetch enquiries, fall back to dummy data if none
      const { data: rows } = await supabase
        .from("enquiries")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (rows && rows.length > 0) {
        const mapped: Enquiry[] = rows.map((r, i) => ({
          id: i + 1,
          name: r.lead_name ?? r.name ?? "Unknown",
          property: r.property ?? r.property_description ?? "",
          budget: r.budget ?? "",
          moveDate: r.move_date ?? r.moveDate ?? "",
          phone: r.phone ?? "",
          score: r.score ?? 50,
          status: (r.status as Status) ?? "needs-review",
          source: r.source ?? "Email",
          timeAgo: r.created_at
            ? new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
            : "",
          aiSummary: r.ai_summary ?? r.aiSummary ?? "",
          draftResponse: r.draft_response ?? r.draftResponse ?? "",
        }));
        setEnquiries(mapped);
        setSelectedId(mapped[0].id);
      }

      setChecking(false);
    });
  }, [router]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (checking) return null;

  const selected = enquiries.find((e) => e.id === selectedId) ?? enquiries[0];
  const ss = scoreStyle(selected.score);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8F9FA]" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside className="flex flex-col flex-shrink-0" style={{ width: 200, backgroundColor: "#1C1C1E" }}>

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 px-4 py-[18px]">
          <div className="flex items-center justify-center bg-sky-500 flex-shrink-0" style={{ width: 26, height: 26, borderRadius: 7 }}>
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
              <path d="M10.5 2L4 10h5.5L8 16L15 8H9.5L10.5 2Z" fill="white" />
            </svg>
          </div>
          <span style={{ fontSize: "14px", letterSpacing: "-0.02em" }}>
            <span className="font-semibold text-white">Pronto</span>
            <span className="font-normal ml-[3px]" style={{ color: "#6B7280" }}>Labs</span>
          </span>
        </a>

        {/* Nav */}
        <nav className="flex-1 px-2 pt-1">
          <p className="px-2 mb-1 font-semibold uppercase text-[#4B4B4E]" style={{ fontSize: "9px", letterSpacing: "0.08em", padding: "8px 8px 4px" }}>
            Workspace
          </p>

          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className="w-full flex items-center justify-between mb-[1px] transition-colors text-left"
                style={{
                  padding: "7px 8px",
                  borderRadius: 6,
                  backgroundColor: active ? "#2C2C2E" : "transparent",
                  color: active ? "white" : "#9CA3AF",
                  fontSize: "13px",
                }}
                onMouseEnter={(e) => { if (!active) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#232325"; }}
                onMouseLeave={(e) => { if (!active) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}
              >
                <span className="flex items-center gap-2">
                  {item.icon}
                  {item.label}
                </span>
                {item.badge && (
                  <span className="text-white font-medium bg-sky-500 rounded-full" style={{ fontSize: "10px", padding: "1px 6px" }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <p className="font-semibold uppercase text-[#4B4B4E] mt-4" style={{ fontSize: "9px", letterSpacing: "0.08em", padding: "8px 8px 4px" }}>
            Settings
          </p>
          <button
            className="w-full flex items-center gap-2 transition-colors text-left"
            style={{ padding: "7px 8px", borderRadius: 6, color: "#9CA3AF", fontSize: "13px" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#232325"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </button>
        </nav>

        {/* Agency pill + sign out */}
        <div className="px-2 pb-3 space-y-1.5">
          <div className="flex items-center gap-2.5 px-3 py-2.5" style={{ backgroundColor: "#2C2C2E", borderRadius: 8 }}>
            <div className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-semibold" style={{ fontSize: "9px" }}>AC</span>
            </div>
            <span className="truncate" style={{ fontSize: "11px", color: "#D1D5DB" }}>{agencyName}</span>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 transition-colors text-left"
            style={{ padding: "7px 8px", borderRadius: 6, color: "#6B7280", fontSize: "12px" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#9CA3AF"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#6B7280"; }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex flex-col flex-1 min-w-0">

        {/* Topbar */}
        <div className="bg-white border-b border-[#E5E7EB] flex items-center justify-between flex-shrink-0" style={{ padding: "12px 16px" }}>
          <div className="flex items-center gap-2">
            <span className="font-medium text-[#1C1C1E]" style={{ fontSize: "14px" }}>Enquiries</span>
            <span style={{ fontSize: "13px", color: "#6B7280" }}>— Today, {today}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="font-medium transition-colors"
                style={{
                  fontSize: "11px",
                  padding: "4px 12px",
                  borderRadius: "99px",
                  backgroundColor: activeFilter === f ? "#0EA5E9" : "#F3F4F6",
                  color: activeFilter === f ? "white" : "#6B7280",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            className="flex items-center gap-1.5 text-white bg-sky-500 hover:bg-sky-600 transition-colors font-medium"
            style={{ fontSize: "11px", padding: "5px 10px", borderRadius: 6, fontWeight: 500 }}
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Connect inbox
          </button>
        </div>

        {/* Stats bar */}
        <div className="bg-white border-b border-[#E5E7EB] flex flex-shrink-0">
          {[
            { label: "TOTAL TODAY",     value: "34",    delta: "+12 vs yesterday" },
            { label: "AUTO-RESPONDED",  value: "91%",   delta: "2 need review" },
            { label: "AVG RESPONSE",    value: "1m 42s", delta: "vs 4hr manual" },
            { label: "VIEWINGS BOOKED", value: "8",     delta: "3 pending" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="flex-1 px-4"
              style={{ borderLeft: i > 0 ? "0.5px solid #E5E7EB" : "none", padding: "10px 16px" }}
            >
              <p className="font-medium uppercase text-[#9CA3AF] mb-1" style={{ fontSize: "10px", letterSpacing: "0.06em" }}>{stat.label}</p>
              <p className="font-medium text-[#0D0D0D]" style={{ fontSize: "22px", letterSpacing: "-0.02em" }}>{stat.value}</p>
              <p className="text-sky-500" style={{ fontSize: "11px" }}>{stat.delta}</p>
            </div>
          ))}
        </div>

        {/* Content row */}
        <div className="flex flex-1 min-h-0">

          {/* Enquiry list */}
          <div className="flex-1 overflow-y-auto" style={{ padding: "10px 16px", backgroundColor: "#F8F9FA" }}>

            {/* Column headers */}
            <div className="flex items-center mb-1.5" style={{ padding: "0 12px 6px", gap: 12 }}>
              {["Score", "Lead", "Status", "Source", "Time", ""].map((h) => (
                <span key={h} className="font-medium uppercase text-[#9CA3AF]" style={{ fontSize: "10px", letterSpacing: "0.06em",
                  flex: h === "Lead" ? 1 : h === "Score" ? "0 0 48px" : h === "Status" ? "0 0 130px" : h === "Source" ? "0 0 110px" : h === "Time" ? "0 0 80px" : "0 0 8px"
                }}>{h}</span>
              ))}
            </div>

            <div className="space-y-[4px]">
              {enquiries.map((enq) => {
                const sc = scoreStyle(enq.score);
                const st2 = STATUS_CONFIG[enq.status];
                const isSelected = enq.id === selectedId;
                return (
                  <button
                    key={enq.id}
                    onClick={() => setSelectedId(enq.id)}
                    className="w-full text-left bg-white flex items-center transition-all cursor-pointer"
                    style={{
                      padding: "10px 12px",
                      gap: 12,
                      borderRadius: 8,
                      border: `0.5px solid ${isSelected ? "#0EA5E9" : "#E5E7EB"}`,
                      backgroundColor: isSelected ? "#F0F9FF" : "white",
                    }}
                    onMouseEnter={(e) => { if (!isSelected) (e.currentTarget as HTMLButtonElement).style.borderColor = "#0EA5E9"; }}
                    onMouseLeave={(e) => { if (!isSelected) (e.currentTarget as HTMLButtonElement).style.borderColor = "#E5E7EB"; }}
                  >
                    {/* Score */}
                    <div className="flex-shrink-0 flex items-center justify-center rounded-full" style={{ width: 36, height: 36, minWidth: 36, backgroundColor: sc.bg }}>
                      <span className="font-semibold" style={{ fontSize: "11px", color: sc.color }}>{enq.score}</span>
                    </div>

                    {/* Lead */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#0D0D0D] truncate" style={{ fontSize: "13px" }}>{enq.name}</p>
                      <p className="text-[#6B7280] truncate" style={{ fontSize: "11px" }}>{enq.property} · {enq.budget}</p>
                    </div>

                    {/* Status */}
                    <div className="flex-shrink-0" style={{ width: 130 }}>
                      <span className="inline-flex items-center font-medium" style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "99px", backgroundColor: st2.bg, color: st2.text, fontWeight: 500 }}>
                        {st2.label}
                      </span>
                    </div>

                    {/* Source */}
                    <div className="flex-shrink-0" style={{ width: 110 }}>
                      <span className="text-[#6B7280]" style={{ fontSize: "11px" }}>{enq.source}</span>
                    </div>

                    {/* Time */}
                    <div className="flex-shrink-0 text-right" style={{ width: 80 }}>
                      <span className="text-[#9CA3AF]" style={{ fontSize: "11px" }}>{enq.timeAgo}</span>
                    </div>

                    {/* Dot */}
                    <div className="flex-shrink-0 rounded-full" style={{ width: 8, height: 8, backgroundColor: st2.dot }} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Detail panel ── */}
          <aside className="flex flex-col flex-shrink-0 bg-white" style={{ width: 420, borderLeft: "0.5px solid #E5E7EB" }}>

            {/* Header */}
            <div className="flex-shrink-0" style={{ padding: "14px 16px", borderBottom: "0.5px solid #E5E7EB" }}>
              <p className="font-semibold text-[#0D0D0D]" style={{ fontSize: "17px" }}>{selected.name}</p>
              <p className="text-[#6B7280] mt-0.5" style={{ fontSize: "12px" }}>{selected.source} · {selected.timeAgo}</p>
              <span
                className="inline-flex items-center font-medium mt-1.5"
                style={{ fontSize: "13px", padding: "3px 10px", borderRadius: "99px", backgroundColor: ss.bg, color: ss.color, fontWeight: 500 }}
              >
                {selected.score} · {scoreLabel(selected.score)}
              </span>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto" style={{ padding: "16px 16px 16px 16px" }}>

              <p className="uppercase font-medium text-[#9CA3AF] mb-2" style={{ fontSize: "10px", letterSpacing: "0.08em" }}>Lead details</p>

              <div className="space-y-1.5 mb-4">
                {[
                  { k: "Property", v: selected.property },
                  { k: "Budget",   v: selected.budget },
                  { k: "Move date",v: selected.moveDate },
                  { k: "Source",   v: selected.source },
                  { k: "Phone",    v: selected.phone },
                ].map((row) => (
                  <div key={row.k} className="flex justify-between gap-2">
                    <span className="text-[#6B7280]" style={{ fontSize: "13px" }}>{row.k}</span>
                    <span className="text-[#0D0D0D] font-medium text-right" style={{ fontSize: "13px" }}>{row.v}</span>
                  </div>
                ))}
              </div>

              {/* AI Summary */}
              <p className="uppercase font-medium text-sky-500 mb-2 mt-4" style={{ fontSize: "10px", letterSpacing: "0.08em" }}>AI Summary</p>
              <div className="rounded-md" style={{ backgroundColor: "#F0F9FF", border: "0.5px solid #BFDBFE", padding: "12px 14px" }}>
                <p className="text-[#1E40AF]" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                  {selected.aiSummary}
                </p>
              </div>

              {/* Draft response */}
              <p className="uppercase font-medium text-[#9CA3AF] mb-2 mt-4" style={{ fontSize: "10px", letterSpacing: "0.08em" }}>Draft response</p>
              <div className="rounded-md" style={{ backgroundColor: "#F8F9FA", border: "0.5px solid #E5E7EB", padding: "12px 14px" }}>
                <p className="text-[#374151]" style={{ fontSize: "13px", lineHeight: 1.7 }}>
                  {selected.draftResponse}
                </p>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex-shrink-0 flex flex-col gap-2" style={{ padding: "12px 16px", borderTop: "0.5px solid #E5E7EB" }}>
              <button
                className="w-full text-white font-medium bg-sky-500 hover:bg-sky-600 transition-colors"
                style={{ borderRadius: 6, height: 46, fontSize: "14px", fontWeight: 500 }}
              >
                Send response
              </button>
              <button
                className="w-full font-medium hover:bg-gray-50 transition-colors text-[#6B7280]"
                style={{ borderRadius: 6, height: 38, fontSize: "12px", border: "0.5px solid #E5E7EB", backgroundColor: "transparent" }}
              >
                Edit before sending
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
