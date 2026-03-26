import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { TrendingDown, Link2, PlusCircle, Sparkles } from "lucide-react";
import { Card } from "../components/ui/Card";
import { ConnectWAModal } from "../components/ui/ConnectWAModal";
import { mockGroups } from "../data/mockData";
import { formatCurrency } from "../utils/formatters";
import { useStore } from "../store/useStore";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const BADGE_COLORS = {
  "Track Pengeluaran": "bg-rose-100 text-rose-700",
};

export default function PengeluaranIndex() {
  const navigate = useNavigate();
  const { globalTimeframe } = useStore();
  const [isConnectOpen, setConnectOpen] = useState(false);

  const groups = mockGroups.filter(g => g.type === "Pengeluaran");

  const groupMeta = [
    { total: 82400000, trend: 8,  badge: "Track Pengeluaran" },
    { total: 38000000, trend: -5, badge: "Track Pengeluaran" },
  ];

  const tooltipStyle = {
    borderRadius: '8px', border: 'none', backgroundColor: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '8px', fontSize: '11px', fontWeight: 'bold',
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
            <TrendingDown size={28} className="text-rose-500" /> Pengeluaran
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            {groups.length} Grup WA Terhubung · Data: {globalTimeframe}
          </p>
        </div>
        <button
          onClick={() => setConnectOpen(true)}
          className="flex items-center gap-2 bg-primary text-white font-bold py-2.5 px-5 rounded-xl shadow-sm hover:bg-primary/90 transition-all"
        >
          <PlusCircle size={18} /> Connect Grup Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {groups.map((group, i) => {
          const meta = groupMeta[i % groupMeta.length];
          const isPositive = meta.trend >= 0;
          return (
            <motion.div
              key={group.id}
              whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.1)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={() => navigate(`/pengeluaran/${group.id}`)}
              className="cursor-pointer"
            >
              <Card className="p-6 border border-slate-200 hover:border-rose-300 transition-colors overflow-hidden relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 min-w-0 mr-2">
                    <h3 className="font-serif font-bold text-slate-800 text-base leading-snug truncate">{group.name}</h3>
                    <span className={`mt-1.5 inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full ${BADGE_COLORS[meta.badge] || 'bg-slate-100 text-slate-600'}`}>
                      {meta.badge}
                    </span>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <TrendingDown size={16} className="text-rose-600" />
                  </div>
                </div>

                <div className="h-16 w-full mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={group.barData}>
                      <Line type="monotone" dataKey="val" stroke="#f43f5e" strokeWidth={2} dot={false} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => `Rp ${formatCurrency(v)}`} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Total Biaya ({globalTimeframe})</p>
                    <p className="text-lg font-serif font-bold text-rose-700 font-mono-numbers">
                      Rp {formatCurrency(meta.total)}
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                    isPositive ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {isPositive ? '▲' : '▼'} {Math.abs(meta.trend)}% minggu ini
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-[10px] text-amber-600 font-bold">
                  <Sparkles size={11} /> AI Score: {group.aiScore}
                </div>
              </Card>
            </motion.div>
          );
        })}

        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={() => setConnectOpen(true)}
          className="cursor-pointer"
        >
          <Card className="p-6 border-2 border-dashed border-slate-200 hover:border-primary/40 transition-colors flex flex-col items-center justify-center min-h-[220px] text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
              <Link2 size={22} className="text-slate-400" />
            </div>
            <p className="font-bold text-slate-600 mb-1">Tambah Grup Baru</p>
            <p className="text-xs text-slate-400">Hubungkan grup WhatsApp pengeluaran Anda</p>
          </Card>
        </motion.div>
      </div>

      <ConnectWAModal isOpen={isConnectOpen} onClose={() => setConnectOpen(false)} context="pengeluaran" />
    </motion.div>
  );
}
