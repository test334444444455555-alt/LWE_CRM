import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const BrandMark = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 44 44" fill="none">
    <path
      d="M7.5 9V34H36.5"
      stroke="#0F172A"
      strokeWidth="4.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 12L19.2 25.5L24.2 14.5L29.2 25.5L33.5 12"
      stroke="#2563EB"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="37" cy="11" r="2.7" fill="#10B981" />
  </svg>
);

const ChannelIcon = ({ channel, className = "w-4 h-4" }) => {
  if (channel === "WhatsApp") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#25D366">
        <path d="M12 2a10 10 0 00-8.66 15l-1 4.1 4.22-1.11A10 10 0 1012 2zm5.2 14.1c-.22.62-1.25 1.12-1.72 1.19-.47.07-1.07.1-1.73-.12-.4-.13-.92-.3-1.58-.58-2.78-1.2-4.59-4-4.73-4.19-.14-.19-1.13-1.5-1.13-2.87 0-1.36.72-2.03.97-2.31.25-.28.55-.35.73-.35h.53c.17 0 .4-.06.63.48.23.55.79 1.92.86 2.06.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.57.17.28.76 1.25 1.63 2.03 1.12.99 2.06 1.31 2.35 1.45.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.64.77 1.92.91.29.14.48.21.55.33.07.12.07.69-.15 1.31z" />
      </svg>
    );
  }
  if (channel === "Instagram") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient
            id="ig-dash-icon"
            x1="2"
            y1="22"
            x2="22"
            y2="2"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F58529" />
            <stop offset="0.5" stopColor="#DD2A7B" />
            <stop offset="1" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="url(#ig-dash-icon)"
          strokeWidth="2.1"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="url(#ig-dash-icon)"
          strokeWidth="2.1"
        />
        <circle cx="17.5" cy="6.5" r="1.2" fill="url(#ig-dash-icon)" />
      </svg>
    );
  }
  if (channel === "Meta") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
        <path d="M22 12a10 10 0 10-11.56 9.88v-7H8v-2.88h2.44V9.85c0-2.42 1.44-3.75 3.64-3.75 1.05 0 2.16.19 2.16.19v2.37h-1.22c-1.2 0-1.57.74-1.57 1.5v1.84H16.3L15.88 15h-2.33v7A10 10 0 0022 12z" />
      </svg>
    );
  }
  if (channel === "Gmail") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M4 6L12 12L20 6"
          stroke="#EA4335"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 6V18C4 18.55 4.45 19 5 19H7V10.5L12 14.25L17 10.5V19H19C19.55 19 20 18.55 20 18V6"
          stroke="#4285F4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7C3AED"
      strokeWidth="2.1"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013.12 4.18 2 2 0 015.11 2h3a2 2 0 012 1.72c.1.96.35 1.9.7 2.78a2 2 0 01-.45 2.11L9.09 9.88a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.88.35 1.82.6 2.78.7A2 2 0 0122 16.92z"
      />
    </svg>
  );
};

// Monthly Lead Breakdown across all 5 channels (2026)
const monthlyAnalytics = [
  {
    key: "Jun 2026",
    short: "Jun",
    WhatsApp: 1050,
    Instagram: 660,
    Meta: 550,
    Gmail: 310,
    Phone: 190,
    total: 2760,
    revenue: "₹46.1L",
    growth: "+6.4%",
    sla: "1m 42s",
    conv: "28.4%",
  },
  {
    key: "Jul 2026",
    short: "Jul",
    WhatsApp: 1120,
    Instagram: 710,
    Meta: 590,
    Gmail: 340,
    Phone: 200,
    total: 2960,
    revenue: "₹49.8L",
    growth: "+7.2%",
    sla: "1m 35s",
    conv: "29.1%",
  },
  {
    key: "Aug 2026",
    short: "Aug",
    WhatsApp: 1240,
    Instagram: 790,
    Meta: 640,
    Gmail: 360,
    Phone: 210,
    total: 3240,
    revenue: "₹55.4L",
    growth: "+9.5%",
    sla: "1m 30s",
    conv: "30.0%",
  },
  {
    key: "Sep 2026",
    short: "Sep",
    WhatsApp: 1380,
    Instagram: 890,
    Meta: 720,
    Gmail: 390,
    Phone: 240,
    total: 3620,
    revenue: "₹63.0L",
    growth: "+11.8%",
    sla: "1m 24s",
    conv: "30.8%",
  },
  {
    key: "Oct 2026",
    short: "Oct",
    WhatsApp: 1560,
    Instagram: 1020,
    Meta: 840,
    Gmail: 450,
    Phone: 260,
    total: 4130,
    revenue: "₹71.5L",
    growth: "+14.1%",
    sla: "1m 21s",
    conv: "31.2%",
  },
  {
    key: "Nov 2026",
    short: "Nov",
    WhatsApp: 1842,
    Instagram: 1210,
    Meta: 980,
    Gmail: 540,
    Phone: 320,
    total: 4892,
    revenue: "₹84.2L",
    growth: "+18.4%",
    sla: "1m 18s",
    conv: "32.6%",
  },
];

