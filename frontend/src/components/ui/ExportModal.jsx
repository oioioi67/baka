import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileSpreadsheet, Download, Calendar } from "lucide-react";

export function ExportModal({ isOpen, onClose, groupName }) {
  const [timeframe, setTimeframe] = useState("1 Bulan");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [template, setTemplate] = useState("Standar");

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-surface w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800"
        >
          <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
            <div>
              <h3 className="font-serif font-bold text-lg text-primary">Ekspor Laporan</h3>
              <p className="text-xs text-slate-500">Grup: {groupName}</p>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-5 space-y-5">
            {/* Rentang Waktu */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 line-clamp-1 mb-1 block">Rentang Waktu</label>
              <select 
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="1 Hari">1 Hari Terakhir</option>
                <option value="7 Hari">7 Hari Terakhir</option>
                <option value="1 Bulan">1 Bulan Terakhir</option>
                <option value="Custom">Custom Date (Spesifik)</option>
                <option value="All">Semua Waktu</option>
              </select>

              {timeframe === "Custom" && (
                <div className="flex gap-2 mt-2">
                  <div className="flex-1 relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input 
                      type="date" 
                      value={customStart}
                      onChange={(e) => setCustomStart(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                  <div className="flex-1 relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input 
                      type="date" 
                      value={customEnd}
                      onChange={(e) => setCustomEnd(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20" 
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Template */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 block">Pilih Template</label>
              <select 
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="Standar">Tabel Standar Bawaan</option>
                <option value="SK Klien A">Format Rekap Klien A (.xlsx)</option>
              </select>
            </div>
          </div>

          <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex gap-3">
             <button 
                onClick={onClose}
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors py-2.5 rounded-xl font-bold text-sm shadow-sm"
             >
                <FileSpreadsheet size={18} />
                <span>Unduh Excel</span>
             </button>
             <button 
                onClick={onClose}
                className="flex-1 flex items-center justify-center gap-2 bg-rose-100 text-rose-800 hover:bg-rose-200 transition-colors py-2.5 rounded-xl font-bold text-sm shadow-sm"
             >
                <Download size={18} />
                <span>Unduh PDF</span>
             </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
