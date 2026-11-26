import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const channelConfig = {
  whatsapp: {
    name: "WhatsApp",
    account: "LWE Sales · +91 98765 43210",
    tone: "green",
    leadCount: "1,842",
    response: "42 sec",
    delivery: "99.4%",
    template: "Product Demo Follow-up",
  },
  instagram: {
    name: "Instagram",
    account: "LWE Official · @lwecrm",
    tone: "pink",
    leadCount: "1,210",
    response: "2m 04s",
    delivery: "98.1%",
    template: "Story Lead Follow-up",
  },
  facebook: {
    name: "Facebook",
    account: "LWE Business · Lead Ads",
    tone: "blue",
    leadCount: "980",
    response: "3m 18s",
    delivery: "97.8%",
    template: "Instant Lead Response",
  },
  meta: {
    name: "Meta / Facebook",
    account: "Meta Business · Lead Ads",
    tone: "blue",
    leadCount: "980",
    response: "3m 18s",
    delivery: "97.8%",
    template: "Instant Lead Response",
  },
  gmail: {
    name: "Gmail",
    account: "sales@lwecrm.com",
    tone: "red",
    leadCount: "540",
    response: "8m 12s",
    delivery: "98.9%",
    template: "Proposal Follow-up",
  },
  phone: {
    name: "Phone Leads",
    account: "Cloud Dialer · IVR 1800",
    tone: "violet",
    leadCount: "320",
    response: "1m 06s",
    delivery: "94.2%",
    template: "Missed Call Callback",
  },
};

const leadsByChannel = {
  meta: [
    ["NK","Neha Kapoor","Meta lead form · Product demo","₹4.8L","Qualified","4m"],
    ["RV","Rohan Verma","Instagram / Facebook ad lead","₹8.2L","Proposal","11m"],
    ["SK","Sneha Khanna","Lead campaign · carousel ad","₹2.6L","New","19m"],
  ],
  instagram: [
    ["NK","Neha Kapoor","Story reply · demo request","₹4.8L","Qualified","4m"],
    ["KS","Kabir Singh","DM about annual plan","₹9.1L","Proposal","16m"],
    ["SM","Shreya Malhotra","Reel comment · pricing","₹2.9L","New","23m"],
  ],
  whatsapp: [
    ["AS","Aarav Sharma","Enterprise plan · 45 seats","₹12.4L","Qualified","Now"],
    ["MK","Meera Kapoor","Integration requirement","₹6.8L","Proposal","8m"],
    ["DV","Dev Vora","WhatsApp API pricing","₹3.2L","New","14m"],
  ],
  facebook: [
    ["NK","Neha Kapoor","Lead form · Product demo","₹4.8L","Qualified","4m"],
    ["RV","Rohan Verma","Growth plan enquiry","₹8.2L","Proposal","11m"],
    ["SK","Sneha Khanna","Facebook carousel ad","₹2.6L","New","19m"],
  ],
  gmail: [
    ["EV","Elena Vance","Annual contract renewal","₹19.5L","Won","12m"],
    ["AK","Amit Khanna","Revised commercial terms","₹7.1L","Negotiation","26m"],
    ["RM","Rahul Mehta","Security questionnaire","₹5.4L","Proposal","41m"],
  ],
  phone: [
    ["PI","Priya Iyer","Callback · missed call","₹4.2L","Follow-up","18m"],
    ["JD","Jatin Desai","Cloud dialer inbound","₹6.1L","Negotiation","32m"],
    ["SS","Sahil Shah","Pricing call requested","₹3.8L","Qualified","47m"],
  ],
};

const gmailThreads = [
  {
    initials: "EV",
    name: "Elena Vance",
    email: "elena@northstar.in",
    subject: "Re: Annual contract renewal",
    preview: "The proposal looks good. Please find...",
    time: "12:31 PM",
    unread: true,
    attachment: "Northstar-Contract-2026.pdf",
  },
  {
    initials: "AK",
    name: "Amit Khanna",
    email: "amit@quantumgroup.co",
    subject: "Revised commercial terms",
    preview: "Can we discuss volume discounts for...",
    time: "11:18 AM",
    unread: true,
    attachment: "Pricing-Sheet.xlsx",
  },
  {
    initials: "RM",
    name: "Rahul Mehta",
    email: "rahul@edgeworks.com",
    subject: "Security and compliance questionnaire",
    preview: "Please share details for ISO 27001...",
    time: "Yesterday",
    unread: false,
    attachment: "Security-Review.docx",
  },
];