const initialMessages = [
  // Nov 2026
  {
    id: 1,
    name: "Aarav Sharma",
    avatar: "AS",
    channel: "WhatsApp",
    month: "Nov 2026",
    date: "25 Nov",
    time: "Just now",
    message: "Need enterprise quote for 45 agents with WhatsApp API.",
    deal: "₹12.4L",
    stage: "Qualified",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    grad: "from-emerald-500 to-teal-600",
  },
  {
    id: 2,
    name: "Neha Kapoor",
    avatar: "NK",
    channel: "Instagram",
    month: "Nov 2026",
    date: "25 Nov",
    time: "2m ago",
    message: "Replied to Story: Can your CRM auto-assign IG DMs?",
    deal: "₹4.8L",
    stage: "New Lead",
    color: "bg-pink-50 text-pink-700 border-pink-200",
    grad: "from-amber-500 via-pink-500 to-purple-600",
  },
  {
    id: 3,
    name: "Rohan Verma",
    avatar: "RV",
    channel: "Meta",
    month: "Nov 2026",
    date: "24 Nov",
    time: "5m ago",
    message: "Submitted Meta Lead Ad Form — Growth Plan Demo (30 seats).",
    deal: "₹8.2L",
    stage: "Proposal Sent",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    grad: "from-blue-600 to-indigo-600",
  },
  {
    id: 4,
    name: "Elena Vance",
    avatar: "EV",
    channel: "Gmail",
    month: "Nov 2026",
    date: "22 Nov",
    time: "11m ago",
    message: "Re: Annual Contract — Signed & ready for onboarding.",
    deal: "₹19.5L",
    stage: "Won",
    color: "bg-rose-50 text-rose-700 border-rose-200",
    grad: "from-rose-500 to-orange-500",
  },
  {
    id: 5,
    name: "Priya Iyer",
    avatar: "PI",
    channel: "Phone",
    month: "Nov 2026",
    date: "20 Nov",
    time: "18m ago",
    message: "Inbound call (04:18) — Requested callback for pricing review.",
    deal: "₹6.1L",
    stage: "Negotiation",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    grad: "from-violet-600 to-purple-600",
  },
  // Oct 2026
  {
    id: 6,
    name: "Vikram Malhotra",
    avatar: "VM",
    channel: "Meta",
    month: "Oct 2026",
    date: "28 Oct",
    time: "28 Oct",
    message: "Meta Carousel Ad Lead: Looking for multi-branch CRM setup.",
    deal: "₹11.0L",
    stage: "Won",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    grad: "from-sky-500 to-blue-600",
  },
  {
    id: 7,
    name: "Amit Khanna",
    avatar: "AK",
    channel: "Gmail",
    month: "Oct 2026",
    date: "19 Oct",
    time: "19 Oct",
    message: "Revised commercial terms for 120 agents across India.",
    deal: "₹32.0L",
    stage: "Proposal Sent",
    color: "bg-rose-50 text-rose-700 border-rose-200",
    grad: "from-rose-500 to-red-600",
  },
  {
    id: 8,
    name: "Shreya Nair",
    avatar: "SN",
    channel: "Instagram",
    month: "Oct 2026",
    date: "14 Oct",
    time: "14 Oct",
    message: "Commented 'PRICE' on Reel — Auto-DM sent & qualified.",
    deal: "₹3.9L",
    stage: "Qualified",
    color: "bg-pink-50 text-pink-700 border-pink-200",
    grad: "from-pink-500 to-purple-600",
  },
  // Sep 2026
  {
    id: 9,
    name: "Meera Kapoor",
    avatar: "MK",
    channel: "WhatsApp",
    month: "Sep 2026",
    date: "24 Sep",
    time: "24 Sep",
    message: "WhatsApp Business API order notification flow activated.",
    deal: "₹6.8L",
    stage: "Won",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    grad: "from-teal-500 to-emerald-600",
  },
  {
    id: 10,
    name: "Sneha Khanna",
    avatar: "SK",
    channel: "Meta",
    month: "Sep 2026",
    date: "12 Sep",
    time: "12 Sep",
    message: "Meta Webinar Lead Form — Requested recorded demo.",
    deal: "₹4.2L",
    stage: "Qualified",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    grad: "from-indigo-500 to-blue-600",
  },
  // Aug 2026
  {
    id: 11,
    name: "Rahul Mehta",
    avatar: "RM",
    channel: "Gmail",
    month: "Aug 2026",
    date: "18 Aug",
    time: "18 Aug",
    message: "ISO 27001 compliance documents verified & approved.",
    deal: "₹14.2L",
    stage: "Won",
    color: "bg-rose-50 text-rose-700 border-rose-200",
    grad: "from-orange-500 to-rose-600",
  },
  {
    id: 12,
    name: "Jatin Desai",
    avatar: "JD",
    channel: "Phone",
    month: "Aug 2026",
    date: "09 Aug",
    time: "09 Aug",
    message: "Cloud Dialer call recorded (05:12) — 40 seat expansion.",
    deal: "₹9.6L",
    stage: "Won",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    grad: "from-violet-600 to-indigo-600",
  },
];

