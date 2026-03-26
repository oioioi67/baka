import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Home from "./pages/Home";
import GroupConnect from "./pages/GroupConnect";
import Pricing from "./pages/Pricing";
import Onboarding from "./pages/Onboarding";
import GroupDetail from "./pages/GroupDetail";

// Index pages (Group Cards grid)
import PemasukanIndex from "./pages/PemasukanIndex";
import PengeluaranIndex from "./pages/PengeluaranIndex";
import AbsensiIndex from "./pages/AbsensiIndex";

// Detail pages (Tabbed views for a specific group)
import PemasukanDetail from "./pages/PemasukanDetail";
import PengeluaranDetail from "./pages/PengeluaranDetail";
import AbsensiDetail from "./pages/AbsensiDetail";

import Inbox from "./pages/Inbox";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/connect" element={<GroupConnect />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/group/:id" element={<GroupDetail />} />

          {/* Pemasukan: index -> group cards; :groupId -> tabbed detail */}
          <Route path="/pemasukan" element={<PemasukanIndex />} />
          <Route path="/pemasukan/:groupId" element={<PemasukanDetail />} />

          {/* Pengeluaran: index -> group cards; :groupId -> tabbed detail */}
          <Route path="/pengeluaran" element={<PengeluaranIndex />} />
          <Route path="/pengeluaran/:groupId" element={<PengeluaranDetail />} />

          {/* Absensi: index -> group cards; :groupId -> tabbed detail */}
          <Route path="/absensi" element={<AbsensiIndex />} />
          <Route path="/absensi/:groupId" element={<AbsensiDetail />} />

          <Route path="/inbox" element={<Inbox />} />
          <Route path="/ai-assistant" element={<div className="p-8 text-center text-slate-500 font-medium">✨ AI Assistant feature coming soon...</div>} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
