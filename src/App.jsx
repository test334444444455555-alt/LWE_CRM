import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ChannelPage from "./pages/ChannelPage";
import InboxPage from "./pages/InboxPage";
import WhatsAppPage from "./pages/WhatsAppPage";
import InstagramPage from "./pages/InstagramPage";
import FacebookPage from "./pages/FacebookPage";
import GmailPage from "./pages/GmailPage";
import PhoneLeadsPage from "./pages/PhoneLeadsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/inbox" element={<InboxPage />} />
        <Route path="/whatsapp" element={<WhatsAppPage />} />
        <Route path="/instagram" element={<InstagramPage />} />
        <Route path="/facebook" element={<FacebookPage />} />
        <Route path="/gmail" element={<GmailPage />} />
        <Route path="/phone-leads" element={<PhoneLeadsPage />} />
        <Route path="/channels/:channel" element={<ChannelPage />} />
      </Routes>
    </Router>
  );
}

export default App;
