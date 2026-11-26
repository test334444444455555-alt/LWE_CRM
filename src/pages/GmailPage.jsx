import React, { useState, useRef, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const initialMails = [
  {
    id: 1,
    initials: "EV",
    name: "Elena Vance",
    email: "elena@northstar.in",
    company: "Northstar Logistics",
    subject: "Re: Annual contract renewal & 45-seat upgrade",
    preview: "The proposal looks good. Please include 45 seats and confirm...",
    body: [
      "Hi LWE Sales Team,",
      "Thank you for sharing the updated proposal. The annual renewal terms look suitable for our operations team, and we would like to move forward after the final commercial review.",
      "Please include an option for 45 active CRM seats with WhatsApp & Meta integration enabled, and confirm the onboarding timeline. We are planning to go live next month.",
      "Best regards,",
    ],
    time: "12:31 PM",
    attachment: "Northstar-Contract-2026.pdf",
    attachmentSize: "1.8 MB",
    attachmentType: "PDF",
    unread: true,
    starred: true,
    folder: "Inbox",
    label: "Hot Deal",
    labelClass: "bg-rose-50 text-rose-700 border-rose-200",
    dealValue: "₹19.5L",
    status: "Qualified",
    leadScore: 94,
    avatarGrad: "from-rose-500 to-orange-500",
    replies: [],
    activities: [
      { text: "Email opened on Desktop", time: "12:31 PM", active: true },
      { text: "Attachment previewed (PDF)", time: "12:33 PM", active: false },
      { text: "CRM Lead score boosted (+15)", time: "12:34 PM", active: false },
    ],
  },
  {
    id: 2,
    initials: "AK",
    name: "Amit Khanna",
    email: "amit@quantumgroup.co",
    company: "Quantum Group",
    subject: "Revised commercial terms for omnichannel suite",
    preview: "Can we discuss volume discounts for 120 agents across India?",
    body: [
      "Hello Team,",
      "We reviewed the LWE CRM omnichannel demo yesterday and loved the unified WhatsApp + Cloud Phone workflow.",
      "Can we schedule a quick call to discuss volume discounts for 120 support agents across 3 regional hubs?",
      "Thanks,",
    ],
    time: "11:18 AM",
    attachment: "Pricing-Sheet-Q4.xlsx",
    attachmentSize: "324 KB",
    attachmentType: "XLSX",
    unread: true,
    starred: false,
    folder: "Inbox",
    label: "Enterprise",
    labelClass: "bg-blue-50 text-blue-700 border-blue-200",
    dealValue: "₹32.0L",
    status: "Proposal Sent",
    leadScore: 88,
    avatarGrad: "from-blue-600 to-indigo-600",
    replies: [],
    activities: [
      { text: "Opened pricing sheet", time: "11:20 AM", active: true },
      { text: "Inbound email synced", time: "11:18 AM", active: false },
    ],
  },
  {
    id: 3,
    initials: "RM",
    name: "Rahul Mehta",
    email: "rahul@edgeworks.com",
    company: "EdgeWorks Tech",
    subject: "Security and ISO 27001 compliance questionnaire",
    preview: "Please share details for ISO 27001 & SOC2 data encryption...",
    body: [
      "Hi Sales & Security Team,",
      "Before our procurement team approves the PO, could you please share your ISO 27001 certificate and complete the attached security checklist?",
      "Looking forward to wrapping this up by Friday.",
      "Warm regards,",
    ],
    time: "Yesterday",
    attachment: "Security-Review-2026.docx",
    attachmentSize: "412 KB",
    attachmentType: "DOCX",
    unread: false,
    starred: true,
    folder: "Inbox",
    label: "Renewal",
    labelClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dealValue: "₹14.2L",
    status: "Negotiation",
    leadScore: 81,
    avatarGrad: "from-emerald-500 to-teal-600",
    replies: [],
    activities: [
      { text: "Security doc attached", time: "Yesterday", active: true },
      { text: "Deal moved to Negotiation", time: "Yesterday", active: false },
    ],
  },
  {
    id: 4,
    initials: "NK",
    name: "Neha Kapoor",
    email: "neha@velvetstudio.in",
    company: "Velvet Studio",
    subject: "Instagram + Gmail automation workflow setup",
    preview: "Hi! We want auto-email followups whenever an IG lead arrives...",
    body: [
      "Hi LWE CRM Support,",
      "We get around 200+ Instagram Story replies daily and want to trigger automated Gmail follow-ups right from LWE CRM.",
      "Could someone walk us through the automation builder tomorrow at 3 PM?",
      "Cheers,",
    ],
    time: "Nov 24",
    attachment: null,
    attachmentSize: null,
    attachmentType: null,
    unread: false,
    starred: false,
    folder: "Inbox",
    label: "Follow-up",
    labelClass: "bg-amber-50 text-amber-700 border-amber-200",
    dealValue: "₹6.8L",
    status: "New Lead",
    leadScore: 74,
    avatarGrad: "from-amber-500 via-pink-500 to-purple-600",
    replies: [],
    activities: [
      { text: "Matched with IG Lead #402", time: "Nov 24", active: true },
    ],
  },
];

const smartReplies = [
  "Hi! I've updated the proposal with 45 seats and attached the revised quote.",
  "Sure! Let's hop on a quick Google Meet tomorrow at 11:30 AM IST.",
  "Sharing our ISO 27001 & SOC2 security compliance pack right away.",
];

const bulkEmailTemplates = [
  {
    id: "enterprise",
    name: "🚀 Enterprise Proposal",
    tag: "Sales",
    subject: "Special LWE CRM Omnichannel Offer for {{company}}",
    body: "Hi {{name}},\n\nHope you are doing well! We noticed {{company}} is scaling customer outreach. With LWE CRM, you can unify WhatsApp, Instagram, Meta Leads, Gmail & Cloud Phone in one place.\n\nReply to book a quick 15-minute live walkthrough.\n\nBest regards,\nLWE CRM Sales Team",
  },
  {
    id: "demo",
    name: "📅 Live Demo Invite",
    tag: "Onboarding",
    subject: "Invitation: LWE CRM Live Demo for {{company}}",
    body: "Hello {{name}},\n\nWe would love to show how {{company}} can automate lead capture and cut response times by 3x using LWE CRM.\n\nLet us know your preferred slot for tomorrow!\n\nWarm regards,\nLWE Sales",
  },
  {
    id: "renewal",
    name: "🎁 Annual Bundle",
    tag: "Promotion",
    subject: "20% Off Annual CRM Suite for {{company}}",
    body: "Hi {{name}},\n\nUpgrade {{company}} to our Annual Omnichannel Suite before month-end and unlock 20% off + free WhatsApp Cloud API onboarding.\n\nCheers,\nLWE CRM Team",
  },
  {
    id: "custom",
    name: "✏️ Custom SMTP Mail",
    tag: "Custom",
    subject: "Connecting with {{name}} from {{company}}",
    body: "Hi {{name}},\n\nWriting to share an update for {{company}} from LWE CRM.\n\nRegards,\nAdmin User",
  },
];

const sampleEmailContacts = [
  {
    id: 201,
    name: "Elena Vance",
    email: "elena@northstar.in",
    company: "Northstar Logistics",
  },
  {
    id: 202,
    name: "Amit Khanna",
    email: "amit@quantumgroup.co",
    company: "Quantum Group",
  },
  {
    id: 203,
    name: "Rahul Mehta",
    email: "rahul@edgeworks.com",
    company: "EdgeWorks Tech",
  },
  {
    id: 204,
    name: "Neha Kapoor",
    email: "neha@velvetstudio.in",
    company: "Velvet Studio",
  },
  {
    id: 205,
    name: "Rohan Verma",
    email: "rohan@vermafinserve.com",
    company: "Verma FinServe",
  },
];

const GoogleGIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24">
    <path
      fill="#EA4335"
      d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.49 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5 12 5z"
    />
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
  </svg>
);

const GmailLogoIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 6L12 12L20 6"
      stroke="#EA4335"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4 6V18C4 18.55 4.45 19 5 19H7V10.5L12 14.25L17 10.5V19H19C19.55 19 20 18.55 20 18V6"
      stroke="#4285F4"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GmailPage = () => {
  const [mails, setMails] = useState(initialMails);
  const [selectedId, setSelectedId] = useState(1);
  const [folder, setFolder] = useState("Inbox");
  const [filterTab, setFilterTab] = useState("All");
  const [labelFilter, setLabelFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [reply, setReply] = useState("");
  const [checkedIds, setCheckedIds] = useState([]);
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeData, setComposeData] = useState({
    to: "",
    subject: "",
    body: "",
  });
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState("");

  const [editingDeal, setEditingDeal] = useState(false);
  const [seats, setSeats] = useState(40);
  const [planRate, setPlanRate] = useState(2500);
  const [customValue, setCustomValue] = useState("");

  const [setup, setSetup] = useState(false);
  const [setupStep, setSetupStep] = useState(1);
  const [authLoading, setAuthLoading] = useState(false);
  const [connectedEmail, setConnectedEmail] = useState("sales@lwecrm.com");
  const [gmailConfig, setGmailConfig] = useState({
    accountType: "workspace",
    email: "sales@lwecrm.com",
    senderName: "LWE Sales Team",
    scopes: { read: true, send: true, modify: true },
    syncFolders: ["INBOX", "Sales Enquiries"],
    autoCreateLead: true,
    ignoreInternal: true,
    syncHistory: "Last 30 days",
    assignTo: "Round Robin (Sales Team)",
  });

  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkContacts, setBulkContacts] = useState(sampleEmailContacts);
  const [manualName, setManualName] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const [selectedBulkTpl, setSelectedBulkTpl] = useState("enterprise");
  const [bulkSubject, setBulkSubject] = useState(bulkEmailTemplates[0].subject);
  const [bulkBody, setBulkBody] = useState(bulkEmailTemplates[0].body);
  const [bulkStatus, setBulkStatus] = useState("idle");
  const [bulkSentCount, setBulkSentCount] = useState(0);
  const [smtpConfig, setSmtpConfig] = useState({
    host: "smtp.gmail.com",
    port: "587",
    encryption: "TLS",
    username: "sales@lwecrm.com",
    password: "lwe-app-password-2026",
    verified: true,
  });
  const [showSmtpPass, setShowSmtpPass] = useState(false);
  const [testingSmtp, setTestingSmtp] = useState(false);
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

  const visibleMails = mails.filter((item) => {
    const matchesFolder =
      folder === "Starred"
        ? item.starred && item.folder !== "Trash"
        : item.folder === folder;
    const matchesTab =
      filterTab === "All" ||
      (filterTab === "Unread" && item.unread) ||
      (filterTab === "Starred" && item.starred);
    const matchesLabel = labelFilter === "All" || item.label === labelFilter;
    const matchesSearch =
      `${item.name} ${item.email} ${item.subject} ${item.preview}`
        .toLowerCase()
        .includes(search.toLowerCase());
    return matchesFolder && matchesTab && matchesLabel && matchesSearch;
  });

  const activeMail =
    visibleMails.find((m) => m.id === selectedId) || visibleMails[0] || null;
  const unreadCount = mails.filter(
    (m) => m.folder === "Inbox" && m.unread,
  ).length;
  const starredCount = mails.filter(
    (m) => m.starred && m.folder !== "Trash",
  ).length;
  const calculatedLakhs = ((seats * planRate * 12) / 100000).toFixed(1);

  const handleSelectMail = (id) => {
    setSelectedId(id);
    setEditingDeal(false);
    setCustomValue("");
    setMails((prev) =>
      prev.map((m) => (m.id === id ? { ...m, unread: false } : m)),
    );
  };

  const toggleStar = (id, e) => {
    if (e) e.stopPropagation();
    setMails((prev) =>
      prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)),
    );
  };

  const toggleCheck = (id, e) => {
    e.stopPropagation();
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const moveEmails = (ids, targetFolder, labelMsg) => {
    if (!ids.length) return;
    setMails((prev) =>
      prev.map((m) =>
        ids.includes(m.id) ? { ...m, folder: targetFolder } : m,
      ),
    );
    setCheckedIds([]);
    showToast(labelMsg);
  };

  const markCheckedAsRead = () => {
    if (!checkedIds.length) return;
    setMails((prev) =>
      prev.map((m) =>
        checkedIds.includes(m.id) ? { ...m, unread: false } : m,
      ),
    );
    setCheckedIds([]);
    showToast("Selected emails marked as read");
  };

  const handleSendReply = () => {
    if (!reply.trim() || !activeMail) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMails((prev) =>
      prev.map((m) =>
        m.id === activeMail.id
          ? {
              ...m,
              leadScore: Math.min(100, m.leadScore + 4),
              replies: [...m.replies, { text: reply, time: now }],
              activities: [
                { text: "Reply sent from LWE CRM", time: now, active: true },
                ...m.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : m,
      ),
    );
    setReply("");
    showToast(`Reply sent to ${activeMail.name}!`);
  };

  const handleStatusChange = (newStatus) => {
    if (!activeMail) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMails((prev) =>
      prev.map((m) =>
        m.id === activeMail.id
          ? {
              ...m,
              status: newStatus,
              activities: [
                { text: `Deal moved to ${newStatus}`, time: now, active: true },
                ...m.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : m,
      ),
    );
    showToast(`Lead status updated to ${newStatus}`);
  };

  const handleSaveDealValue = (rawVal) => {
    if (!activeMail || !rawVal) return;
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

    setMails((prev) =>
      prev.map((m) =>
        m.id === activeMail.id
          ? {
              ...m,
              dealValue: formatted,
              activities: [
                {
                  text: `Deal value set to ${formatted}`,
                  time: now,
                  active: true,
                },
                ...m.activities.map((a) => ({ ...a, active: false })),
              ],
            }
          : m,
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
      showToast(`Inbox synced with ${connectedEmail}!`);
    }, 900);
  };

  const handleComposeSubmit = (e) => {
    e.preventDefault();
    const newMail = {
      id: Date.now(),
      initials: composeData.to.slice(0, 2).toUpperCase() || "NW",
      name: composeData.to,
      email: composeData.to,
      company: "Outbound Lead",
      subject: composeData.subject,
      preview: composeData.body,
      body: [composeData.body],
      time: "Just now",
      attachment: null,
      attachmentSize: null,
      attachmentType: null,
      unread: false,
      starred: false,
      folder: "Sent",
      label: "Follow-up",
      labelClass: "bg-blue-50 text-blue-700 border-blue-200",
      dealValue: "₹5.0L",
      status: "New Lead",
      leadScore: 70,
      avatarGrad: "from-blue-600 to-indigo-600",
      replies: [],
      activities: [
        { text: "Outbound email sent", time: "Just now", active: true },
      ],
    };
    setMails((prev) => [newMail, ...prev]);
    setComposeOpen(false);
    setComposeData({ to: "", subject: "", body: "" });
    setFolder("Sent");
    setSelectedId(newMail.id);
    showToast("Email sent & logged in Sent folder!");
  };

  const handleExcelEmailUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileName = file.name.toLowerCase();

    if (fileName.endsWith(".csv")) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const text = String(evt.target?.result || "");
        const lines = text.split(/\r?\n/).filter((line) => line.trim());
        if (!lines.length) return;
        const startIndex = /name|email|mail/i.test(lines[0]) ? 1 : 0;
        const parsed = lines
          .slice(startIndex)
          .map((line, idx) => {
            const cols = line
              .split(",")
              .map((c) => c.trim().replace(/^"|"$/g, ""));
            if (!cols[0] && !cols[1]) return null;
            return {
              id: Date.now() + idx,
              name: cols[0] || `Recipient ${idx + 1}`,
              email: cols[1] || `contact${idx + 1}@company.com`,
              company: cols[2] || "Imported Lead",
            };
          })
          .filter(Boolean);

        if (parsed.length > 0) {
          setBulkContacts(parsed);
          setBulkStatus("idle");
          showToast(`Imported ${parsed.length} emails from ${file.name}!`);
        } else {
          showToast("No valid emails found in CSV file.");
        }
      };
      reader.readAsText(file);
    } else {
      setBulkContacts(sampleEmailContacts);
      setBulkStatus("idle");
      showToast(
        `Loaded Excel sheet "${file.name}" (${sampleEmailContacts.length} emails ready)!`,
      );
    }
    e.target.value = "";
  };

  const handleDownloadSampleEmailCsv = () => {
    const csvContent =
      "Name,Email,Company\nElena Vance,elena@northstar.in,Northstar Logistics\nAmit Khanna,amit@quantumgroup.co,Quantum Group\nRahul Mehta,rahul@edgeworks.com,EdgeWorks Tech\nNeha Kapoor,neha@velvetstudio.in,Velvet Studio\n";
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "lwe-email-contacts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Sample Excel (.csv) downloaded!");
  };

  const handleAddManualEmail = (e) => {
    e.preventDefault();
    if (!manualName.trim() || !manualEmail.trim()) return;
    setBulkContacts((prev) => [
      {
        id: Date.now(),
        name: manualName.trim(),
        email: manualEmail.trim(),
        company: "Manual Entry",
      },
      ...prev,
    ]);
    setManualName("");
    setManualEmail("");
    setBulkStatus("idle");
  };

  const handleSelectBulkTemplate = (tpl) => {
    setSelectedBulkTpl(tpl.id);
    setBulkSubject(tpl.subject);
    setBulkBody(tpl.body);
  };

  const handleTestSmtp = () => {
    setTestingSmtp(true);
    setTimeout(() => {
      setTestingSmtp(false);
      setSmtpConfig((prev) => ({ ...prev, verified: true }));
      showToast(
        `SMTP Connected (${smtpConfig.host}:${smtpConfig.port} · 250 OK)!`,
      );
    }, 750);
  };

  const handleSendBulkSmtp = () => {
    if (!bulkContacts.length || !bulkSubject.trim() || !bulkBody.trim()) return;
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
        const sentBatchMail = {
          id: Date.now(),
          initials: "SM",
          name: `SMTP Campaign (${total} recipients)`,
          email: smtpConfig.username,
          company: "Bulk SMTP Broadcast",
          subject: bulkSubject.replace(/\{\{company\}\}/gi, "All Leads"),
          preview: `Sent to ${total} contacts via ${smtpConfig.host}:${smtpConfig.port}`,
          body: [
            `Bulk SMTP Campaign dispatched successfully via ${smtpConfig.host}:${smtpConfig.port} (${smtpConfig.encryption}).`,
            `Recipients: ${bulkContacts.map((c) => c.email).join(", ")}`,
            bulkBody,
          ],
          time: "Just now",
          attachment: null,
          attachmentSize: null,
          attachmentType: null,
          unread: false,
          starred: false,
          folder: "Sent",
          label: "Enterprise",
          labelClass: "bg-blue-50 text-blue-700 border-blue-200",
          dealValue: "₹24.0L",
          status: "Proposal Sent",
          leadScore: 85,
          avatarGrad: "from-rose-500 to-orange-500",
          replies: [],
          activities: [
            {
              text: `${total} emails dispatched via SMTP`,
              time: "Just now",
              active: true,
            },
          ],
        };
        setMails((prev) => [sentBatchMail, ...prev]);
        showToast(
          `Bulk SMTP campaign sent to ${total} contacts via ${smtpConfig.host}!`,
        );
      }
    }, 320);
  };

  const previewRecipient = bulkContacts[0] || {
    name: "Elena Vance",
    email: "elena@northstar.in",
    company: "Northstar Logistics",
  };
  const renderedBulkSubject = bulkSubject
    .replace(/\{\{name\}\}/gi, previewRecipient.name)
    .replace(/\{\{company\}\}/gi, previewRecipient.company);
  const renderedBulkBody = bulkBody
    .replace(/\{\{name\}\}/gi, previewRecipient.name)
    .replace(/\{\{company\}\}/gi, previewRecipient.company);

  const openSetupWizard = () => {
    setSetupStep(1);
    setAuthLoading(false);
    setSetup(true);
  };

  const toggleSyncFolder = (folderName) => {
    setGmailConfig((prev) => {
      const exists = prev.syncFolders.includes(folderName);
      if (exists && prev.syncFolders.length === 1) return prev;
      return {
        ...prev,
        syncFolders: exists
          ? prev.syncFolders.filter((f) => f !== folderName)
          : [...prev.syncFolders, folderName],
      };
    });
  };

  const handleOAuthAuthorize = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setSetupStep(3);
    }, 800);
  };

  const handleFinishConnection = () => {
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setConnectedEmail(gmailConfig.email);
      setSetupStep(4);
    }, 900);
  };

  const folders = [
    { name: "Inbox", count: unreadCount },
    { name: "Starred", count: starredCount },
    { name: "Snoozed", count: 0 },
    { name: "Sent", count: mails.filter((m) => m.folder === "Sent").length },
    { name: "Drafts", count: 0 },
    {
      name: "Archive",
      count: mails.filter((m) => m.folder === "Archive").length,
    },
    { name: "Trash", count: mails.filter((m) => m.folder === "Trash").length },
  ];

  const labels = [
    { name: "Hot Deal", dot: "bg-rose-500" },
    { name: "Enterprise", dot: "bg-blue-600" },
    { name: "Renewal", dot: "bg-emerald-500" },
    { name: "Follow-up", dot: "bg-amber-500" },
  ];

  const wizardSteps = [
    {
      num: 1,
      title: "Google Account",
      sub: gmailConfig.email || "Choose account",
    },
    { num: 2, title: "OAuth 2.0 Consent", sub: "Authorize Gmail API" },
    { num: 3, title: "CRM Sync Rules", sub: "Folders & auto-leads" },
    { num: 4, title: "Live Sync Active", sub: "Webhook verified" },
  ];

  return (
    <div className="crm-shell min-h-screen bg-white text-slate-900">
      <style>{`
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes ringFill {
          from { stroke-dashoffset: 138; }
          to { stroke-dashoffset: 38; }
        }
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-shimmer { animation: shimmerSweep 2.8s ease-in-out infinite; }
        .animate-ring { animation: ringFill 1.4s ease-out forwards; }
        .animate-fade-up { animation: fadeUp 0.28s ease-out; }
      `}</style>

      <Sidebar />

      <main
        className="crm-main gmail-main flex-1 min-w-0 bg-white relative"
        style={{ overflowX: "clip" }}
      >
        <div
          className="pointer-events-none fixed inset-0 opacity-40 z-0"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {toast && (
          <div className="fixed bottom-5 right-5 z-[60] animate-fade-up bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {toast}
          </div>
        )}

        <header className="sticky top-0 z-30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-slate-200/90 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200/80 flex items-center justify-center shadow-sm shrink-0">
              <GmailLogoIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">
                  Connected Channel
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  OAuth 2.0 + SMTP Live
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Gmail Workspace
                </h1>
                <span className="text-xs font-semibold text-slate-500">
                  {connectedEmail} · {unreadCount} unread
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setBulkStatus("idle");
                setBulkOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-xs font-extrabold text-rose-700 shadow-xs transition active:scale-95"
            >
              <span>📧</span>
              <span>Bulk Email (SMTP)</span>
            </button>

            <button
              type="button"
              onClick={handleSync}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-sm transition"
            >
              <svg
                className={`w-3.5 h-3.5 text-blue-600 ${syncing ? "animate-spin" : ""}`}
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
              {syncing ? "Syncing..." : "Sync Mail"}
            </button>

            <button
              type="button"
              onClick={openSetupWizard}
              className="relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 text-white text-xs font-bold shadow-md shadow-rose-500/25 hover:opacity-95 transition active:scale-95"
            >
              <span className="relative z-10">+ Connect / Setup</span>
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
            </button>
          </div>
        </header>

        <div className="relative z-10 p-4 sm:p-6 space-y-5">
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-rose-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Leads Received
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <strong className="text-2xl font-black text-slate-900">
                    540
                  </strong>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    ↗ +9.6%
                  </span>
                </div>
                <small className="text-[11px] text-slate-400 font-medium">
                  Auto-captured from Gmail
                </small>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                LIVE
              </span>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Avg. Response
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  8m 12s
                </strong>
                <small className="text-[11px] font-bold text-emerald-600">
                  ✓ Within SLA Target
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </article>

            <article className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-200 transition flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  Email Open Rate
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  72.4%
                </strong>
                <small className="text-[11px] text-slate-400 font-medium">
                  Last 30 days tracked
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
                    stroke="#2563EB"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="138"
                    className="animate-ring"
                  />
                </svg>
                <span className="absolute text-[10px] font-extrabold text-blue-700">
                  72%
                </span>
              </div>
            </article>

            <article
              onClick={() => {
                setBulkStatus("idle");
                setBulkOpen(true);
              }}
              className="cursor-pointer bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-rose-300 transition flex items-center justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-slate-500">
                  SMTP Bulk Campaigns
                </span>
                <strong className="block text-2xl font-black text-slate-900 mt-1">
                  14
                </strong>
                <small className="text-[11px] font-bold text-rose-600">
                  + Import Excel & Send →
                </small>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center">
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
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <aside className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3.5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setComposeOpen(true)}
                  className="relative overflow-hidden w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition active:scale-95"
                >
                  <span className="text-base leading-none">＋</span>
                  <span>Compose</span>
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 blur-sm animate-shimmer" />
                </button>

                <nav className="space-y-1">
                  {folders.map((f) => {
                    const isActive = folder === f.name;
                    return (
                      <button
                        key={f.name}
                        type="button"
                        onClick={() => {
                          setFolder(f.name);
                          setCheckedIds([]);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition ${
                          isActive
                            ? "bg-rose-50 text-rose-700 border border-rose-200/70 shadow-sm"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span>{f.name}</span>
                        {f.count > 0 && (
                          <span
                            className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                              isActive
                                ? "bg-rose-600 text-white"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {f.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>

                <div className="pt-3 border-t border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      CRM Labels
                    </span>
                    {labelFilter !== "All" && (
                      <button
                        type="button"
                        onClick={() => setLabelFilter("All")}
                        className="text-[10px] font-bold text-blue-600 hover:underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  {labels.map((lbl) => (
                    <button
                      key={lbl.name}
                      type="button"
                      onClick={() =>
                        setLabelFilter(
                          labelFilter === lbl.name ? "All" : lbl.name,
                        )
                      }
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                        labelFilter === lbl.name
                          ? "bg-slate-900 text-white"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${lbl.dot}`} />
                      <span>{lbl.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500">
                <p className="font-bold text-slate-700">Storage Synced</p>
                <div className="w-full h-1.5 bg-slate-200 rounded-full mt-1.5 overflow-hidden">
                  <div className="w-2/3 h-full bg-gradient-to-r from-blue-600 to-rose-500 rounded-full" />
                </div>
                <p className="text-[10px] mt-1">10.2 GB of 15 GB used</p>
              </div>
            </aside>

            <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              <div className="p-3.5 border-b border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <strong className="text-sm font-extrabold text-slate-900">
                      {folder}
                    </strong>
                    <span className="ml-2 text-xs text-slate-400 font-medium">
                      {visibleMails.length} emails
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {["All", "Unread", "Starred"].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setFilterTab(tab)}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
                          filterTab === tab
                            ? "bg-slate-900 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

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
                    placeholder="Search sender or subject..."
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                  <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={
                        visibleMails.length > 0 &&
                        checkedIds.length === visibleMails.length
                      }
                      onChange={(e) =>
                        setCheckedIds(
                          e.target.checked ? visibleMails.map((m) => m.id) : [],
                        )
                      }
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    Select
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={markCheckedAsRead}
                      className="hover:text-blue-600 font-semibold transition"
                    >
                      Read
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        moveEmails(checkedIds, "Archive", "Moved to Archive")
                      }
                      className="hover:text-amber-600 font-semibold transition"
                    >
                      Archive
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        moveEmails(checkedIds, "Trash", "Moved to Trash")
                      }
                      className="hover:text-rose-600 font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[540px]">
                {visibleMails.length > 0 ? (
                  visibleMails.map((item) => {
                    const isSelected = activeMail && activeMail.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleSelectMail(item.id)}
                        className={`p-3.5 cursor-pointer transition-all relative ${
                          isSelected
                            ? "bg-blue-50/60 border-l-4 border-l-blue-600"
                            : "hover:bg-slate-50 border-l-4 border-l-transparent"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="flex flex-col items-center gap-2 pt-0.5">
                            <input
                              type="checkbox"
                              checked={checkedIds.includes(item.id)}
                              onChange={(e) => toggleCheck(item.id, e)}
                              onClick={(e) => e.stopPropagation()}
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                            <button
                              type="button"
                              onClick={(e) => toggleStar(item.id, e)}
                              className={`text-sm leading-none transition ${
                                item.starred
                                  ? "text-amber-400 scale-110"
                                  : "text-slate-300 hover:text-amber-400"
                              }`}
                            >
                              {item.starred ? "★" : "☆"}
                            </button>
                          </div>

                          <div
                            className={`w-9 h-9 rounded-full bg-gradient-to-br ${item.avatarGrad} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                          >
                            {item.initials}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <strong
                                className={`text-xs truncate ${
                                  item.unread
                                    ? "font-black text-slate-900"
                                    : "font-semibold text-slate-700"
                                }`}
                              >
                                {item.name}
                              </strong>
                              <time className="text-[10px] font-semibold text-slate-400 shrink-0">
                                {item.time}
                              </time>
                            </div>

                            <p
                              className={`text-xs truncate mt-0.5 ${
                                item.unread
                                  ? "font-bold text-slate-800"
                                  : "font-medium text-slate-600"
                              }`}
                            >
                              {item.subject}
                            </p>
                            <p className="text-[11px] text-slate-400 truncate mt-0.5">
                              {item.preview}
                            </p>

                            <div className="flex items-center gap-2 mt-1.5">
                              <span
                                className={`px-2 py-0.5 text-[9px] font-bold border rounded-full ${item.labelClass}`}
                              >
                                {item.label}
                              </span>
                              {item.unread && (
                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-10 text-center text-xs text-slate-400">
                    No emails found in {folder}.
                  </div>
                )}
              </div>
            </aside>

            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
              {activeMail ? (
                <>
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          moveEmails(
                            [activeMail.id],
                            "Archive",
                            "Email archived",
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-600 transition"
                      >
                        Archive
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          moveEmails(
                            [activeMail.id],
                            "Trash",
                            "Email moved to Trash",
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-[11px] font-bold text-slate-600 transition"
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleStar(activeMail.id)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-amber-50 text-[11px] font-bold text-amber-500 transition"
                      >
                        {activeMail.starred ? "★ Starred" : "☆ Star"}
                      </button>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {activeMail.folder}
                    </span>
                  </div>

                  <article className="p-5 flex-1 overflow-y-auto space-y-4 max-h-[540px]">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                        {activeMail.subject}
                      </h2>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold border rounded-full ${activeMail.labelClass}`}
                      >
                        {activeMail.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${activeMail.avatarGrad} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          {activeMail.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <strong className="text-xs font-extrabold text-slate-900">
                              {activeMail.name}
                            </strong>
                            <span className="text-[11px] text-slate-400 truncate">
                              &lt;{activeMail.email}&gt;
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            to {connectedEmail}
                          </p>
                        </div>
                      </div>
                      <time className="text-[11px] font-semibold text-slate-400 shrink-0">
                        {activeMail.time}
                      </time>
                    </div>

                    <div className="space-y-3 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                      {activeMail.body.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                      <p className="font-bold text-slate-900">
                        {activeMail.name}
                      </p>
                    </div>

                    {activeMail.attachment && (
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="px-2 py-1 rounded-lg bg-rose-100 text-rose-700 text-[10px] font-extrabold">
                            {activeMail.attachmentType}
                          </span>
                          <div className="min-w-0">
                            <strong className="block text-xs font-bold text-slate-800 truncate">
                              {activeMail.attachment}
                            </strong>
                            <small className="text-[10px] text-slate-500">
                              {activeMail.attachmentSize} · Scanned & Safe
                            </small>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            showToast(`Downloading ${activeMail.attachment}...`)
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-blue-600 hover:text-white text-xs font-bold text-slate-700 transition shadow-sm"
                        >
                          ↓ Save
                        </button>
                      </div>
                    )}

                    {activeMail.replies.map((r, i) => (
                      <div
                        key={i}
                        className="animate-fade-up p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-800 space-y-1"
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold text-blue-700">
                          <span>You ({connectedEmail})</span>
                          <span>{r.time}</span>
                        </div>
                        <p>{r.text}</p>
                      </div>
                    ))}

                    <div className="pt-2 space-y-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                        ✨ AI Smart Replies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {smartReplies.map((sr, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setReply(sr)}
                            className="text-left px-2.5 py-1 rounded-lg bg-indigo-50/70 hover:bg-indigo-100 border border-indigo-200/70 text-[11px] font-semibold text-indigo-700 transition"
                          >
                            {sr.slice(0, 38)}...
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-3 space-y-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition">
                      <textarea
                        rows={3}
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder={`Write a reply to ${activeMail.name}...`}
                        className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none resize-none"
                      />
                      <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          <button
                            type="button"
                            onClick={() =>
                              showToast("Attachment picker opened")
                            }
                            className="px-2 py-1 rounded-md hover:bg-slate-200/60 font-bold"
                          >
                            📎 Attach
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={handleSendReply}
                          className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-sm transition active:scale-95"
                        >
                          Send ↗
                        </button>
                      </div>
                    </div>
                  </article>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
                  <p className="text-sm font-bold text-slate-600">
                    No Email Selected
                  </p>
                  <p className="text-xs mt-1">
                    Select an email from the list or compose a new one.
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 space-y-5">
              {activeMail ? (
                <>
                  <div className="text-center pb-4 border-b border-slate-100">
                    <div
                      className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${activeMail.avatarGrad} text-white text-base font-black flex items-center justify-center shadow-md`}
                    >
                      {activeMail.initials}
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 mt-3">
                      {activeMail.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {activeMail.company}
                    </p>
                    <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
                      {activeMail.email}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(
                            `Calling ${activeMail.name} via Cloud Phone...`,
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
                            `Opening WhatsApp chat with ${activeMail.name}`,
                          )
                        }
                        className="py-1.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold transition"
                      >
                        💬 WhatsApp
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Lead Score
                      </span>
                      <span className="text-xs font-extrabold text-emerald-600">
                        {activeMail.leadScore}/100 🔥
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 rounded-full transition-all duration-500"
                        style={{ width: `${activeMail.leadScore}%` }}
                      />
                    </div>

                    <dl className="space-y-2.5 pt-2 text-xs">
                      <div className="flex items-center justify-between">
                        <dt className="text-slate-500 font-medium">
                          Deal Status
                        </dt>
                        <dd>
                          <select
                            value={activeMail.status}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option>New Lead</option>
                            <option>Qualified</option>
                            <option>Proposal Sent</option>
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
                              {activeMail.dealValue}
                            </span>
                            <button
                              type="button"
                              onClick={() => setEditingDeal(!editingDeal)}
                              className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md hover:bg-blue-100 transition"
                            >
                              {editingDeal ? "Close" : "Edit / Calc"}
                            </button>
                          </dd>
                        </div>

                        {editingDeal && (
                          <div className="animate-fade-up p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-[11px]">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Auto Deal Calculator
                            </p>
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
                                  className="mt-0.5 w-full px-2 py-1 bg-white border border-slate-300 rounded-lg font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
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
                                  className="mt-0.5 w-full px-1.5 py-1 bg-white border border-slate-300 rounded-lg font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                  <option value={1500}>Starter (₹1.5k)</option>
                                  <option value={2500}>Pro (₹2.5k)</option>
                                  <option value={4000}>Enterprise (₹4k)</option>
                                </select>
                              </label>
                            </div>

                            <div className="flex items-center justify-between pt-0.5">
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
                                className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition"
                              >
                                Apply
                              </button>
                            </div>

                            <div className="pt-2 border-t border-slate-200 flex items-center gap-1.5">
                              <input
                                type="text"
                                value={customValue}
                                onChange={(e) => setCustomValue(e.target.value)}
                                placeholder="Or custom (e.g. 12.0)"
                                className="flex-1 px-2 py-1 bg-white border border-slate-300 rounded-lg text-[11px] font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  customValue &&
                                  handleSaveDealValue(customValue)
                                }
                                className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold hover:bg-slate-800 transition"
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
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Email Activity
                    </p>
                    <ol className="space-y-2.5">
                      {activeMail.activities.map((act, i) => (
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
                  Select an email to view CRM lead details.
                </div>
              )}
            </aside>
          </section>
        </div>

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
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-lg">
                    📧
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-rose-600">
                        Bulk SMTP Email Campaign
                      </p>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                          smtpConfig.verified
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {smtpConfig.verified
                          ? `SMTP Ready (${smtpConfig.host}:${smtpConfig.port})`
                          : "Verify SMTP"}
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Import Excel Emails & Send Bulk via SMTP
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

              <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
                <div className="md:col-span-6 p-5 border-r border-slate-100 space-y-4 bg-slate-50/40">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      1. Import Excel / CSV Contacts
                    </h3>
                    <button
                      type="button"
                      onClick={handleDownloadSampleEmailCsv}
                      className="text-[11px] font-bold text-blue-600 hover:underline"
                    >
                      ⬇ Sample Excel (.csv)
                    </button>
                  </div>

                  <label className="block cursor-pointer p-3.5 rounded-2xl border-2 border-dashed border-rose-300 bg-rose-50/40 hover:bg-rose-50 transition text-center space-y-1">
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={handleExcelEmailUpload}
                      className="hidden"
                    />
                    <div className="w-9 h-9 mx-auto rounded-xl bg-white border border-rose-200 text-rose-600 flex items-center justify-center text-base shadow-xs">
                      📊
                    </div>
                    <p className="text-xs font-extrabold text-slate-800">
                      Click to Upload Excel / CSV File
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Supports{" "}
                      <span className="font-mono font-bold">
                        .xlsx, .xls, .csv
                      </span>{" "}
                      (Name, Email, Company)
                    </p>
                  </label>

                  <form onSubmit={handleAddManualEmail} className="flex gap-2">
                    <input
                      value={manualName}
                      onChange={(e) => setManualName(e.target.value)}
                      placeholder="Name"
                      className="w-1/3 px-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                    <input
                      type="email"
                      value={manualEmail}
                      onChange={(e) => setManualEmail(e.target.value)}
                      placeholder="client@company.com"
                      className="flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                    >
                      + Add
                    </button>
                  </form>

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
                    <div className="divide-y divide-slate-100 max-h-36 overflow-y-auto">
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
                              <span className="text-[10px] text-slate-500">
                                {c.email} · {c.company}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold">
                                Valid ✓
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
                        <div className="p-4 text-center text-xs text-slate-400 space-y-2">
                          <p>No emails loaded.</p>
                          <button
                            type="button"
                            onClick={() => setBulkContacts(sampleEmailContacts)}
                            className="px-3 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold text-[11px]"
                          >
                            Load Sample Contacts
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        SMTP Server Configuration
                      </span>
                      <button
                        type="button"
                        disabled={testingSmtp}
                        onClick={handleTestSmtp}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[10px] font-bold transition"
                      >
                        {testingSmtp ? "Testing..." : "Test SMTP"}
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        value={smtpConfig.host}
                        onChange={(e) =>
                          setSmtpConfig({
                            ...smtpConfig,
                            host: e.target.value,
                            verified: false,
                          })
                        }
                        placeholder="SMTP Host"
                        className="col-span-2 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-[11px]"
                      />
                      <select
                        value={smtpConfig.port}
                        onChange={(e) =>
                          setSmtpConfig({
                            ...smtpConfig,
                            port: e.target.value,
                            encryption:
                              e.target.value === "465" ? "SSL" : "TLS",
                          })
                        }
                        className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-[11px] font-bold"
                      >
                        <option value="587">587 TLS</option>
                        <option value="465">465 SSL</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        value={smtpConfig.username}
                        onChange={(e) =>
                          setSmtpConfig({
                            ...smtpConfig,
                            username: e.target.value,
                          })
                        }
                        placeholder="SMTP Username"
                        className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px]"
                      />
                      <div className="relative">
                        <input
                          type={showSmtpPass ? "text" : "password"}
                          value={smtpConfig.password}
                          onChange={(e) =>
                            setSmtpConfig({
                              ...smtpConfig,
                              password: e.target.value,
                            })
                          }
                          placeholder="App Password"
                          className="w-full pl-2.5 pr-10 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-[11px]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSmtpPass(!showSmtpPass)}
                          className="absolute inset-y-0 right-2 text-[10px] font-bold text-blue-600"
                        >
                          {showSmtpPass ? "Hide" : "Show"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-6 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                      2. Choose Email Template & Personalize
                    </h3>

                    <div className="grid grid-cols-2 gap-2">
                      {bulkEmailTemplates.map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => handleSelectBulkTemplate(tpl)}
                          className={`p-2.5 rounded-xl border text-left transition ${
                            selectedBulkTpl === tpl.id
                              ? "border-rose-500 bg-rose-50/50 ring-2 ring-rose-100"
                              : "border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <span className="block text-xs font-extrabold text-slate-900">
                            {tpl.name}
                          </span>
                          <span className="text-[10px] font-semibold text-rose-600">
                            {tpl.tag}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <label className="block">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-bold text-slate-700">
                            Email Subject
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {"{{name}}"}, {"{{company}}"}
                          </span>
                        </div>
                        <input
                          value={bulkSubject}
                          onChange={(e) => setBulkSubject(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
                        />
                      </label>

                      <label className="block">
                        <span className="block text-[11px] font-bold text-slate-700 mb-1">
                          Email Body
                        </span>
                        <textarea
                          rows={4}
                          value={bulkBody}
                          onChange={(e) => setBulkBody(e.target.value)}
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white resize-none"
                        />
                      </label>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-100/80 border border-slate-200 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Live Preview ({previewRecipient.email})
                      </span>
                      <div className="bg-white border border-slate-200 p-3 rounded-xl text-xs space-y-1.5 shadow-xs">
                        <p className="font-extrabold text-slate-900">
                          Sub: {renderedBulkSubject}
                        </p>
                        <p className="text-slate-600 whitespace-pre-line text-[11px] leading-relaxed max-h-24 overflow-y-auto">
                          {renderedBulkBody}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    {bulkStatus === "sending" && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold text-rose-600">
                          <span>Dispatching via {smtpConfig.host}...</span>
                          <span>
                            {bulkSentCount} / {bulkContacts.length}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-rose-500 to-orange-500 transition-all duration-300"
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
                          ✓ SMTP Campaign Sent! {bulkContacts.length}/
                          {bulkContacts.length} Delivered
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setBulkOpen(false);
                            setFolder("Sent");
                          }}
                          className="text-emerald-700 underline"
                        >
                          View in Sent
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={
                        bulkContacts.length === 0 || bulkStatus === "sending"
                      }
                      onClick={handleSendBulkSmtp}
                      className="relative overflow-hidden w-full py-3 px-5 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 text-white text-xs font-extrabold shadow-lg shadow-rose-500/25 disabled:opacity-50 transition active:scale-[0.99]"
                    >
                      <span className="relative z-10">
                        {bulkStatus === "sending"
                          ? `Sending via SMTP (${bulkSentCount}/${bulkContacts.length})...`
                          : `Send Bulk Email via SMTP (${bulkContacts.length} Contacts) ↗`}
                      </span>
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 blur-sm animate-shimmer" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {composeOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) =>
              e.target === e.currentTarget && setComposeOpen(false)
            }
          >
            <form
              onSubmit={handleComposeSubmit}
              className="animate-fade-up w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
                <h3 className="text-sm font-extrabold">New CRM Email</h3>
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  className="text-white/80 hover:text-white text-lg font-bold"
                >
                  ×
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    To
                  </label>
                  <input
                    type="email"
                    required
                    value={composeData.to}
                    onChange={(e) =>
                      setComposeData({ ...composeData, to: e.target.value })
                    }
                    placeholder="client@company.com"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={composeData.subject}
                    onChange={(e) =>
                      setComposeData({
                        ...composeData,
                        subject: e.target.value,
                      })
                    }
                    placeholder="Proposal for LWE CRM Suite"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={composeData.body}
                    onChange={(e) =>
                      setComposeData({ ...composeData, body: e.target.value })
                    }
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setComposeOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md"
                  >
                    Send Email ↗
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {setup && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
            onMouseDown={(e) => e.target === e.currentTarget && setSetup(false)}
          >
            <section
              role="dialog"
              className="animate-fade-up w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/80 flex items-center justify-center relative">
                    <GmailLogoIcon className="w-5 h-5" />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                      <GoogleGIcon className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-rose-600">
                        Gmail × LWE CRM Integration
                      </p>
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[9px] font-bold">
                        OAuth 2.0 Verified
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Connect Gmail to Your CRM Pipeline
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSetup(false)}
                  className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 text-lg font-bold transition"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
                <aside className="md:col-span-4 bg-slate-50/80 p-5 space-y-5 border-r border-slate-100">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Connection Flow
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
                          className={`w-full flex items-start gap-3 text-left transition ${
                            st.num > setupStep
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 transition ${
                              isDone
                                ? "bg-emerald-500 text-white shadow-sm"
                                : isActive
                                  ? "bg-blue-600 text-white ring-4 ring-blue-100 shadow-sm"
                                  : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {isDone ? "✓" : st.num}
                          </span>
                          <div className="min-w-0">
                            <strong
                              className={`block text-xs font-bold ${
                                isActive ? "text-slate-900" : "text-slate-700"
                              }`}
                            >
                              {st.title}
                            </strong>
                            <span
                              className={`text-[11px] block truncate ${
                                isActive
                                  ? "text-blue-600 font-semibold"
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

                  <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-[11px] text-slate-500 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800">
                      <span className="text-emerald-600">🔒</span>
                      <span>Google CASA Tier-2 Safe</span>
                    </div>
                    <p className="leading-relaxed text-[10px]">
                      LWE CRM uses official Google OAuth tokens. We never store
                      your Gmail password.
                    </p>
                  </div>
                </aside>

                <div className="md:col-span-8 p-6 flex flex-col justify-between space-y-5">
                  {setupStep === 1 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          Step 1 of 3
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Select Your Google Account Type
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Choose whether you are connecting a business domain or
                          personal Gmail.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setGmailConfig({
                              ...gmailConfig,
                              accountType: "workspace",
                            })
                          }
                          className={`p-3.5 rounded-2xl border text-left transition ${
                            gmailConfig.accountType === "workspace"
                              ? "border-blue-500 bg-blue-50/40 ring-2 ring-blue-100"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <GoogleGIcon className="w-5 h-5" />
                            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                              Recommended
                            </span>
                          </div>
                          <strong className="block text-xs font-extrabold text-slate-900 mt-2">
                            Google Workspace
                          </strong>
                          <span className="text-[11px] text-slate-500">
                            Custom domain (@company.com)
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setGmailConfig({
                              ...gmailConfig,
                              accountType: "personal",
                            })
                          }
                          className={`p-3.5 rounded-2xl border text-left transition ${
                            gmailConfig.accountType === "personal"
                              ? "border-rose-500 bg-rose-50/40 ring-2 ring-rose-100"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <GmailLogoIcon className="w-5 h-5" />
                          <strong className="block text-xs font-extrabold text-slate-900 mt-2">
                            Personal Gmail
                          </strong>
                          <span className="text-[11px] text-slate-500">
                            Standard (@gmail.com)
                          </span>
                        </button>
                      </div>

                      <div className="space-y-3 text-xs">
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Gmail / Workspace Email
                          </span>
                          <input
                            type="email"
                            value={gmailConfig.email}
                            onChange={(e) =>
                              setGmailConfig({
                                ...gmailConfig,
                                email: e.target.value,
                              })
                            }
                            placeholder="sales@yourcompany.com"
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                          />
                        </label>
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            CRM Sender Display Name
                          </span>
                          <input
                            type="text"
                            value={gmailConfig.senderName}
                            onChange={(e) =>
                              setGmailConfig({
                                ...gmailConfig,
                                senderName: e.target.value,
                              })
                            }
                            placeholder="LWE Sales Team"
                            className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {setupStep === 2 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          Step 2 of 3 · Google OAuth 2.0
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Authorize LWE CRM Access
                        </h3>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <GoogleGIcon className="w-4 h-4" />
                            <span className="text-xs font-bold text-slate-700">
                              Sign in with Google
                            </span>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-500">
                            accounts.google.com
                          </span>
                        </div>

                        <div className="p-4 space-y-3">
                          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                            <div className="w-9 h-9 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                              {gmailConfig.email.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">
                                LWE CRM wants to access your Google Account
                              </p>
                              <p className="text-[11px] text-slate-500">
                                {gmailConfig.email}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2 text-xs">
                            <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={gmailConfig.scopes.read}
                                onChange={(e) =>
                                  setGmailConfig({
                                    ...gmailConfig,
                                    scopes: {
                                      ...gmailConfig.scopes,
                                      read: e.target.checked,
                                    },
                                  })
                                }
                                className="mt-0.5 rounded text-blue-600"
                              />
                              <div>
                                <strong className="block text-slate-800">
                                  Read & sync customer emails (gmail.readonly)
                                </strong>
                                <span className="text-[11px] text-slate-500">
                                  Syncs incoming threads & attachments into CRM
                                  leads.
                                </span>
                              </div>
                            </label>

                            <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={gmailConfig.scopes.send}
                                onChange={(e) =>
                                  setGmailConfig({
                                    ...gmailConfig,
                                    scopes: {
                                      ...gmailConfig.scopes,
                                      send: e.target.checked,
                                    },
                                  })
                                }
                                className="mt-0.5 rounded text-blue-600"
                              />
                              <div>
                                <strong className="block text-slate-800">
                                  Send 2-way email replies (gmail.send)
                                </strong>
                                <span className="text-[11px] text-slate-500">
                                  Reply to prospects directly from LWE CRM using
                                  your address.
                                </span>
                              </div>
                            </label>

                            <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={gmailConfig.scopes.modify}
                                onChange={(e) =>
                                  setGmailConfig({
                                    ...gmailConfig,
                                    scopes: {
                                      ...gmailConfig.scopes,
                                      modify: e.target.checked,
                                    },
                                  })
                                }
                                className="mt-0.5 rounded text-blue-600"
                              />
                              <div>
                                <strong className="block text-slate-800">
                                  Sync labels, stars & archive status
                                  (gmail.modify)
                                </strong>
                                <span className="text-[11px] text-slate-500">
                                  Keeps Gmail and LWE CRM folders 100% mirrored.
                                </span>
                              </div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {setupStep === 3 && (
                    <div className="animate-fade-up space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                          Step 3 of 3 · OAuth Token Verified ✓
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                          Configure Gmail-to-CRM Sync Rules
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Control how incoming emails convert into leads and
                          deals inside LWE CRM.
                        </p>
                      </div>

                      <div>
                        <span className="block text-xs font-bold text-slate-700 mb-1.5">
                          Sync Folders / Gmail Labels
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {[
                            "INBOX",
                            "Sales Enquiries",
                            "SENT",
                            "STARRED",
                            "Support",
                          ].map((lbl) => {
                            const active =
                              gmailConfig.syncFolders.includes(lbl);
                            return (
                              <button
                                key={lbl}
                                type="button"
                                onClick={() => toggleSyncFolder(lbl)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                                  active
                                    ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                {active ? `✓ ${lbl}` : lbl}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-xs">
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Auto-create CRM Lead for new contacts
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              Unknown senders automatically create a Lead card &
                              score.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={gmailConfig.autoCreateLead}
                            onChange={(e) =>
                              setGmailConfig({
                                ...gmailConfig,
                                autoCreateLead: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-blue-600"
                          />
                        </label>

                        <div className="h-px bg-slate-200" />

                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <strong className="block text-slate-800">
                              Exclude internal team emails (@lwecrm.com)
                            </strong>
                            <span className="text-[11px] text-slate-500">
                              Prevents internal staff emails from cluttering
                              sales leads.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={gmailConfig.ignoreInternal}
                            onChange={(e) =>
                              setGmailConfig({
                                ...gmailConfig,
                                ignoreInternal: e.target.checked,
                              })
                            }
                            className="w-4 h-4 rounded text-blue-600"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Historical Email Sync
                          </span>
                          <select
                            value={gmailConfig.syncHistory}
                            onChange={(e) =>
                              setGmailConfig({
                                ...gmailConfig,
                                syncHistory: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl bg-white font-semibold"
                          >
                            <option>Last 7 days</option>
                            <option>Last 30 days</option>
                            <option>Last 90 days</option>
                            <option>All emails</option>
                          </select>
                        </label>

                        <label className="block">
                          <span className="font-bold text-slate-700">
                            Default Lead Owner
                          </span>
                          <select
                            value={gmailConfig.assignTo}
                            onChange={(e) =>
                              setGmailConfig({
                                ...gmailConfig,
                                assignTo: e.target.value,
                              })
                            }
                            className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-xl bg-white font-semibold"
                          >
                            <option>Round Robin (Sales Team)</option>
                            <option>Admin User</option>
                            <option>Unassigned Queue</option>
                          </select>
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
                          Gmail Connected to LWE CRM!
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Real-time 2-way sync and Google Pub/Sub push webhooks
                          are now active.
                        </p>
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            Connected Mailbox
                          </span>
                          <strong className="text-slate-900">
                            {gmailConfig.email}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Synced Folders</span>
                          <strong className="text-blue-600">
                            {gmailConfig.syncFolders.join(", ")}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            Auto-Create Leads
                          </span>
                          <strong className="text-emerald-600">
                            {gmailConfig.autoCreateLead
                              ? "Enabled"
                              : "Disabled"}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Assigned To</span>
                          <strong className="text-slate-900">
                            {gmailConfig.assignTo}
                          </strong>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    {setupStep > 1 && setupStep < 4 ? (
                      <button
                        type="button"
                        onClick={() => setSetupStep(setupStep - 1)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                      >
                        ← Back
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-medium">
                        {setupStep === 4
                          ? "Ready to receive leads"
                          : "Takes ~30 seconds"}
                      </span>
                    )}

                    {setupStep === 1 && (
                      <button
                        type="button"
                        onClick={() => setSetupStep(2)}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md flex items-center gap-2 transition"
                      >
                        <GoogleGIcon className="w-4 h-4 bg-white rounded-full p-0.5" />
                        Continue with Google OAuth →
                      </button>
                    )}

                    {setupStep === 2 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleOAuthAuthorize}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md flex items-center gap-2 transition disabled:opacity-70"
                      >
                        {authLoading
                          ? "Verifying Google Token..."
                          : "Allow & Authorize Access →"}
                      </button>
                    )}

                    {setupStep === 3 && (
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={handleFinishConnection}
                        className="relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 text-white text-xs font-bold shadow-md flex items-center gap-2 transition disabled:opacity-70"
                      >
                        <span className="relative z-10">
                          {authLoading
                            ? "Testing Gmail API & Webhook..."
                            : "Verify & Activate Sync →"}
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-sm animate-shimmer" />
                      </button>
                    )}

                    {setupStep === 4 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSetup(false);
                          showToast(
                            `${gmailConfig.email} connected & syncing live!`,
                          );
                        }}
                        className="w-full py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition"
                      >
                        Done & Open Gmail Inbox →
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

export default GmailPage;
