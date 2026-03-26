import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Link as LinkIcon, Users, Type, Info } from "lucide-react";

// Allowed Tipe Rekap options, filtered by the current page context
const CONTEXT_OPTIONS = {
  pemasukan: [
    { value: "Telemarketing", label: "Pemasukan: Telemarketing" },
    { value: "PDTL",          label: "Pemasukan: PDTL (Stand)" },
  ],
  pengeluaran: [
    { value: "Track Pengeluaran", label: "Pengeluaran: Track Pengeluaran" },
  ],
  absensi: [
    { value: "Absen Duta",    label: "Absen Duta" },
    { value: "Rekap Donatur", label: "Rekap Donatur (Funneling)" },
  ],
  default: [
    { value: "Telemarketing",    label: "Pemasukan: Telemarketing" },
    { value: "PDTL",             label: "Pemasukan: PDTL (Stand)" },
    { value: "Track Pengeluaran",label: "Pengeluaran: Track Pengeluaran" },
    { value: "Absen Duta",       label: "Absen Duta" },
    { value: "Rekap Donatur",    label: "Rekap Donatur (Funneling)" },
  ],
};

const CONTEXT_LABELS = {
  pemasukan:  "Pemasukan",
  pengeluaran:"Pengeluaran",
  absensi:    "Absensi / Pencatatan",
  default:    "Semua Modul",
};

/**
 * ConnectWAModal
 * @param {boolean} isOpen
 * @param {function} onClose
 * @param {string} context  — 'pemasukan' | 'pengeluaran' | 'absensi' | undefined
 */
export function ConnectWAModal({ isOpen, onClose, context }) {
  const options = CONTEXT_OPTIONS[context] || CONTEXT_OPTIONS.default;
  const contextLabel = CONTEXT_LABELS[context] || CONTEXT_LABELS.default;

  const [formData, setFormData] = useState({ link: "", name: "", type: options[0].value });
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h3 className="font-serif font-bold text-slate-800 text-lg">Connect WA Group</h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Konteks: <span className="font-bold text-primary">{contextLabel}</span>
              </p>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block flex items-center gap-1.5">
                <LinkIcon size={14} className="text-primary"/> Link Group WA <span className="text-rose-500">*</span>
              </label>
              <input
                type="text" required
                value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})}
                placeholder="https://chat.whatsapp.com/..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block flex items-center gap-1.5">
                <Users size={14} className="text-primary"/> Nama Group <span className="text-rose-500">*</span>
              </label>
              <input
                type="text" required
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Contoh: Donasi Yatim 2026"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 mb-1.5 block flex items-center gap-1.5">
                <Type size={14} className="text-primary"/> Tipe Rekap <span className="text-rose-500">*</span>
              </label>
              {context && (
                <div className="mb-2 flex items-center gap-1.5 text-[11px] text-sky-600 font-medium bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-lg">
                  <Info size={12} /> Opsi disesuaikan dengan halaman <strong>{contextLabel}</strong>
                </div>
              )}
              <select
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all appearance-none cursor-pointer"
              >
                {options.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit" disabled={isSaving || !formData.link || !formData.name}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSaving ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Tambahkan Group"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