const ChannelPage = ({ channel: channelProp }) => {
  const params = useParams();
  const channel = channelProp || params.channel || "whatsapp";
  const config = channelConfig[channel] || channelConfig.whatsapp;
  const leads = leadsByChannel[channel] || leadsByChannel.whatsapp;
  const [selectedLead, setSelectedLead] = useState(0);
  const [message, setMessage] = useState("");
  const [setupOpen, setSetupOpen] = useState(false);
  const [connected, setConnected] = useState(true);
  const [leadSearch, setLeadSearch] = useState("");
  const [leadFilter, setLeadFilter] = useState("All");
  const [sentMessages, setSentMessages] = useState([]);
  const [activeTab, setActiveTab] = useState("Conversation");
  const [selectedMail, setSelectedMail] = useState(0);
  const [mailSearch, setMailSearch] = useState("");
  const [mailFolder, setMailFolder] = useState("Inbox");
  const [replyText, setReplyText] = useState("");
  const selected = useMemo(() => leads[selectedLead] || leads[0], [leads, selectedLead]);
  const visibleLeads = leads.filter((lead) =>
    `${lead[1]} ${lead[2]} ${lead[4]}`
      .toLowerCase()
      .includes(leadSearch.toLowerCase()) &&
    (leadFilter === "All" || lead[4] === leadFilter)
  );

  const sendMessage = () => {
    if (!message.trim()) return;
    setSentMessages((current) => [
      ...current,
      { text: message.trim(), time: "Just now" },
    ]);
    setMessage("");
  };

  return (
    <div className="crm-shell">
      <Sidebar />
      <main className="crm-main channel-main">
        <header className="channel-header channel-header-fixed">
          <div className="channel-heading">
            <span className={`channel-logo ${config.tone}`}>
              {config.name === "WhatsApp" ? "WA" : config.name === "Instagram" ? "◎" : config.name === "Facebook" ? "f" : config.name === "Gmail" ? "M" : "☎"}
            </span>
            <div><p className="eyebrow">Connected channel</p><h1>{config.name}</h1><span className="account-name">{config.account}</span></div>
          </div>
          <div className="channel-actions">
            <span className="live-pill"><i /> {connected ? "API connected" : "Not connected"}</span>
            <button className="secondary-button" onClick={() => setConnected(true)}>↻ Sync now</button>
            <button className="primary-button" onClick={() => setSetupOpen(true)}>+ Connect / Setup</button>
          </div>
        </header>

        <section className="channel-metrics">
          <article className="lead-arrival-card"><span>Leads received</span><strong>{config.leadCount}</strong><small>↗ 18.4% this month</small><i className="live-leads">Live</i></article>
          <article><span>Avg. response</span><strong>{config.response}</strong><small>✓ Within SLA</small></article>
          <article><span>Message delivery</span><strong>{config.delivery}</strong><small>Last 24 hours</small></article>
          <article><span>Active automations</span><strong>08</strong><small>2 scheduled to pause</small></article>
        </section>

        <section className={`channel-workspace ${channel === "gmail" ? "gmail-workspace" : ""}`}>
          {channel === "gmail" ? (
            <>
              <aside className="gmail-sidebar">
                <button className="gmail-compose" onClick={() => setReplyText("")}>＋ Compose</button>
                <nav>
                  {["Inbox", "Starred", "Snoozed", "Sent", "Drafts", "Spam", "Trash"].map((folder) => (
                    <button key={folder} className={mailFolder === folder ? "active" : ""} onClick={() => setMailFolder(folder)}>
                      <span>{folder === "Inbox" ? "▰" : folder === "Starred" ? "☆" : folder === "Snoozed" ? "◷" : folder === "Sent" ? "➤" : folder === "Drafts" ? "□" : folder === "Spam" ? "!" : "⌫"}</span>
                      {folder}
                      {folder === "Inbox" && <b>18</b>}
                    </button>
                  ))}
                </nav>
                <div className="gmail-labels"><span>Labels</span><button>＋ Create new</button></div>
              </aside>

              <aside className="mail-list-panel">
                <div className="mail-list-header">
                  <div><strong>{mailFolder}</strong><span>18 emails</span></div>
                  <div><button title="Refresh">↻</button><button title="More">•••</button></div>
                </div>
                <label className="mail-search"><span>⌕</span><input value={mailSearch} onChange={(event) => setMailSearch(event.target.value)} placeholder="Search mail" /></label>
                <div className="mail-toolbar">
                  <label><input type="checkbox" /> Select</label>
                  <button>Archive</button><button>Report spam</button><button>Delete</button>
                </div>
                <div className="mail-list">
                  {gmailThreads.filter((mail) => `${mail.name} ${mail.subject} ${mail.preview}`.toLowerCase().includes(mailSearch.toLowerCase())).map((mail, index) => (
                    <button key={mail.name} className={`mail-row ${selectedMail === index ? "selected" : ""} ${mail.unread ? "unread" : ""}`} onClick={() => setSelectedMail(index)}>
                      <input type="checkbox" onClick={(event) => event.stopPropagation()} />
                      <span className="mail-star">☆</span>
                      <div className={`mail-avatar lead-${config.tone}`}>{mail.initials}</div>
                      <div className="mail-row-content">
                        <div><strong>{mail.name}</strong><time>{mail.time}</time></div>
                        <p>{mail.subject}</p>
                        <span>{mail.preview}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </aside>

              <div className="email-reader">
                {(() => {
                  const mail = gmailThreads[selectedMail] || gmailThreads[0];
                  return (
                    <>
                      <div className="email-reader-header">
                        <div className="email-actions"><button>←</button><button>Archive</button><button>Spam</button><button>Delete</button><button>•••</button></div>
                        <span>{selectedMail + 1} of 18</span>
                      </div>
                      <article className="email-content">
                        <div className="email-subject"><h2>{mail.subject}</h2><span>Inbox</span></div>
                        <div className="email-sender">
                          <div className={`mail-avatar lead-${config.tone}`}>{mail.initials}</div>
                          <div><strong>{mail.name}</strong><span>&lt;{mail.email}&gt;</span><p>to sales@lwecrm.com</p></div>
                          <time>{mail.time}</time>
                          <button>☆</button><button>↩</button><button>•••</button>
                        </div>
                        <div className="email-body">
                          <p>Hi Sales Team,</p>
                          <p>Thank you for sharing the proposal. The annual renewal terms look suitable for our team, and we would like to move forward after the final commercial review.</p>
                          <p>Please include one option for 45 seats and confirm the implementation timeline. We are planning to go live next month.</p>
                          <p>Regards,<br/><strong>{mail.name}</strong></p>
                        </div>
                        <div className="email-attachment">
                          <span>PDF</span>
                          <div><strong>{mail.attachment}</strong><small>{mail.attachment.endsWith(".pdf") ? "1.8 MB" : "324 KB"} · Attached</small></div>
                          <button>↓</button>
                        </div>
                        <div className="email-reply-box">
                          <textarea value={replyText} onChange={(event) => setReplyText(event.target.value)} placeholder={`Reply to ${mail.name}…`} />
                          <div><button>＋</button><button>A</button><span /><button className="reply-send" onClick={() => setReplyText("")}>Send ↗</button></div>
                        </div>
                      </article>
                    </>
                  );
                })()}
              </div>

              <aside className="lead-detail-panel gmail-detail-panel">
                <div className="detail-profile">
                  <div className={`avatar avatar-large lead-${config.tone}`}>{gmailThreads[selectedMail]?.initials || "EV"}</div>
                  <strong>{gmailThreads[selectedMail]?.name || "Elena Vance"}</strong>
                  <span>{gmailThreads[selectedMail]?.email || "elena@northstar.in"}</span>
                </div>
                <div className="detail-section">
                  <p>Lead details</p>
                  <dl><div><dt>Status</dt><dd><span className="status-dot" />Qualified</dd></div><div><dt>Deal value</dt><dd>₹19.5L</dd></div><div><dt>Owner</dt><dd>Admin User</dd></div></dl>
                </div>
                <div className="detail-section">
                  <p>Email activity</p>
                  <ol className="activity-list"><li><i />Email opened<span>12:31 PM</span></li><li><i />Attachment viewed<span>12:33 PM</span></li><li><i />Lead created<span>12:34 PM</span></li></ol>
                </div>
              </aside>
            </>
          ) : (
          <>
          <aside className="lead-list-panel">
            <div className="workspace-panel-header">
              <div><p>Lead inbox</p><strong>{visibleLeads.length} leads shown</strong></div>
              <button aria-label="Filter leads" className="filter-button">⚙</button>
            </div>
            <label className="lead-search"><span>⌕</span><input value={leadSearch} onChange={(event) => setLeadSearch(event.target.value)} placeholder={`Search ${config.name} leads`} /></label>
            <div className="lead-filter-tabs">
              {["All", "New", "Qualified", "Proposal"].map((filter) => (
                <button key={filter} className={leadFilter === filter ? "active" : ""} onClick={() => setLeadFilter(filter)}>{filter}</button>
              ))}
            </div>
            <div className="lead-list">
              {visibleLeads.map((lead) => (
                <button key={lead[0]} className={`lead-row ${selected[0] === lead[0] ? "selected" : ""}`} onClick={() => setSelectedLead(leads.indexOf(lead))}>
                  <div className={`avatar lead-${config.tone}`}>{lead[0]}</div>
                  <div><strong>{lead[1]}</strong><p>{lead[2]}</p></div>
                  <time>{lead[5]}</time>
                </button>
              ))}
            </div>
          </aside>

          <div className="conversation-panel-live">
            <div className="conversation-header">
              <div><div className={`avatar lead-${config.tone}`}>{selected[0]}</div><div><strong>{selected[1]}</strong><span>Lead · {selected[3]} value</span></div></div>
              <div className="conversation-actions"><button>☎ Call</button><button>+ Add note</button><button>•••</button></div>
            </div>
            <div className="conversation-tabs">
              {["Conversation", "Notes", "Activity"].map((tab) => (
                <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>
            <div className="message-thread">
              <div className="thread-day">Today</div>
              <div className="thread-incoming"><p>{selected[2]}</p><time>10:24 AM</time></div>
              <div className="thread-outgoing"><p>Thanks for reaching out. I’ve assigned a product specialist to help you with the next steps.</p><time>10:26 AM · Delivered</time></div>
              <div className="thread-incoming"><p>Please keep my preferred callback time at 4 PM.</p><time>10:29 AM</time></div>
              {sentMessages.map((sent, index) => (
                <div className="thread-outgoing" key={`${sent.time}-${index}`}><p>{sent.text}</p><time>{sent.time} · Sent</time></div>
              ))}
            </div>
            <div className="composer">
              <button aria-label="Attach file" className="attach-button">＋</button>
              <input value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => event.key === "Enter" && sendMessage()} placeholder={`Write a reply to ${selected[1]}…`} />
              <button aria-label="Choose template" className="template-button">Template</button>
              <button className={`send-button ${config.tone}`} aria-label="Send message" onClick={sendMessage}>Send ↗</button>
            </div>
          </div>

          <aside className="lead-detail-panel">
            <div className="detail-profile">
              <div className={`avatar avatar-large lead-${config.tone}`}>{selected[0]}</div>
              <strong>{selected[1]}</strong>
              <span>+91 98201 ••••8</span>
            </div>
            <div className="detail-section">
              <p>Lead details</p>
              <dl><div><dt>Status</dt><dd><span className="status-dot" />{selected[4]}</dd></div><div><dt>Deal value</dt><dd>{selected[3]}</dd></div><div><dt>Owner</dt><dd>Admin User</dd></div></dl>
            </div>
            <div className="detail-section">
              <p>Active automation</p>
              <div className="automation-card"><i /><div><strong>{config.template}</strong><span>Runs after 10 minutes</span></div></div>
            </div>
            <div className="detail-section">
              <p>Activity</p>
              <ol className="activity-list"><li><i />Lead received<span>10:24 AM</span></li><li><i />Auto-response sent<span>10:26 AM</span></li><li><i />Owner assigned<span>10:27 AM</span></li></ol>
            </div>
          </aside>
          </>
          )}
        </section>
        {setupOpen && (
          <div className="setup-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSetupOpen(false)}>
            <section className="setup-modal" role="dialog" aria-modal="true" aria-label={`${config.name} connection setup`}>
              <div className="setup-header">
                <div><span className={`channel-logo ${config.tone}`}>{config.name === "Facebook" ? "f" : config.name === "WhatsApp" ? "WA" : config.name === "Gmail" ? "M" : config.name === "Instagram" ? "◎" : "☎"}</span><div><p>Channel integration</p><h2>Connect {config.name}</h2></div></div>
                <button onClick={() => setSetupOpen(false)} aria-label="Close setup">×</button>
              </div>
              <div className="setup-content">
                <aside className="setup-steps">
                  <div className="setup-step done"><i>✓</i><div><strong>Account selected</strong><span>{config.account}</span></div></div>
                  <div className="setup-step active"><i>2</i><div><strong>Authorize access</strong><span>Grant secure CRM permissions</span></div></div>
                  <div className="setup-step"><i>3</i><div><strong>Map leads & sync</strong><span>Choose fields and automation</span></div></div>
                </aside>
                <div className="setup-form">
                  <p className="setup-kicker">Live connection</p>
                  <h3>{channel === "whatsapp" ? "Meta Cloud API" : channel === "instagram" ? "Instagram Professional" : channel === "facebook" || channel === "meta" ? "Meta Lead Ads" : channel === "gmail" ? "Google Workspace" : "Cloud Phone Provider"}</h3>
                  {channel === "whatsapp" && <>
                    <label>Phone Number ID<input defaultValue="102847362918475" /></label>
                    <label>WhatsApp Business Account ID<input defaultValue="LWE_BUSINESS_001" /></label>
                    <label>Permanent access token<input type="password" defaultValue="whatsapp-demo-token" /></label>
                    <label>Webhook verify token<input defaultValue="lwe-webhook-verify" /></label>
                  </>}
                  {channel === "instagram" && <>
                    <label>Instagram Business account<input defaultValue="@lwecrm" /></label>
                    <label>Facebook Page ID<input defaultValue="LWE_OFFICIAL_PAGE" /></label>
                    <label>App access token<input type="password" defaultValue="instagram-demo-token" /></label>
                  </>}
                  {(channel === "facebook" || channel === "meta") && <>
                    <label>Facebook Page<input defaultValue="LWE Sales & Support" /></label>
                    <label>Lead Ad form<input defaultValue="Enterprise Demo - Main Form" /></label>
                    <label>Page access token<input type="password" defaultValue="facebook-demo-token" /></label>
                  </>}
                  {channel === "gmail" && <>
                    <label>Google account<input defaultValue="sales@lwecrm.com" /></label>
                    <label>Inbox folder<input defaultValue="Sales Enquiries" /></label>
                    <label>Lead owner<input defaultValue="Admin User" /></label>
                  </>}
                  {channel === "phone" && <>
                    <label>Provider<input defaultValue="Twilio / Exotel" /></label>
                    <label>Account SID<input defaultValue="AC_DEMO_LWE_CRM" /></label>
                    <label>Incoming number<input defaultValue="+91 98765 43210" /></label>
                  </>}
                  <div className="permission-list"><span>Permissions</span><div>Read incoming leads <i>✓</i></div><div>Send replies <i>✓</i></div><div>Sync contact status <i>✓</i></div></div>
                  <button className="connect-button" onClick={() => { setConnected(true); setSetupOpen(false); }}>
                    <span>Authorize & connect</span><b>→</b>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default ChannelPage;
