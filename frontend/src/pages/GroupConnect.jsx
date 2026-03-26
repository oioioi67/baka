import { useState } from "react";
import { motion } from "framer-motion";
import { Link2, ShieldCheck, Wallet, Activity, UserCheck } from "lucide-react";
import { Card } from "../components/ui/Card";
import { clsx } from "clsx";

export default function GroupConnect() {
  const [groupId, setGroupId] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const pillars = [
    { id: "Income", label: "Income (Donasi)", icon: Wallet, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-500", desc: "Catat uang masuk & donatur" },
    { id: "Expand", label: "Expand (Biaya)", icon: Activity, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-500", desc: "Catat pengeluaran operasional" },
    { id: "Absensi", label: "Absensi", icon: UserCheck, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-500", desc: "Log kehadiran staff/stand" }
  ];

  const handleSave = () => {
    if (!groupId || !selectedType) return;
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      setGroupId("");
      setSelectedType("");
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-xl mx-auto space-y-8"
    >
      <div className="text-center pt-6 pb-2">
        <h2 className="font-serif text-3xl text-primary font-bold mb-2">Connect Group</h2>
        <p className="text-sm text-slate-500 px-4">Tautkan WhatsApp Group yayasan ke sistem dan tentukan pilar klasifikasinya.</p>
      </div>

      <Card className="p-6 md:p-8 space-y-8 shadow-md">
        
        {/* Step 1: Input Limit */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs">1</span>
            WhatsApp Group Link / ID
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Link2 size={18} />
            </div>
            <input 
              type="text" 
              value={groupId}
              onChange={(e) => setGroupId(e.target.value)}
              placeholder="https://chat.whatsapp.com/... atau ID grup"
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 font-medium text-slate-800"
            />
          </div>
        </div>

        {/* Step 2: Pillar Selection */}
        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs">2</span>
            Pilih Tipe Klasifikasi (Pillar)
          </label>
          
          <div className="grid grid-cols-1 gap-3">
            {pillars.map(pillar => {
              const isSelected = selectedType === pillar.id;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setSelectedType(pillar.id)}
                  className={clsx(
                    "flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200",
                    isSelected ? `${pillar.bg} ${pillar.border} shadow-sm ring-4 ring-opacity-20` : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50",
                    isSelected && pillar.id === 'Income' && 'ring-emerald-500',
                    isSelected && pillar.id === 'Expand' && 'ring-rose-500',
                    isSelected && pillar.id === 'Absensi' && 'ring-blue-500'
                  )}
                >
                  <div className={clsx("p-3 rounded-lg flex-shrink-0", isSelected ? "bg-white shadow-sm" : pillar.bg)}>
                    <pillar.icon size={20} className={pillar.color} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800 text-base">{pillar.label}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{pillar.desc}</p>
                  </div>
                  <div className={clsx(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                    isSelected ? pillar.border + " bg-white" : "border-slate-300"
                  )}>
                    {isSelected && <div className={`w-2.5 h-2.5 rounded-full ${pillar.bg.replace('bg-', 'bg-').replace('50', '500')}`}></div>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-100">
          <button 
            disabled={!groupId || !selectedType || isSaving}
            onClick={handleSave}
            className="w-full py-4 bg-primary text-white rounded-xl font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary/95 focus:ring-4 focus:ring-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSaving ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : saveSuccess ? (
              <>
                <ShieldCheck size={18} />
                <span>Group Berhasil Disimpan!</span>
              </>
            ) : (
              <span>Simpan & Connect</span>
            )}
          </button>
        </div>

      </Card>
    </motion.div>
  );
}
