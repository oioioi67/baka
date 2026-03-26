import { useState } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Save, ShieldCheck, Zap } from "lucide-react";
import { Card } from "../components/ui/Card";
import { useStore } from "../store/useStore";

export default function Settings() {
  const { hakAmbilSettings, updateHakAmbilSettings, doubleCheck, setDoubleCheck } = useStore();
  
  const [formData, setFormData] = useState({
    intensif: hakAmbilSettings.intensif * 100,
    maaliyah: hakAmbilSettings.maaliyah * 100,
    thp: hakAmbilSettings.thp * 100,
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: Number(value) }));
  };

  const handleSave = () => {
    updateHakAmbilSettings({
      intensif: formData.intensif / 100,
      maaliyah: formData.maaliyah / 100,
      thp: formData.thp / 100,
      yayasan: (100 - formData.intensif) / 100
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl space-y-8"
    >
      <div className="flex items-center gap-3">
        <SettingsIcon className="text-primary w-8 h-8" />
        <div>
          <h2 className="font-serif text-3xl text-primary font-bold">Pengaturan</h2>
          <p className="text-sm font-medium text-slate-500 mt-1">Konfigurasi Sistem, Hak Ambil CS &amp; Verifikasi</p>
        </div>
      </div>

      {/* ── DOUBLE CHECK TOGGLE ── */}
      <Card className="p-6 md:p-8 shadow-sm border border-slate-200">
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {doubleCheck
                ? <ShieldCheck size={20} className="text-sky-500" />
                : <Zap size={20} className="text-amber-500" />
              }
              <h3 className="font-bold text-slate-800 text-lg">Mode Double Check</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-md">
              {doubleCheck
                ? <><strong className="text-sky-600">ON — Staging Aktif:</strong> Semua pesan WA masuk ke Inbox/Staging terlebih dahulu untuk diverifikasi manual sebelum dikalkulasi ke Dashboard &amp; Laporan.</>
                : <><strong className="text-amber-600">OFF — Bypass:</strong> Pesan WA langsung dikalkulasi ke Dashboard &amp; Tabel Grup secara <em>real-time</em> tanpa verifikasi manual.</>
              }
            </p>
          </div>

          {/* Toggle switch */}
          <button
            onClick={() => setDoubleCheck(!doubleCheck)}
            className={`relative flex-shrink-0 w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none ${
              doubleCheck ? 'bg-sky-500' : 'bg-slate-300'
            }`}
            aria-checked={doubleCheck}
            role="switch"
          >
            <span
              className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                doubleCheck ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className={`mt-4 px-4 py-3 rounded-xl text-xs font-medium border ${
          doubleCheck
            ? 'bg-sky-50 border-sky-100 text-sky-700'
            : 'bg-amber-50 border-amber-100 text-amber-700'
        }`}>
          {doubleCheck
            ? '✅ Status: Chat WA masuk Inbox untuk review sebelum tampil di Dashboard.'
            : '⚡ Status: Dashboard diperbarui langsung saat ada chat WA baru. Gunakan dengan hati-hati.'}
        </div>
      </Card>

      {/* ── HAK AMBIL CS SETTINGS ── */}
      <Card className="p-6 md:p-8 space-y-6 shadow-sm border border-slate-200">
        <div className="border-b border-slate-100 pb-4 mb-6">
           <h3 className="font-bold text-slate-800 text-lg">Skema Pembagian Hak Ambil CS</h3>
           <p className="text-xs text-slate-500 mt-1">Persentase yang diatur akan memengaruhi tabel kalkulasi otomatis di semua data pemasukan.</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-sm font-bold text-slate-800 flex justify-between">
               <span>Porsi Intensif (CS)</span>
               <span className="text-emerald-600 font-mono">{formData.intensif}%</span>
            </label>
            <p className="text-xs text-slate-500 mb-2 mt-0.5">Persentase hak CS / Duta yang diambil dari Total Omzet.</p>
            <input 
              type="range" 
              name="intensif"
              min="0" max="100" 
              value={formData.intensif}
              onChange={handleChange}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
               <span>Porsi Yayasan: {100 - formData.intensif}%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
             <div>
                <label className="text-xs font-bold text-slate-800 mb-1 flex justify-between">
                   <span>Ma'aliyah</span>
                   <span className="text-orange-500 font-mono">{formData.maaliyah}%</span>
                </label>
                <p className="text-[10px] text-slate-500 mb-2 leading-tight">Potongan wajib dari porsi Intensif.</p>
                <input 
                  type="range" 
                  name="maaliyah"
                  min="0" max="100" 
                  value={formData.maaliyah}
                  onChange={(e) => {
                     const val = Number(e.target.value);
                     setFormData(prev => ({ ...prev, maaliyah: val, thp: 100 - val }));
                  }}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
             </div>
             
             <div>
                <label className="text-xs font-bold text-slate-800 mb-1 flex justify-between">
                   <span>THP (Take Home Pay)</span>
                   <span className="text-blue-500 font-mono">{formData.thp}%</span>
                </label>
                <p className="text-[10px] text-slate-500 mb-2 leading-tight">Sisa bersih yang diterima CS.</p>
                <input 
                  type="range" 
                  name="thp"
                  min="0" max="100" 
                  value={formData.thp}
                  onChange={(e) => {
                     const val = Number(e.target.value);
                     setFormData(prev => ({ ...prev, thp: val, maaliyah: 100 - val }));
                  }}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
             </div>
          </div>
        </div>

        <div className="pt-4 mt-2">
          <button 
            onClick={handleSave}
            className="w-full sm:w-auto py-2.5 px-6 bg-primary text-white rounded-xl font-bold text-sm shadow-md hover:bg-primary/90 flex items-center justify-center gap-2"
          >
            {isSaved ? <span className="text-emerald-300">Berhasil Disimpan!</span> : <><Save size={16} /> Simpan Pengaturan</>}
          </button>
        </div>
      </Card>
      
    </motion.div>
  );
}
