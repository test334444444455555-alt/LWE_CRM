import React, { useState, useRef, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const initialLeads = [
  {
    id: 1,
    initials: "AS",
    name: "Aarav Sharma",
    company: "Apex FinTech",
    phone: "+91 98765 43210",
    detail: "Enterprise plan · 45 seats",
    value: "₹12.4L",
    status: "Qualified",
    leadScore: 92,
    time: "Now",
    unread: 3,
    online: true,
    avatarGrad: "from-emerald-500 to-teal-600",
    automationEnabled: true,
    messages: [
      {
        id: 1,
        sender: "in",
        text: "Hello! We need an enterprise quote for 45 sales seats.",
        time: "10:24 AM",
      },
      {
        id: 2,
        sender: "out",
        text: "Thanks Aarav! I have shared your requirement with our enterprise team.",
        time: "10:26 AM",
        status: "Read",
      },
      {
        id: 3,
        sender: "in",
        text: "Enterprise plan · 45 seats. Can you send the proposal on WhatsApp?",
        time: "10:29 AM",
      },
    ],
    notes: [
      {
        id: 1,
        text: "Decision maker is CTO; wants Meta + Gmail sync enabled.",
        time: "10:28 AM",
        author: "Admin User",
      },
    ],
    activities: [
      { text: "Inbound WhatsApp message", time: "10:29 AM", active: true },
      { text: "Template sent & read ✓✓", time: "10:26 AM", active: false },
      { text: "Lead auto-assigned to Sales", time: "10:24 AM", active: false },
    ],
  },
  {
    id: 2,
    initials: "MK",
    name: "Meera Kapoor",
    company: "Bloom Retail",
    phone: "+91 98212 11880",
    detail: "WhatsApp API integration",
    value: "₹6.8L",
    status: "Proposal",
    leadScore: 84,
    time: "8m",
    unread: 1,
    online: true,
    avatarGrad: "from-teal-500 to-cyan-600",
    automationEnabled: true,
    messages: [
      {
        id: 1,
        sender: "in",
        text: "Hi, we want official WhatsApp Business API for order alerts.",
        time: "10:15 AM",
      },
      {
        id: 2,
        sender: "out",
        text: "Sure Meera! LWE CRM includes official Meta Cloud API with zero markup.",
        time: "10:18 AM",
        status: "Delivered",
      },
    ],
    notes: [
      {
        id: 1,
        text: "Currently using manual WhatsApp Web, migrating 15 agents.",
        time: "10:19 AM",
        author: "Admin User",
      },
    ],
    activities: [
      { text: "Proposal PDF requested", time: "10:18 AM", active: true },
      { text: "WhatsApp opt-in verified", time: "10:15 AM", active: false },
    ],
  },
  {
    id: 3,
    initials: "DV",
    name: "Dev Vora",
    company: "Vora Logistics",
    phone: "+91 99870 22441",
    detail: "Pricing and onboarding",
    value: "₹3.2L",
    status: "New",
    leadScore: 71,
    time: "14m",
    unread: 0,
    online: false,
    avatarGrad: "from-blue-600 to-indigo-600",
    automationEnabled: false,
    messages: [
      {
        id: 1,
        sender: "in",
        text: "Saw your Meta Ad. Please share pricing and onboarding time.",
        time: "09:50 AM",
      },
    ],
    notes: [],
    activities: [
      {
        text: "Captured from Click-to-WhatsApp Ad",
        time: "09:50 AM",
        active: true,
      },
    ],
  },
];

const approvedTemplates = [
  {
    title: "Pricing Proposal",
    body: "Hi! Here is our customized LWE CRM Enterprise quote for 45 seats. Let me know a good time for a 10-min walkthrough!",
  },
  {
    title: "Demo Reminder",
    body: "Reminder: Your live LWE CRM Omnichannel Demo is scheduled today at 4:00 PM IST. Join link sent on email!",
  },
  {
    title: "Onboarding Checklist",
    body: "Welcome to LWE CRM! Please share your Meta Business Manager ID so we can activate your WhatsApp Cloud API.",
  },
];

const bulkBroadcastTemplates = [
  {
    id: "offer",
    name: "🚀 Enterprise Offer",
    category: "Marketing",
    text: "Hi {{name}}, upgrade {{company}} to LWE CRM Omnichannel Suite (WhatsApp + Meta + Gmail) and get 20% OFF on annual plans today!",
  },
  {
    id: "demo",
    name: "📅 Live Demo Invite",
    category: "Utility",
    text: "Hello {{name}}! Book a quick 15-min LWE CRM demo for {{company}} to automate your WhatsApp & Instagram leads. Reply YES to schedule.",
  },
  {
    id: "festive",
    name: "🎁 Zero-Setup Bundle",
    category: "Promotion",
    text: "Hi {{name}}, special offer for {{company}}: Get Official Meta WhatsApp Cloud API + Cloud Phone Dialer with zero onboarding fee!",
  },
  {
    id: "custom",
    name: "✏️ Custom Template",
    category: "Custom",
    text: "Hi {{name}}, greetings from LWE CRM! Reaching out to {{company}} regarding your sales automation requirements.",
  },
];

const sampleExcelContacts = [
  {
    id: 101,
    name: "Aarav Sharma",
    phone: "+91 98765 43210",
    company: "Apex FinTech",
  },
  {
    id: 102,
    name: "Meera Kapoor",
    phone: "+91 98212 11880",
    company: "Bloom Retail",
  },
  {
    id: 103,
    name: "Rohan Verma",
    phone: "+91 98112 77890",
    company: "Verma FinServe",
  },
  {
    id: 104,
    name: "Priya Iyer",
    phone: "+91 98201 44320",
    company: "Iyer MedTech",
  },
  {
    id: 105,
    name: "Kabir Singh",
    phone: "+91 99104 33521",
    company: "Studio K",
  },
];

const WhatsAppLogoIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="#25D366">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.46 15.7C17.23 16.35 16.12 16.95 15.58 17.03C15.08 17.1 14.44 17.13 13.73 16.91C13.3 16.77 12.75 16.59 12.05 16.29C9.1 15.02 7.18 12.04 7.03 11.85C6.88 11.65 5.83 10.26 5.83 8.81C5.83 7.36 6.59 6.65 6.86 6.36C7.13 6.06 7.45 5.99 7.65 5.99H8.22C8.4 5.99 8.65 5.92 8.89 6.5C9.14 7.09 9.73 8.54 9.8 8.69C9.88 8.84 9.93 9.02 9.83 9.21C9.73 9.41 9.68 9.53 9.53 9.7C9.38 9.88 9.22 10.1 9.09 10.23C8.94 10.38 8.79 10.54 8.96 10.84C9.13 11.13 9.73 12.11 10.61 12.89C11.74 13.9 12.7 14.21 12.99 14.36C13.29 14.51 13.46 14.48 13.63 14.28C13.81 14.08 14.38 13.41 14.58 13.11C14.78 12.81 14.98 12.86 15.25 12.96C15.52 13.06 16.98 13.78 17.28 13.93C17.58 14.08 17.78 14.15 17.85 14.28C17.93 14.41 17.93 15.05 17.46 15.7Z" />
  </svg>
);

const MetaIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
    <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" />
  </svg>
);

const WhatsAppPage = () => {
  const [leads, setLeads] = useState(initialLeads);
  const [selectedId, setSelectedId] = useState(1);
  const [filterTab, setFilterTab] = useState("All");
  const [chatTab, setChatTab] = useState("Conversation");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [showTemplates, setShowTemplates] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");

  // Deal Value Calculator
  const [editingDeal, setEditingDeal] = useState(false);
  const [seats, setSeats] = useState(45);
  const [planRate, setPlanRate] = useState(2500);
  const [customValue, setCustomValue] = useState("");

  // 4-Step Meta Cloud API Connection Wizard
  const [setupOpen, setSetupOpen] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [authLoading, setAuthLoading] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [connectedNumber, setConnectedNumber] = useState(
    "LWE Sales · +91 98765 43210",
  );
  const [waConfig, setWaConfig] = useState({
    mode: "cloud",
    displayName: "LWE Sales",
    phone: "+91 98765 43210",
    phoneId: "102847362918475",
    wabaId: "LWE_WABA_99201",
    accessToken: "EAAGm0PX4ZCpsBAJ9kLWE_CLOUD_API_TOKEN_2026",
    verifyToken: "lwe-webhook-verify-2026",
    autoCreateLead: true,
    autoWelcomeBot: true,
    assignTo: "Round Robin (Sales Team)",
  });

  // BULK WHATSAPP BROADCAST STATES
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkContacts, setBulkContacts] = useState(sampleExcelContacts);
  const [manualName, setManualName] = useState("");
  const [manualPhone, setManualPhone] = useState("");
  const [selectedBulkTpl, setSelectedBulkTpl] = useState("offer");
  const [bulkMessage, setBulkMessage] = useState(
    bulkBroadcastTemplates[0].text,
  );
  const [bulkStatus, setBulkStatus] = useState("idle"); // 'idle' | 'sending' | 'done'
  const [bulkSentCount, setBulkSentCount] = useState(0);
  const bulkTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (bulkTimerRef.current) clearInterval(bulkTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  // Filter leads cleanly
  const visibleLeads = leads.filter((item) => {
    const matchesTab =
      filterTab === "All" ||
      (filterTab === "Unread" && item.unread > 0) ||
      item.status === filterTab;
    const matchesSearch =
      `${item.name} ${item.company} ${item.phone} ${item.detail}`
        .toLowerCase()
        .includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const activeLead =
    visibleLeads.find((l) => l.id === selectedId) || visibleLeads[0] || null;
  const calculatedLakhs = ((seats * planRate * 12) / 100000).toFixed(1);

  const handleSelectLead = (id) => {
    setSelectedId(id);
    setEditingDeal(false);
    setCustomValue("");
    setShowTemplates(false);
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, unread: 0 } : l)),
    );
  };

  const sendMessage = () => {
    if (!message.trim() || !activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              detail: message.trim(),
              time: "Just now",
              leadScore: Math.min(100, l.leadScore + 3),
              messages: [
                ...l.messages,
                {
                  id: Date.now(),
                  sender: "out",
                  text: message.trim(),
                  time: now,
                  status: "Delivered",
                },
              ],
              activities: [
                {
                  text: "WhatsApp reply delivered ✓✓",
                  time: now,
                  active: true,
                },
                ...l.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : l,
      ),
    );
    setMessage("");
    setShowTemplates(false);
    showToast(`Message sent to ${activeLead.name}`);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim() || !activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              notes: [
                {
                  id: Date.now(),
                  text: noteInput.trim(),
                  time: now,
                  author: "Admin User",
                },
                ...l.notes,
              ],
              activities: [
                { text: "Internal note added", time: now, active: true },
                ...l.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : l,
      ),
    );
    setNoteInput("");
    showToast("Note saved to lead profile");
  };

  const handleStatusChange = (newStatus) => {
    if (!activeLead) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              status: newStatus,
              activities: [
                {
                  text: `Status updated to ${newStatus}`,
                  time: now,
                  active: true,
                },
                ...l.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : l,
      ),
    );
    showToast(`Deal stage moved to ${newStatus}`);
  };

  const handleToggleAutomation = () => {
    if (!activeLead) return;
    const nextState = !activeLead.automationEnabled;
    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id ? { ...l, automationEnabled: nextState } : l,
      ),
    );
    showToast(
      nextState
        ? "WhatsApp follow-up bot enabled!"
        : "WhatsApp follow-up bot paused",
    );
  };

  const handleSaveDealValue = (rawVal) => {
    if (!activeLead || !rawVal) return;
    const cleaned = String(rawVal).trim();
    const formatted = cleaned.startsWith("₹")
      ? cleaned
      : cleaned.toUpperCase().endsWith("L")
        ? `₹${cleaned.toUpperCase()}`
        : `₹${cleaned}L`;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setLeads((prev) =>
      prev.map((l) =>
        l.id === activeLead.id
          ? {
              ...l,
              value: formatted,
              activities: [
                {
                  text: `Deal value updated to ${formatted}`,
                  time: now,
                  active: true,
                },
                ...l.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : l,
      ),
    );
    setEditingDeal(false);
    setCustomValue("");
    showToast(`Deal value updated to ${formatted}`);
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      showToast("WhatsApp Cloud API synced with zero delay!");
    }, 900);
  };

  // BULK IMPORT & SEND HANDLERS
  const handleExcelUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileName = file.name.toLowerCase();

    if (fileName.endsWith(".csv")) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const text = String(evt.target?.result || "");
        const lines = text.split(/\r?\n/).filter((line) => line.trim());
        if (!lines.length) return;
        const startIndex = /name|phone|mobile/i.test(lines[0]) ? 1 : 0;
        const parsed = lines
          .slice(startIndex)
          .map((line, idx) => {
            const cols = line
              .split(",")
              .map((c) => c.trim().replace(/^"|"$/g, ""));
            if (!cols[0] && !cols[1]) return null;
            return {
              id: Date.now() + idx,
              name: cols[0] || `Contact ${idx + 1}`,
              phone: cols[1] || "+91 98000 00000",
              company: cols[2] || "Imported Contact",
            };
          })
          .filter(Boolean);

        if (parsed.length > 0) {
          setBulkContacts(parsed);
          setBulkStatus("idle");
          showToast(`Imported ${parsed.length} contacts from ${file.name}!`);
        } else {
          showToast("No valid contacts found in CSV.");
        }
      };
      reader.readAsText(file);
    } else {
      setBulkContacts(sampleExcelContacts);
      setBulkStatus("idle");
      showToast(
        `Loaded Excel sheet "${file.name}" (${sampleExcelContacts.length} contacts ready)!`,
      );
    }
    e.target.value = "";
  };

  const handleDownloadSampleCsv = () => {
    const csvContent =
      "Name,Phone,Company\nAarav Sharma,+91 98765 43210,Apex FinTech\nMeera Kapoor,+91 98212 11880,Bloom Retail\nRohan Verma,+91 98112 77890,Verma FinServe\nPriya Iyer,+91 98201 44320,Iyer MedTech\n";
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "lwe-whatsapp-contacts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Sample Excel (.csv) downloaded!");
  };

  const handleAddManualContact = (e) => {
    e.preventDefault();
    if (!manualName.trim() || !manualPhone.trim()) return;
    setBulkContacts((prev) => [
      {
        id: Date.now(),
        name: manualName.trim(),
        phone: manualPhone.trim(),
        company: "Manual Entry",
      },
      ...prev,
    ]);
    setManualName("");
    setManualPhone("");
    setBulkStatus("idle");
  };

  const handleSelectBulkTemplate = (tpl) => {
    setSelectedBulkTpl(tpl.id);
    setBulkMessage(tpl.text);
  };

  const handleSendBulkBroadcast = () => {
    if (!bulkContacts.length || !bulkMessage.trim()) return;
    setBulkStatus("sending");
    setBulkSentCount(0);
    let current = 0;
    const total = bulkContacts.length;

    if (bulkTimerRef.current) clearInterval(bulkTimerRef.current);
    bulkTimerRef.current = setInterval(() => {
      current += 1;
      setBulkSentCount(current);
      if (current >= total) {
        clearInterval(bulkTimerRef.current);
        setBulkStatus("done");
        showToast(`Bulk WhatsApp sent to ${total} contacts successfully!`);
      }
    }, 320);
  };

  const previewContact = bulkContacts[0] || {
    name: "Aarav Sharma",
    company: "Apex FinTech",
  };
  const renderedPreview = bulkMessage
    .replace(/\{\{name\}\}/gi, previewContact.name)
    .replace(/\{\{company\}\}/gi, previewContact.company);

  const openSetupWizard = () => {
    setSetupStep(1);
    setAuthLoading(false);
    setSetupOpen(true);
  };

  const handleVerifyCredentials = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setSetupStep(3);
    }, 800);
  };

  const handleActivateWebhook = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setConnectedNumber(`${waConfig.displayName} · ${waConfig.phone}`);
      setSetupStep(4);
    }, 900);
  };

  const statusBadgeStyle = (status) => {
    if (status === "Qualified")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "Proposal")
      return "bg-blue-50 text-blue-700 border-blue-200";
    if (status === "Won") return "bg-teal-50 text-teal-700 border-teal-200";
    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  const wizardSteps = [
    { num: 1, title: "Business Number", sub: waConfig.phone },
    { num: 2, title: "Meta Cloud API", sub: "Token & WABA ID" },
    { num: 3, title: "Webhook & Rules", sub: "CRM lead sync" },
    { num: 4, title: "Live Connected", sub: "API verified" },
  ];

  return (
    <div className="crm-shell min-h-screen bg-white text-slate-900">
      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes ringFill99 {
          from { stroke-dashoffset: 138; }
          to { stroke-dashoffset: 5; }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
        .animate-ring-99 { animation: ringFill99 1.4s ease-out forwards; }
        .animate-fade-up { animation: fadeUp 0.25s ease-out; }
      `}</style>

      <Sidebar />

      <main
        className="crm-main whatsapp-main flex-1 min-w-0 bg-white relative"
        style={{ overflowX: "clip" }}
      >
        {/* Subtle White Dot-Matrix Canvas */}
        <div
          className="pointer-events-none fixed inset-0 opacity-40 z-0"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Floating Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-[60] animate-fade-up bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {toast}
          </div>
        )}

        {/* STICKY / FIXED TOP HEADER */}
        <header className="sticky top-0 z-30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-slate-200/90 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shadow-sm shrink-0">
              <WhatsAppLogoIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  Connected Channel
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Meta Cloud API Live
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  WhatsApp Business
                </h1>
                <span className="text-xs font-semibold text-slate-500">
                  {connectedNumber}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* NEW BULK BROADCAST BUTTON */}
            <button
              type="button"
              onClick={() => {
                setBulkStatus("idle");
                setBulkOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-extrabold text-emerald-700 shadow-xs transition active:scale-95"
            >
              <span>📢</span>
              <span>Bulk Broadcast</span>
            </button>

            <button
              type="button"
              onClick={handleSync}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-sm transition"
            >
              <svg
                className={`w-3.5 h-3.5 text-emerald-600 ${syncing ? "animate-spin" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              {syncing ? "Syncing..." : "Sync Now"}
            </button>

            <button
              type="button"
              onClick={openSetupWizard}
              className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white text-xs font-bold shadow-md shadow-emerald-500/25 hover:opacity-95 transition active:scale-95"
            >
              <span className="relative z-10">+ Connect / Setup</span>
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
            </button>
          </div>
        </header>

        {/* SCROLLABLE BODY CONTENT */}
        <div className="relative z-10 p-4 sm:p-6 space-y-5">
          {/* ANIMATED KPI METRICS ROW */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Leads Received
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <strong className="text-2xl font-black text-slate-900">
                    1,842
                  </strong>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    ↗ +18.4%
                  </span>
                </div>
                <small className="text-[11px] text-slate-400 font-medium">
                  Auto-synced via Cloud API
                </small>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                LIVE
              </span>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Avg. Response
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  42 sec
                </strong>
                <small className="text-[11px] font-bold text-emerald-600">
                  ✓ Fast SLA Verified
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-teal-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Delivery Rate
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  99.4%
                </strong>
                <small className="text-[11px] text-slate-400 font-medium">
                  Last 24 hours
                </small>
              </div>
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 52 52">
                  <circle
                    cx="26"
                    cy="26"
                    r="22"
                    stroke="#E2E8F0"
                    strokeWidth="5"
                    fill="none"
                  />
                  <circle
                    cx="26"
                    cy="26"
                    r="22"
                    stroke="#10B981"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="138"
                    className="animate-ring-99"
                  />
                </svg>
                <span className="absolute text-[10px] font-extrabold text-emerald-700">
                  99%
                </span>
              </div>
            </article>

            <article
              onClick={() => {
                setBulkStatus("idle");
                setBulkOpen(true);
              }}
              className="cursor-pointer bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-300 transition flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Bulk Broadcasts
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  08
                </strong>
                <small className="text-[11px] font-bold text-emerald-600">
                  + Import Excel & Send →
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center text-lg">
                📢
              </div>
            </article>
          </section>

          {/* MAIN 3-PANEL WHATSAPP CRM WORKSPACE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* 1. LEFT PANEL: WHATSAPP INBOX LIST (3 cols) */}
            <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              <div className="p-3.5 border-b border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                      WhatsApp Inbox
                    </p>
                    <strong className="text-sm font-extrabold text-slate-900">
                      {visibleLeads.length} conversations
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={openSetupWizard}
                    title="Channel settings"
                    className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center text-xs transition"
                  >
                    ⚙
                  </button>
                </div>

                {/* Search Box */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </span>
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, phone or chat..."
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                  />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-1.5">
                  {["All", "Unread", "Qualified", "Proposal"].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilterTab(tab)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition ${
                        filterTab === tab
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lead Rows */}
              <div className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[540px]">
                {visibleLeads.length > 0 ? (
                  visibleLeads.map((item) => {
                    const isSelected = activeLead && activeLead.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectLead(item.id)}
                        className={`w-full text-left p-3.5 transition-all flex items-start gap-3 ${
                          isSelected
                            ? "bg-emerald-50/60 border-l-4 border-l-emerald-500"
                            : "hover:bg-slate-50 border-l-4 border-l-transparent"
                        }`}
                      >
                        <div className="relative shrink-0">
                          <div
                            className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.avatarGrad} text-white text-xs font-bold flex items-center justify-center shadow-sm`}
                          >
                            {item.initials}
                          </div>
                          {item.online && (
                            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <strong className="text-xs font-extrabold text-slate-900 truncate">
                              {item.name}
                            </strong>
                            <time className="text-[10px] font-semibold text-slate-400 shrink-0">
                              {item.time}
                            </time>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {item.detail}
                          </p>
                          <div className="flex items-center justify-between mt-1.5">
                            <span
                              className={`px-2 py-0.5 text-[9px] font-bold border rounded-full ${statusBadgeStyle(item.status)}`}
                            >
                              {item.status} · {item.value}
                            </span>
                            {item.unread > 0 && (
                              <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold flex items-center justify-center">
                                {item.unread}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No WhatsApp conversations match this filter.
                  </div>
                )}
              </div>
            </aside>

            {/* 2. CENTER PANEL: LIVE CHAT WORKSPACE (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              {activeLead ? (
                <>
                  {/* Chat Header */}
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-3 bg-white">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${activeLead.avatarGrad} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        {activeLead.initials}
                      </div>
                      <div className="min-w-0">
                        <strong className="block text-sm font-extrabold text-slate-900 truncate">
                          {activeLead.name}
                        </strong>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
                          <span>{activeLead.phone}</span>
                          <span>·</span>
                          <span
                            className={
                              activeLead.online
                                ? "text-emerald-600 font-bold"
                                : "text-slate-400"
                            }
                          >
                            {activeLead.online ? "Online" : "Last seen 14m ago"}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Calling ${activeLead.phone} via Cloud Dialer...`,
                          )
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 text-xs font-bold transition"
                      >
                        ☎ Call
                      </button>
                      <button
                        type="button"
                        onClick={() => setChatTab("Notes")}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition"
                      >
                        + Note
                      </button>
                    </div>
                  </div>

                  {/* Conversation / Notes / Activity Tabs */}
                  <div className="px-4 pt-2 border-b border-slate-100 flex items-center gap-4 bg-slate-50/40">
                    {["Conversation", "Notes", "Activity"].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setChatTab(tab)}
                        className={`pb-2.5 text-xs font-bold border-b-2 transition ${
                          chatTab === tab
                            ? "border-emerald-500 text-emerald-700"
                            : "border-transparent text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {tab}
                        {tab === "Notes" && activeLead.notes.length > 0 && (
                          <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[9px]">
                            {activeLead.notes.length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* TAB 1: CONVERSATION */}
                  {chatTab === "Conversation" && (
                    <>
                      <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[400px] bg-slate-50/60">
                        <div className="text-center">
                          <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-500 shadow-xs">
                            Today · End-to-End Encrypted
                          </span>
                        </div>

                        {activeLead.messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`animate-fade-up flex ${
                              msg.sender === "out"
                                ? "justify-end"
                                : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                                msg.sender === "out"
                                  ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-br-sm"
                                  : "bg-white border border-slate-200/90 text-slate-800 rounded-bl-sm"
                              }`}
                            >
                              <p>{msg.text}</p>
                              <div
                                className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                                  msg.sender === "out"
                                    ? "text-emerald-100"
                                    : "text-slate-400"
                                }`}
                              >
                                <time>{msg.time}</time>
                                {msg.sender === "out" && (
                                  <span>✓✓ {msg.status}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Approved Meta Templates Drawer */}
                      {showTemplates && (
                        <div className="animate-fade-up px-4 py-2.5 bg-emerald-50/70 border-t border-emerald-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                              Meta Approved Templates
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowTemplates(false)}
                              className="text-xs font-bold text-slate-500"
                            >
                              ×
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {approvedTemplates.map((tpl) => (
                              <button
                                key={tpl.title}
                                type="button"
                                onClick={() => {
                                  setMessage(tpl.body);
                                  setShowTemplates(false);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 hover:bg-emerald-600 hover:text-white text-[11px] font-bold text-emerald-700 transition shadow-xs"
                              >
                                + {tpl.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Message Composer */}
                      <div className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => showToast("Attachment picker opened")}
                          className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold flex items-center justify-center shrink-0 transition"
                        >
                          ＋
                        </button>
                        <input
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                          placeholder={`Message ${activeLead.name} on WhatsApp...`}
                          className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                        />
                        <button
                          type="button"
                          onClick={() => setShowTemplates(!showTemplates)}
                          className={`px-3 py-2 rounded-xl border text-xs font-bold transition ${
                            showTemplates
                              ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          Template
                        </button>
                        <button
                          type="button"
                          onClick={sendMessage}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold shadow-sm transition active:scale-95"
                        >
                          Send ↗
                        </button>
                      </div>
                    </>
                  )}

                  {/* TAB 2: INTERNAL NOTES */}
                  {chatTab === "Notes" && (
                    <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[470px]">
                      <form onSubmit={handleAddNote} className="space-y-2">
                        <textarea
                          rows={3}
                          value={noteInput}
                          onChange={(e) => setNoteInput(e.target.value)}
                          placeholder={`Add an internal CRM note for ${activeLead.name}...`}
                          className="w-full p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                        />
                        <div className="flex justify-end">
                          <button
                            type="submit"
                            className="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                          >
                            Save Note
                          </button>
                        </div>
                      </form>

                      <div className="space-y-2.5">
                        {activeLead.notes.length > 0 ? (
                          activeLead.notes.map((n) => (
                            <div
                              key={n.id}
                              className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs space-y-1"
                            >
                              <div className="flex justify-between text-[10px] font-bold text-amber-800">
                                <span>{n.author}</span>
                                <span>{n.time}</span>
                              </div>
                              <p className="text-slate-700">{n.text}</p>
                            </div>
                          ))
                        ) : (
                          <p className="text-center text-xs text-slate-400 py-8">
                            No internal notes added yet.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: ACTIVITY */}
                  {chatTab === "Activity" && (
                    <div className="flex-1 p-5 overflow-y-auto max-h-[470px]">
                      <ol className="space-y-3.5">
                        {activeLead.activities.map((act, i) => (
                          <li
                            key={i}
                            className="flex items-center justify-between text-xs p-3 rounded-xl bg-slate-50 border border-slate-200/70"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`w-2.5 h-2.5 rounded-full ${
                                  act.active
                                    ? "bg-emerald-500 animate-ping"
                                    : "bg-blue-500"
                                }`}
                              />
                              <span className="font-semibold text-slate-800">
                                {act.text}
                              </span>
                            </div>
                            <span className="text-[11px] font-semibold text-slate-400">
                              {act.time}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center p-10 text-xs text-slate-400">
                  Select a WhatsApp conversation to start chatting.
                </div>
              )}
            </div>

            {/* 3. RIGHT PANEL: CRM LEAD INTELLIGENCE & BOT AUTOMATION (4 cols) */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 space-y-4">
              {activeLead ? (
                <>
                  <div className="text-center pb-4 border-b border-slate-100">
                    <div
                      className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${activeLead.avatarGrad} text-white text-base font-black flex items-center justify-center shadow-md`}
                    >
                      {activeLead.initials}
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-2.5">
                      {activeLead.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {activeLead.company}
                    </p>
                    <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                      {activeLead.phone}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Calling ${activeLead.name} via Cloud Phone...`,
                          )
                        }
                        className="py-1.5 px-3 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 text-xs font-bold transition"
                      >
                        📞 Call
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Opening Gmail thread for ${activeLead.name}`,
                          )
                        }
                        className="py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
                      >
                        ✉️ Gmail
                      </button>
                    </div>
                  </div>

                  {/* Lead Score */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Lead Score
                      </span>
                      <span className="text-xs font-extrabold text-emerald-600">
                        {activeLead.leadScore}/100 🔥
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                        style={{ width: `${activeLead.leadScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Lead Details + Editable Deal Calculator */}
                  <dl className="space-y-2.5 pt-1 text-xs">
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500 font-medium">
                        Deal Status
                      </dt>
                      <dd>
                        <select
                          value={activeLead.status}
                          onChange={(e) => handleStatusChange(e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          <option>New</option>
                          <option>Qualified</option>
                          <option>Proposal</option>
                          <option>Negotiation</option>
                          <option>Won</option>
                        </select>
                      </dd>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <dt className="text-slate-500 font-medium">
                          Deal Value
                        </dt>
                        <dd className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900">
                            {activeLead.value}
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingDeal(!editingDeal)}
                            className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md hover:bg-emerald-100 transition"
                          >
                            {editingDeal ? "Close" : "Edit / Calc"}
                          </button>
                        </dd>
                      </div>

                      {editingDeal && (
                        <div className="animate-fade-up p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-[11px]">
                          <div className="grid grid-cols-2 gap-2">
                            <label className="block">
                              <span className="text-slate-500 font-semibold">
                                Seats
                              </span>
                              <input
                                type="number"
                                min="1"
                                value={seats}
                                onChange={(e) =>
                                  setSeats(
                                    Math.max(1, Number(e.target.value) || 1),
                                  )
                                }
                                className="mt-0.5 w-full px-2 py-1 bg-white border border-slate-300 rounded-lg font-bold text-slate-800"
                              />
                            </label>
                            <label className="block">
                              <span className="text-slate-500 font-semibold">
                                Plan / mo
                              </span>
                              <select
                                value={planRate}
                                onChange={(e) =>
                                  setPlanRate(Number(e.target.value))
                                }
                                className="mt-0.5 w-full px-1.5 py-1 bg-white border border-slate-300 rounded-lg font-bold text-slate-800"
                              >
                                <option value={1500}>Starter (₹1.5k)</option>
                                <option value={2500}>Pro (₹2.5k)</option>
                                <option value={4000}>Enterprise (₹4k)</option>
                              </select>
                            </label>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-slate-600 font-semibold">
                              Est:{" "}
                              <strong className="text-slate-900">
                                ₹{calculatedLakhs}L
                              </strong>{" "}
                              /yr
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleSaveDealValue(calculatedLakhs)
                              }
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                            >
                              Apply
                            </button>
                          </div>

                          <div className="pt-1.5 border-t border-slate-200 flex items-center gap-1.5">
                            <input
                              type="text"
                              value={customValue}
                              onChange={(e) => setCustomValue(e.target.value)}
                              placeholder="Custom (e.g. 12.0)"
                              className="flex-1 px-2 py-1 bg-white border border-slate-300 rounded-lg text-[11px] font-semibold"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                customValue && handleSaveDealValue(customValue)
                              }
                              className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold"
                            >
                              Set
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <dt className="text-slate-500 font-medium">Owner</dt>
                      <dd className="font-bold text-slate-700">Admin User</dd>
                    </div>
                  </dl>

                  {/* WhatsApp Automation Card */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      WhatsApp Automation
                    </p>
                    <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            activeLead.automationEnabled
                              ? "bg-emerald-500 animate-ping"
                              : "bg-slate-400"
                          }`}
                        />
                        <div className="min-w-0">
                          <strong className="block text-xs font-extrabold text-slate-900 truncate">
                            Product Demo Follow-up
                          </strong>
                          <span className="text-[10px] text-emerald-700 font-semibold">
                            {activeLead.automationEnabled
                              ? "Active · Runs after 10 mins"
                              : "Paused for this lead"}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleToggleAutomation}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition shrink-0 ${
                          activeLead.automationEnabled
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {activeLead.automationEnabled ? "ON" : "OFF"}
                      </button>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="pt-2 border-t border-slate-100 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Recent Activity
                    </p>
                    <ol className="space-y-2">
                      {activeLead.activities.slice(0, 3).map((act, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                act.active
                                  ? "bg-emerald-500 animate-ping"
                                  : "bg-blue-500"
                              }`}
                            />
                            <span className="text-slate-700 font-medium truncate">
                              {act.text}
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-400 shrink-0 ml-2">
                            {act.time}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </>
              ) : (
                <div className="text-center text-xs text-slate-400 py-12">
                  Select a lead to view CRM details.
                </div>
              )}
            </aside>
          </section>
        </div>

        {/* ============================================================ */}
        {/* BULK WHATSAPP BROADCAST + EXCEL/CSV IMPORT MODAL              */}
        {/* ============================================================ */}
        {bulkOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) =>
              e.target === e.currentTarget &&
              bulkStatus !== "sending" &&
              setBulkOpen(false)
            }
          >
            <section
              role="dialog"
              className="animate-fade-up w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              {/* Modal Top Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-lg">
                    📢
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        Bulk WhatsApp Campaign
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold border border-emerald-200">
                        Excel / CSV Ready
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Import Excel Contacts & Send Bulk Template
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={bulkStatus === "sending"}
                  onClick={() => setBulkOpen(false)}
                  className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 text-lg font-bold disabled:opacity-40"
                >
                  ×
                </button>
              </div>

              {/* 2-Column Body */}
              <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
                {/* LEFT 6 COLS: EXCEL / CSV IMPORT & CONTACTS LIST */}
                <div className="md:col-span-6 p-5 border-r border-slate-100 space-y-4 bg-slate-50/40">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      1. Import Contact Sheet
                    </h3>
                    <button
                      type="button"
                      onClick={handleDownloadSampleCsv}
                      className="text-[11px] font-bold text-blue-600 hover:underline"
                    >
                      ⬇ Sample Excel (.csv)
                    </button>
                  </div>

                  {/* File Upload Dropzone */}
                  <label className="block cursor-pointer p-4 rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50 transition text-center space-y-1.5">
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={handleExcelUpload}
                      className="hidden"
                    />
                    <div className="w-10 h-10 mx-auto rounded-xl bg-white border border-emerald-200 text-emerald-600 flex items-center justify-center text-lg shadow-xs">
                      📊
                    </div>
                    <p className="text-xs font-extrabold text-slate-800">
                      Click to Upload Excel / CSV File
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Supports{" "}
                      <span className="font-mono font-bold">
                        .xlsx, .xls, .csv
                      </span>{" "}
                      (Columns: Name, Phone, Company)
                    </p>
                  </label>

                  {/* Quick Manual Add */}
                  <form
                    onSubmit={handleAddManualContact}
                    className="flex gap-2"
                  >
                    <input
                      value={manualName}
                      onChange={(e) => setManualName(e.target.value)}
                      placeholder="Name"
                      className="w-1/3 px-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <input
                      value={manualPhone}
                      onChange={(e) => setManualPhone(e.target.value)}
                      placeholder="+91 98765..."
                      className="flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                    >
                      + Add
                    </button>
                  </form>

                  {/* Contacts Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                    <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-[11px] font-bold text-slate-600">
                      <span>Recipients ({bulkContacts.length})</span>
                      {bulkContacts.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setBulkContacts([]);
                            setBulkStatus("idle");
                          }}
                          className="text-rose-600 hover:underline text-[10px]"
                        >
                          Clear All
                        </button>
                      )}
                    </div>
                    <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto">
                      {bulkContacts.length > 0 ? (
                        bulkContacts.map((c) => (
                          <div
                            key={c.id}
                            className="px-3.5 py-2 flex items-center justify-between text-xs hover:bg-slate-50"
                          >
                            <div className="min-w-0">
                              <strong className="block text-slate-900 truncate">
                                {c.name}
                              </strong>
                              <span className="text-[10px] text-slate-500 font-mono">
                                {c.phone} · {c.company}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold">
                                Ready ✓
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setBulkContacts((prev) =>
                                    prev.filter((x) => x.id !== c.id),
                                  )
                                }
                                className="text-slate-400 hover:text-rose-600 font-bold"
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-6 text-center text-xs text-slate-400 space-y-2">
                          <p>No contacts loaded.</p>
                          <button
                            type="button"
                            onClick={() => setBulkContacts(sampleExcelContacts)}
                            className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold text-[11px]"
                          >
                            Load Sample Contacts
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* RIGHT 6 COLS: TEMPLATE PICKER, LIVE PREVIEW & SEND */}
                <div className="md:col-span-6 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      2. Choose Approved Template & Personalize
                    </h3>

                    {/* Template Selector Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {bulkBroadcastTemplates.map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => handleSelectBulkTemplate(tpl)}
                          className={`p-2.5 rounded-xl border text-left transition ${
                            selectedBulkTpl === tpl.id
                              ? "border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-100"
                              : "border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-slate-900">
                              {tpl.name}
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-emerald-700">
                            {tpl.category}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Editable Template Text */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-slate-700">
                          Message Template
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Variables: {"{{name}}"}, {"{{company}}"}
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={bulkMessage}
                        onChange={(e) => setBulkMessage(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white resize-none"
                      />
                    </div>

                    {/* Live WhatsApp Bubble Preview */}
                    <div className="p-3.5 rounded-2xl bg-slate-100/80 border border-slate-200 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Live Preview ({previewContact.name})
                      </span>
                      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-3 rounded-2xl rounded-br-sm text-xs leading-relaxed shadow-sm">
                        <p>{renderedPreview}</p>
                        <span className="block text-right text-[9px] text-emerald-100 mt-1">
                          Now · ✓✓
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Sending Progress & Action Button */}
                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    {bulkStatus === "sending" && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold text-emerald-700">
                          <span>Sending WhatsApp Broadcast...</span>
                          <span>
                            {bulkSentCount} / {bulkContacts.length}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                            style={{
                              width: `${Math.round((bulkSentCount / bulkContacts.length) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {bulkStatus === "done" && (
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center justify-between">
                        <span>
                          ✓ Broadcast Complete! {bulkContacts.length}/
                          {bulkContacts.length} Delivered
                        </span>
                        <button
                          type="button"
                          onClick={() => setBulkOpen(false)}
                          className="text-emerald-700 underline"
                        >
                          Close
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={
                        bulkContacts.length === 0 || bulkStatus === "sending"
                      }
                      onClick={handleSendBulkBroadcast}
                      className="relative overflow-hidden w-full py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white text-xs font-extrabold shadow-lg shadow-emerald-500/25 disabled:opacity-50 transition active:scale-[0.99]"
                    >
                      <span className="relative z-10">
                        {bulkStatus === "sending"
                          ? `Sending (${bulkSentCount}/${bulkContacts.length})...`
                          : `Send Bulk WhatsApp (${bulkContacts.length} Contacts) ↗`}
                      </span>
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 blur-sm animate-shimmer" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* REALISTIC 4-STEP META WHATSAPP CLOUD API CONNECTION WIZARD */}
        {setupOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) =>
              e.target === e.currentTarget && setSetupOpen(false)
            }
          >
            <section
              role="dialog"
              className="animate-fade-up w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center relative">
                    <WhatsAppLogoIcon className="w-5 h-5" />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                      <MetaIcon className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        WhatsApp × LWE CRM Integration
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[9px] font-bold">
                        Official Meta Cloud API
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Connect WhatsApp Business to CRM
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSetupOpen(false)}
                  className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 text-lg font-bold"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
                {/* Left Stepper */}
                <aside className="md:col-span-4 bg-slate-50/80 p-5 space-y-5 border-r border-slate-100">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Setup Steps
                  </p>
                  <div className="space-y-4">
                    {wizardSteps.map((st) => {
                      const isDone = setupStep > st.num;
                      const isActive = setupStep === st.num;
                      return (
                        <button
                          key={st.num}
                          type="button"
                          disabled={st.num > setupStep}
                          onClick={() =>
                            st.num < setupStep && setSetupStep(st.num)
                          }
                          className={`w-full flex items-start gap-3 text-left ${
                            st.num > setupStep
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                              isDone
                                ? "bg-emerald-500 text-white"
                                : isActive
                                  ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                                  : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {isDone ? "✓" : st.num}
                          </span>
                          <div className="min-w-0">
                            <strong className="block text-xs font-bold text-slate-900">
                              {st.title}
                            </strong>
                            <span
                              className={`text-[11px] block truncate ${
                                isActive
                                  ? "text-emerald-700 font-semibold"
                                  : "text-slate-500"
                              }`}
                            >
                              {st.sub}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-[10px] text-slate-500 space-y-1">
                    <strong className="text-slate-800 block">
                      Zero Ban Risk
                    </strong>
                    <p>
                      Official Meta Cloud API keeps your business number safe
                      with verified templates.
                    </p>
                  </div>
                </aside>

                {/* Right Step Content */}
                <div className="md:col-span-8 p-6 flex flex-col justify-between space-y-5">
                  {setupStep === 1 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 1 of 3
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Choose Connection Mode & Business Number
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setWaConfig({ ...waConfig, mode: "cloud" })
                          }
                          className={`p-3.5 rounded-2xl border text-left transition ${
                            waConfig.mode === "cloud"
                              ? "border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-100"
                              : "border-slate-200"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <MetaIcon className="w-5 h-5" />
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                              Official
                            </span>
                          </div>
                          <strong className="block text-xs font-extrabold text-slate-900 mt-2">
                            Meta Cloud API
                          </strong>
                          <span className="text-[11px] text-slate-500">
                            Bulk templates & 24/7 bots
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setWaConfig({ ...waConfig, mode: "qr" })
                          }
                          className={`p-3.5 rounded-2xl border text-left transition ${
                            waConfig.mode === "qr"
                              ? "border-blue-500 bg-blue-50/40 ring-2 ring-blue-100"
                              : "border-slate-200"
                          }`}
                        >
                          <WhatsAppLogoIcon className="w-5 h-5" />
                          <strong className="block text-xs font-extrabold text-slate-900 mt-2">
                            WhatsApp App Link
                          </strong>
                          <span className="text-[11px] text-slate-500">
                            Coexistence with mobile app
                          </span>
                        </button>
                      </div>

                      <div className="space-y-3 text-xs">
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Business Display Name
                          </span>
                          <input
                            value={waConfig.displayName}
                            onChange={(e) =>
                              setWaConfig({
                                ...waConfig,
                                displayName: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                          />
                        </label>
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            WhatsApp Business Phone
                          </span>
                          <input
                            value={waConfig.phone}
                            onChange={(e) =>
                              setWaConfig({
                                ...waConfig,
                                phone: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {setupStep === 2 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          Step 2 of 3 · Meta Developer Portal
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Enter Meta Cloud API Credentials
                        </h3>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <label className="block">
                            <span className="font-bold text-slate-700">
                              Phone Number ID
                            </span>
                            <input
                              value={waConfig.phoneId}
                              onChange={(e) =>
                                setWaConfig({
                                  ...waConfig,
                                  phoneId: e.target.value,
                                })
                              }
                              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-[11px]"
                            />
                          </label>
                          <label className="block">
                            <span className="font-bold text-slate-700">
                              WABA Account ID
                            </span>
                            <input
                              value={waConfig.wabaId}
                              onChange={(e) =>
                                setWaConfig({
                                  ...waConfig,
                                  wabaId: e.target.value,
                                })
                              }
                              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-[11px]"
                            />
                          </label>
                        </div>

                        <label className="block">
                          <div className="flex justify-between">
                            <span className="font-bold text-slate-700">
                              Permanent Access Token
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowToken(!showToken)}
                              className="text-[11px] font-bold text-blue-600"
                            >
                              {showToken ? "Hide" : "Show"}
                            </button>
                          </div>
                          <input
                            type={showToken ? "text" : "password"}
                            value={waConfig.accessToken}
                            onChange={(e) =>
                              setWaConfig({
                                ...waConfig,
                                accessToken: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl font-mono text-[11px]"
                          />
                        </label>
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-xs space-y-1">
                        <span className="text-[10px] font-bold uppercase text-emerald-700">
                          Meta Graph API Scopes
                        </span>
                        <div className="flex justify-between font-semibold text-slate-700">
                          <span>whatsapp_business_messaging</span>
                          <span className="text-emerald-600">✓</span>
                        </div>
                        <div className="flex justify-between font-semibold text-slate-700">
                          <span>whatsapp_business_management</span>
                          <span className="text-emerald-600">✓</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {setupStep === 3 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 3 of 3 · Meta Token Verified ✓
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Webhook & CRM Lead Sync Rules
                        </h3>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-700">
                            Callback Webhook URL
                          </span>
                          <button
                            type="button"
                            onClick={() => showToast("Webhook URL copied!")}
                            className="text-[10px] font-bold text-blue-600 hover:underline"
                          >
                            Copy URL
                          </button>
                        </div>
                        <input
                          readOnly
                          value="https://api.lwecrm.com/webhooks/whatsapp"
                          className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-mono text-[11px] text-slate-600"
                        />
                        <label className="block pt-1">
                          <span className="font-bold text-slate-700">
                            Verify Token
                          </span>
                          <input
                            value={waConfig.verifyToken}
                            onChange={(e) =>
                              setWaConfig({
                                ...waConfig,
                                verifyToken: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-[11px]"
                          />
                        </label>
                      </div>

                      <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-xs">
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Auto-create CRM Lead on incoming message
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              New WhatsApp numbers create a lead card
                              automatically.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={waConfig.autoCreateLead}
                            onChange={(e) =>
                              setWaConfig({
                                ...waConfig,
                                autoCreateLead: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-emerald-600"
                          />
                        </label>
                        <div className="h-px bg-slate-200" />
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Trigger Welcome Bot Template
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              Sends instant greeting within 3 seconds.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={waConfig.autoWelcomeBot}
                            onChange={(e) =>
                              setWaConfig({
                                ...waConfig,
                                autoWelcomeBot: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-emerald-600"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {setupStep === 4 && (
                    <div className="animate-fade-up text-center py-4 space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 border-2 border-emerald-400 text-emerald-600 flex items-center justify-center text-2xl font-black shadow-md">
                        ✓
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900">
                          WhatsApp Cloud API Connected!
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Your Meta webhook is verified and real-time messages
                          are flowing into LWE CRM.
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            Business Account
                          </span>
                          <strong className="text-slate-900">
                            {waConfig.displayName}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Phone Number</span>
                          <strong className="text-emerald-600">
                            {waConfig.phone}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">WABA ID</span>
                          <strong className="text-slate-900 font-mono">
                            {waConfig.wabaId}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Webhook Status</span>
                          <strong className="text-emerald-600">
                            200 OK · Active
                          </strong>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer Wizard Buttons */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    {setupStep > 1 && setupStep < 4 ? (
                      <button
                        type="button"
                        onClick={() => setSetupStep(setupStep - 1)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        ← Back
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-medium">
                        {setupStep === 4
                          ? "Ready to chat"
                          : "Meta Cloud API v21.0"}
                      </span>
                    )}

                    {setupStep === 1 && (
                      <button
                        type="button"
                        onClick={() => setSetupStep(2)}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md"
                      >
                        Continue to Meta API →
                      </button>
                    )}

                    {setupStep === 2 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleVerifyCredentials}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md disabled:opacity-70"
                      >
                        {authLoading
                          ? "Verifying Meta Token..."
                          : "Verify Credentials →"}
                      </button>
                    )}

                    {setupStep === 3 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleActivateWebhook}
                        className="relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-md disabled:opacity-70"
                      >
                        <span className="relative z-10">
                          {authLoading
                            ? "Pinging Webhook..."
                            : "Activate & Connect →"}
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
                      </button>
                    )}

                    {setupStep === 4 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSetupOpen(false);
                          showToast(
                            `${waConfig.phone} connected & syncing live!`,
                          );
                        }}
                        className="w-full py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
                      >
                        Done & Open WhatsApp Inbox →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default WhatsAppPage;