const DashboardPage = () => {
  const [activeNav, setActiveNav] = useState("Overview");
  const [selectedChannel, setSelectedChannel] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState("Nov 2026");
  const [chartMode, setChartMode] = useState("monthly");
  const [hoveredMonth, setHoveredMonth] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [expandedChatId, setExpandedChatId] = useState(null);
  const [quickReply, setQuickReply] = useState("");
  const [liveHighlight, setLiveHighlight] = useState(0);
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    const timer = setInterval(
      () => setLiveHighlight((prev) => (prev + 1) % 5),
      3000,
    );
    return () => clearInterval(timer);
  }, []);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2600);
  };

  const activeStats =
    selectedMonth === "All Months"
      ? monthlyAnalytics.reduce(
          (acc, m) => ({
            key: "All Months (Jun–Nov 2026)",
            WhatsApp: acc.WhatsApp + m.WhatsApp,
            Instagram: acc.Instagram + m.Instagram,
            Meta: acc.Meta + m.Meta,
            Gmail: acc.Gmail + m.Gmail,
            Phone: acc.Phone + m.Phone,
            total: acc.total + m.total,
            revenue: "₹370.0L",
            growth: "+14.2% avg",
            sla: "1m 25s",
            conv: "30.4%",
          }),
          { WhatsApp: 0, Instagram: 0, Meta: 0, Gmail: 0, Phone: 0, total: 0 },
        )
      : monthlyAnalytics.find((m) => m.key === selectedMonth) ||
        monthlyAnalytics[monthlyAnalytics.length - 1];

  const filteredMessages = messages.filter((item) => {
    const matchesMonth =
      selectedMonth === "All Months" || item.month === selectedMonth;
    const matchesChannel =
      selectedChannel === "All" || item.channel === selectedChannel;
    const matchesSearch =
      `${item.name} ${item.message} ${item.channel} ${item.month} ${item.stage}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    return matchesMonth && matchesChannel && matchesSearch;
  });

  const monthOrder = ["Nov 2026", "Oct 2026", "Sep 2026", "Aug 2026"];
  const groupedChats = monthOrder
    .map((m) => ({
      month: m,
      items: filteredMessages.filter((chat) => chat.month === m),
    }))
    .filter((group) => group.items.length > 0);

  const handleSendQuickReply = (chatId, name, channel) => {
    if (!quickReply.trim()) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.id === chatId
          ? { ...m, message: `You: ${quickReply.trim()}`, time: "Just now" }
          : m,
      ),
    );
    setQuickReply("");
    setExpandedChatId(null);
    triggerToast(`Reply sent via ${channel} to ${name}!`);
  };

  const maxMonthlyTotal = 5200;

  const channelMeta = [
    {
      key: "WhatsApp",
      label: "WhatsApp",
      count: activeStats.WhatsApp,
      color: "bg-emerald-500",
      text: "text-emerald-600",
    },
    {
      key: "Instagram",
      label: "Instagram",
      count: activeStats.Instagram,
      color: "bg-pink-500",
      text: "text-pink-600",
    },
    {
      key: "Meta",
      label: "Meta Ads",
      count: activeStats.Meta,
      color: "bg-blue-600",
      text: "text-blue-600",
    },
    {
      key: "Gmail",
      label: "Gmail",
      count: activeStats.Gmail,
      color: "bg-rose-500",
      text: "text-rose-600",
    },
    {
      key: "Phone",
      label: "Phone",
      count: activeStats.Phone,
      color: "bg-violet-600",
      text: "text-violet-600",
    },
  ];

  const chartCurvePath =
    "M 15 128 C 95 112, 160 95, 225 82 C 295 68, 360 48, 430 34 C 495 22, 530 16, 555 12";

  return (
    <div
      className="min-h-screen bg-white text-slate-900 flex relative"
      style={{ overflowX: "clip" }}
    >
      <style>{`
        @keyframes drawLine { from { stroke-dashoffset: 900; } to { stroke-dashoffset: 0; } }
        @keyframes barBounce1 { 0%, 100% { height: 10px; } 50% { height: 24px; } }
        @keyframes barBounce2 { 0%, 100% { height: 22px; } 50% { height: 10px; } }
        @keyframes barBounce3 { 0%, 100% { height: 14px; } 50% { height: 28px; } }
        @keyframes shimmerSweep { 0% { transform: translateX(-120%) skewX(-20deg); } 100% { transform: translateX(220%) skewX(-20deg); } }
        @keyframes fillWidth { from { width: 0; } }
        @keyframes growUp { from { transform: scaleY(0); } to { transform: scaleY(1); } }
        @keyframes slideToast { 0% { opacity: 0; transform: translateY(12px) scale(.96); } 100% { opacity: 1; transform: none; } }
        .animate-draw { stroke-dasharray: 900; animation: drawLine 1.5s ease-out forwards; }
        .eq-1 { animation: barBounce1 1.1s ease-in-out infinite; }
        .eq-2 { animation: barBounce2 .9s ease-in-out .2s infinite; }
        .eq-3 { animation: barBounce3 1.2s ease-in-out .4s infinite; }
        .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
        .animate-bar-fill { animation: fillWidth 0.9s ease-out; }
        .animate-grow-up { transform-origin: bottom; animation: growUp 0.7s ease-out; }
        .animate-toast { animation: slideToast .25s ease-out; }
      `}</style>

      {/* Subtle Pure White Dot-Matrix Background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-45 z-0"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 animate-toast bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          {toastMsg}
        </div>
      )}

      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        setSelectedChannel={setSelectedChannel}
      />

      <main className="flex-1 min-w-0 relative z-10 lg:ml-64">
        {/* FIXED / STICKY TOP HEADER */}
        <header className="sticky top-0 z-30 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-4 sm:px-6 lg:px-7 py-3.5 border-b border-slate-200/90 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Omnichannel Command Center
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Stream
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold">
                  Viewing: {selectedMonth}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Track month-wise leads & chats across WhatsApp, Instagram, Meta
                Ads, Gmail & Phone
              </p>
            </div>
            <Link
              to="/login"
              className="lg:hidden p-2 rounded-xl border border-slate-200"
            >
              <BrandMark className="w-6 h-6" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All Months">All Months (2026)</option>
              {monthlyAnalytics
                .slice()
                .reverse()
                .map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.key}
                  </option>
                ))}
            </select>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads or chats..."
              className="w-full sm:w-48 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            />

            <button
              type="button"
              onClick={() =>
                triggerToast(
                  `Synced ${selectedMonth} leads across all 5 channels!`,
                )
              }
              className="relative overflow-hidden px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 text-white text-xs font-bold shadow-md active:scale-95 transition"
            >
              <span className="absolute inset-0 w-1/3 bg-white/25 animate-shimmer" />
              <span className="relative">Sync Channels</span>
            </button>
          </div>
        </header>

        {/* SCROLLABLE CONTENT BELOW FIXED HEADER */}
        <div className="p-4 sm:p-6 lg:p-7 max-w-[1440px] mx-auto w-full space-y-5">
          {/* DYNAMIC MONTH-WISE KPI CARDS */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              [
                "Total Leads (" +
                  (selectedMonth === "All Months"
                    ? "6M"
                    : selectedMonth.split(" ")[0]) +
                  ")",
                activeStats.total.toLocaleString(),
                `${activeStats.growth} vs last month`,
                "emerald",
              ],
              [
                "Meta Ads + Instagram",
                (activeStats.Meta + activeStats.Instagram).toLocaleString(),
                `Meta: ${activeStats.Meta} · IG: ${activeStats.Instagram}`,
                "blue",
              ],
              [
                "WhatsApp + Gmail + Phone",
                (
                  activeStats.WhatsApp +
                  activeStats.Gmail +
                  activeStats.Phone
                ).toLocaleString(),
                `WA: ${activeStats.WhatsApp} · GM: ${activeStats.Gmail}`,
                "violet",
              ],
              [
                "Pipeline Revenue",
                activeStats.revenue,
                `Avg SLA ${activeStats.sla} · ${activeStats.conv} conv.`,
                "amber",
              ],
            ].map(([label, value, sub, tone]) => (
              <article
                key={label}
                className="bg-white/95 rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-md transition"
              >
                <p className="text-xs font-semibold text-slate-500">{label}</p>
                <div className="flex items-end justify-between mt-3">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">
                      {value}
                    </h3>
                    <p className="text-[11px] font-semibold text-slate-500 mt-1">
                      {sub}
                    </p>
                  </div>
                  <div className="flex items-end gap-1 h-9">
                    {[10, 18, 14, 24, 20, 28, 16, 30].map((h, i) => (
                      <span
                        key={i}
                        className={`w-1.5 rounded-full ${
                          tone === "emerald"
                            ? "bg-emerald-400"
                            : tone === "blue"
                              ? "bg-blue-500"
                              : tone === "violet"
                                ? "bg-violet-500"
                                : "bg-amber-400"
                        } ${i % 3 === 0 ? "eq-1" : i % 3 === 1 ? "eq-2" : "eq-3"}`}
                        style={{ height: h }}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* MONTH-WISE CHANNEL BREAKDOWN CHART + SELECTED MONTH ATTRIBUTION */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            {/* LEFT 2 COLS: Interactive Month-Wise Bar / Curve Chart */}
            <article className="xl:col-span-2 bg-white/95 rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Month-Wise Lead Breakdown (2026)
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Click any month bar to view that month's Meta Ads, Gmail,
                    Instagram, WhatsApp & Phone leads
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex gap-1 p-1 bg-slate-100 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setChartMode("monthly")}
                      className={`px-3 py-1 text-[10px] font-bold rounded-md transition ${
                        chartMode === "monthly"
                          ? "bg-white text-blue-600 shadow-sm"
                          : "text-slate-500"
                      }`}
                    >
                      Monthly Bars
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMode("curve")}
                      className={`px-3 py-1 text-[10px] font-bold rounded-md transition ${
                        chartMode === "curve"
                          ? "bg-white text-blue-600 shadow-sm"
                          : "text-slate-500"
                      }`}
                    >
                      Growth Curve
                    </button>
                  </div>
                </div>
              </div>

              {chartMode === "monthly" ? (
                <div className="space-y-4">
                  {/* Interactive Stacked Monthly Columns */}
                  <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-52 pt-6 px-2 border-b border-slate-100 relative">
                    {monthlyAnalytics.map((m) => {
                      const isSelected = selectedMonth === m.key;
                      const showThis =
                        selectedChannel === "All"
                          ? m.total
                          : m[selectedChannel];
                      const scaleMax =
                        selectedChannel === "All" ? maxMonthlyTotal : 2100;
                      const barHeightPct = Math.max(
                        18,
                        Math.round((showThis / scaleMax) * 100),
                      );

                      return (
                        <div
                          key={m.key}
                          onMouseEnter={() => setHoveredMonth(m.key)}
                          onMouseLeave={() => setHoveredMonth(null)}
                          onClick={() => setSelectedMonth(m.key)}
                          className="relative flex flex-col items-center h-full justify-end cursor-pointer group"
                        >
                          {hoveredMonth === m.key && (
                            <div className="absolute -top-20 z-30 w-44 bg-slate-900 text-white p-2.5 rounded-xl shadow-xl text-[10px] space-y-1 pointer-events-none">
                              <div className="flex justify-between font-extrabold border-b border-white/15 pb-1">
                                <span>{m.key}</span>
                                <span className="text-emerald-400">
                                  {m.total.toLocaleString()} leads
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-slate-300">
                                <span>
                                  WA: <b className="text-white">{m.WhatsApp}</b>
                                </span>
                                <span>
                                  IG:{" "}
                                  <b className="text-white">{m.Instagram}</b>
                                </span>
                                <span>
                                  Meta: <b className="text-white">{m.Meta}</b>
                                </span>
                                <span>
                                  Gmail: <b className="text-white">{m.Gmail}</b>
                                </span>
                                <span>
                                  Phone: <b className="text-white">{m.Phone}</b>
                                </span>
                              </div>
                            </div>
                          )}

                          <span
                            className={`text-[10px] font-extrabold mb-1.5 ${isSelected ? "text-blue-600" : "text-slate-500"}`}
                          >
                            {showThis.toLocaleString()}
                          </span>

                          <div
                            style={{ height: `${barHeightPct}%` }}
                            className={`animate-grow-up w-full max-w-[44px] rounded-t-xl overflow-hidden flex flex-col-reverse transition-all ${
                              isSelected
                                ? "ring-2 ring-blue-600 ring-offset-2 shadow-lg"
                                : "opacity-85 group-hover:opacity-100"
                            }`}
                          >
                            {selectedChannel === "All" ? (
                              <>
                                <div
                                  style={{
                                    height: `${(m.WhatsApp / m.total) * 100}%`,
                                  }}
                                  className="bg-emerald-500 w-full"
                                  title={`WhatsApp: ${m.WhatsApp}`}
                                />
                                <div
                                  style={{
                                    height: `${(m.Instagram / m.total) * 100}%`,
                                  }}
                                  className="bg-pink-500 w-full"
                                  title={`Instagram: ${m.Instagram}`}
                                />
                                <div
                                  style={{
                                    height: `${(m.Meta / m.total) * 100}%`,
                                  }}
                                  className="bg-blue-600 w-full"
                                  title={`Meta Ads: ${m.Meta}`}
                                />
                                <div
                                  style={{
                                    height: `${(m.Gmail / m.total) * 100}%`,
                                  }}
                                  className="bg-rose-500 w-full"
                                  title={`Gmail: ${m.Gmail}`}
                                />
                                <div
                                  style={{
                                    height: `${(m.Phone / m.total) * 100}%`,
                                  }}
                                  className="bg-violet-600 w-full"
                                  title={`Phone: ${m.Phone}`}
                                />
                              </>
                            ) : (
                              <div
                                className={`w-full h-full ${
                                  selectedChannel === "WhatsApp"
                                    ? "bg-emerald-500"
                                    : selectedChannel === "Instagram"
                                      ? "bg-pink-500"
                                      : selectedChannel === "Meta"
                                        ? "bg-blue-600"
                                        : selectedChannel === "Gmail"
                                          ? "bg-rose-500"
                                          : "bg-violet-600"
                                }`}
                              />
                            )}
                          </div>

                          <span
                            className={`mt-2 text-xs font-bold ${
                              isSelected ? "text-blue-600" : "text-slate-500"
                            }`}
                          >
                            {m.short}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Color Legend */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex flex-wrap items-center gap-3">
                      {channelMeta.map((ch) => (
                        <button
                          key={ch.key}
                          type="button"
                          onClick={() =>
                            setSelectedChannel(
                              selectedChannel === ch.key ? "All" : ch.key,
                            )
                          }
                          className={`inline-flex items-center gap-1.5 font-semibold transition ${
                            selectedChannel === ch.key
                              ? "text-slate-900 underline"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${ch.color}`}
                          />
                          <span>{ch.label}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMonth("All Months");
                        setSelectedChannel("All");
                      }}
                      className="text-[11px] font-bold text-blue-600 hover:underline"
                    >
                      Show All Months
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <svg
                    viewBox="0 0 570 155"
                    className="w-full h-48 overflow-visible"
                  >
                    <defs>
                      <linearGradient id="leadFill" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0"
                          stopColor="#2563EB"
                          stopOpacity=".24"
                        />
                        <stop
                          offset="1"
                          stopColor="#2563EB"
                          stopOpacity=".02"
                        />
                      </linearGradient>
                    </defs>
                    <g stroke="#e2e8f0" strokeWidth="1">
                      <path d="M10 35H560M10 70H560M10 105H560M10 140H560" />
                    </g>
                    <path
                      d={`${chartCurvePath} L555 150 L15 150 Z`}
                      fill="url(#leadFill)"
                    />
                    <path
                      d={chartCurvePath}
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="animate-draw"
                    />
                    <circle
                      r="4"
                      fill="#2563EB"
                      stroke="#fff"
                      strokeWidth="1.5"
                    >
                      <animateMotion
                        dur="4s"
                        repeatCount="indefinite"
                        path={chartCurvePath}
                      />
                    </circle>
                  </svg>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-400 px-3">
                    {monthlyAnalytics.map((m) => (
                      <span key={m.key}>{m.short}</span>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* RIGHT 1 COL: SELECTED MONTH CHANNEL ATTRIBUTION */}
            <article className="bg-white/95 rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Channel Attribution
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                    {selectedMonth}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mb-4">
                  {activeStats.total.toLocaleString()} Total Leads · Click
                  channel to filter chats
                </p>

                <div className="space-y-3">
                  {channelMeta.map((ch) => {
                    const pct = Math.round(
                      (ch.count / activeStats.total) * 100,
                    );
                    const isActive = selectedChannel === ch.key;
                    return (
                      <button
                        key={ch.key}
                        type="button"
                        onClick={() =>
                          setSelectedChannel(isActive ? "All" : ch.key)
                        }
                        className={`w-full text-left p-2 rounded-xl border transition ${
                          isActive
                            ? "bg-slate-50 border-blue-300 shadow-xs"
                            : "border-transparent hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="flex items-center gap-2 font-bold text-slate-700">
                            <ChannelIcon channel={ch.key} className="w-4 h-4" />
                            {ch.label}
                          </span>
                          <span className="font-extrabold text-slate-900">
                            {ch.count.toLocaleString()}{" "}
                            <span className={`text-[10px] ml-1 ${ch.text}`}>
                              {pct}%
                            </span>
                          </span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full animate-bar-fill ${ch.color}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Top Channel ({selectedMonth}):</span>
                <strong className="text-emerald-600">
                  WhatsApp ({activeStats.WhatsApp.toLocaleString()})
                </strong>
              </div>
            </article>
          </section>

          {/* MONTH-WISE CHATS & CONVERSATIONS EXPLORER */}
          <section className="bg-white/95 rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Month-Wise Omnichannel Chats
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                    {filteredMessages.length} chats shown
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Filter by Month & Channel (Meta Ads, Gmail, Instagram,
                  WhatsApp, Phone) — click any chat to reply
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Auto-Sync Active
              </span>
            </div>

            {/* Month Filter Bar + Channel Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "All Months",
                  "Nov 2026",
                  "Oct 2026",
                  "Sep 2026",
                  "Aug 2026",
                ].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSelectedMonth(m)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold transition ${
                      selectedMonth === m
                        ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {["All", "WhatsApp", "Instagram", "Meta", "Gmail", "Phone"].map(
                  (ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setSelectedChannel(ch)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition ${
                        selectedChannel === ch
                          ? "bg-blue-50 border-blue-300 text-blue-700"
                          : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      {ch !== "All" && (
                        <ChannelIcon channel={ch} className="w-3.5 h-3.5" />
                      )}
                      <span>{ch === "Meta" ? "Meta Ads" : ch}</span>
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Grouped Month-Wise Chat List */}
            {groupedChats.length > 0 ? (
              <div className="space-y-5">
                {groupedChats.map((group) => {
                  const mStat = monthlyAnalytics.find(
                    (m) => m.key === group.month,
                  );
                  return (
                    <div key={group.month} className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/70">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-900">
                            {group.month}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600">
                            {group.items.length} conversations
                          </span>
                        </div>
                        {mStat && (
                          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-600">
                            <span className="text-blue-600">
                              Meta: {mStat.Meta}
                            </span>
                            <span>·</span>
                            <span className="text-pink-600">
                              Insta: {mStat.Instagram}
                            </span>
                            <span>·</span>
                            <span className="text-rose-600">
                              Gmail: {mStat.Gmail}
                            </span>
                            <span>·</span>
                            <span className="text-emerald-600">
                              WA: {mStat.WhatsApp}
                            </span>
                            <span>·</span>
                            <span className="text-violet-600">
                              Phone: {mStat.Phone}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="divide-y divide-slate-100 border border-slate-200/70 rounded-2xl overflow-hidden bg-white">
                        {group.items.map((item, idx) => {
                          const isExpanded = expandedChatId === item.id;
                          return (
                            <div key={item.id}>
                              <div
                                onClick={() =>
                                  setExpandedChatId(isExpanded ? null : item.id)
                                }
                                className={`grid grid-cols-[40px_150px_minmax(0,1fr)_90px_95px_75px] items-center gap-3 py-3 px-3.5 cursor-pointer transition ${
                                  selectedChannel === "All" &&
                                  idx === liveHighlight &&
                                  group.month === "Nov 2026"
                                    ? "bg-blue-50/50"
                                    : isExpanded
                                      ? "bg-slate-50"
                                      : "hover:bg-slate-50/80"
                                }`}
                              >
                                <div className="relative">
                                  <div
                                    className={`w-9 h-9 rounded-full bg-gradient-to-tr ${item.grad} text-white text-[10px] font-bold flex items-center justify-center shadow-xs`}
                                  >
                                    {item.avatar}
                                  </div>
                                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                                    <ChannelIcon
                                      channel={item.channel}
                                      className="w-2.5 h-2.5"
                                    />
                                  </span>
                                </div>

                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-slate-900 truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-[10px] font-semibold text-slate-400">
                                    {item.channel === "Meta"
                                      ? "Meta Ads"
                                      : item.channel}{" "}
                                    · {item.date}
                                  </p>
                                </div>

                                <p className="text-xs text-slate-600 truncate">
                                  {item.message}
                                </p>

                                <span className="text-xs font-extrabold text-slate-900 text-right hidden sm:block">
                                  {item.deal}
                                </span>

                                <span
                                  className={`justify-self-start px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${item.color}`}
                                >
                                  {item.stage}
                                </span>

                                <span className="text-[10px] font-semibold text-slate-400 text-right">
                                  {item.time}
                                </span>
                              </div>

                              {isExpanded && (
                                <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center gap-2">
                                  <input
                                    type="text"
                                    value={quickReply}
                                    onChange={(e) =>
                                      setQuickReply(e.target.value)
                                    }
                                    onKeyDown={(e) =>
                                      e.key === "Enter" &&
                                      handleSendQuickReply(
                                        item.id,
                                        item.name,
                                        item.channel,
                                      )
                                    }
                                    placeholder={`Quick reply to ${item.name} on ${item.channel}...`}
                                    className="flex-1 min-w-[200px] px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleSendQuickReply(
                                        item.id,
                                        item.name,
                                        item.channel,
                                      )
                                    }
                                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
                                  >
                                    Send via {item.channel} ↗
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-10 text-center text-xs text-slate-400">
                No chats found for {selectedMonth} on {selectedChannel}.
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
