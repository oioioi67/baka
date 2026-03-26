import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Download, Search, Link2, Calendar } from "lucide-react";
import { ExportModal } from "../components/ui/ExportModal";
import { ConnectWAModal } from "../components/ui/ConnectWAModal";
import { Card } from "../components/ui/Card";
import { mockGroups, dummyTelemarketingData } from "../data/mockData";
import { useStore } from "../store/useStore";
import { formatCurrency } from "../utils/formatters";
import { filterByTimeframe } from "../utils/filterByTimeframe";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";

const COLORS = ['#10b981', '#f59e0b', '#3b82f6'];

export default function PemasukanDetail() {
  const { hakAmbilSettings } = useStore();
  const [activeTab, setActiveTab] = useState("RANGKUMAN");
  const [isExportOpen, setExportOpen] = useState(false);
  const [isConnectOpen, setConnectOpen] = useState(false);
  const [timeframe, setTimeframe] = useState("1 Bulan");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  
  // Assume mock group is Telemarketing type
  const isTelemarketing = true;

  // Use the predefined 'Donasi Yatim 2026' as our Pemasukan mock
  const group = mockGroups.find(g => g.type === "Pemasukan") || mockGroups[0];

  // Apply timeframe filter to static dummy data
  const timeframedData = useMemo(
    () => filterByTimeframe(dummyTelemarketingData, timeframe),
    [timeframe]
  );

  const filteredData = useMemo(
    () => timeframedData.filter(d =>
      d.cs.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.donatur.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [timeframedData, searchTerm]
  );

  const paginatedData = filteredData.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  // Tab 2: Hak Ambil CS/Duta Calculation
  const aggregations = useMemo(() => {
    const map = {};
    timeframedData.forEach(d => {
      if(!map[d.cs]) map[d.cs] = { omzet: 0, trxCount: 0 };
      map[d.cs].omzet += d.jumlah;
      map[d.cs].trxCount += 1;
    });
    
    let totalOmzet = 0;
    let totalIntensif = 0;
    let totalMaaliyah = 0;
    let totalTHP = 0;
    let totalYayasan = 0;
    let totalTrx = 0;
    
    const results = Object.keys(map).map(staff => {
      const omzet = map[staff].omzet;
      const trxCount = map[staff].trxCount;
      const intensif = omzet * hakAmbilSettings.intensif;
      const maaliyah = intensif * hakAmbilSettings.maaliyah;
      const thp = intensif * hakAmbilSettings.thp;
      const yayasan = omzet * hakAmbilSettings.yayasan;
      const sumTransferAdmin = maaliyah + thp;
      
      totalOmzet += omzet;
      totalIntensif += intensif;
      totalMaaliyah += maaliyah;
      totalTHP += thp;
      totalYayasan += yayasan;
      totalTrx += trxCount;
      
      return { staff, omzet, intensif, maaliyah, thp, yayasan, trxCount, sum: sumTransferAdmin };
    });
    
    return { 
      list: results, 
      grandTotal: { omzet: totalOmzet, intensif: totalIntensif, maaliyah: totalMaaliyah, thp: totalTHP, yayasan: totalYayasan, trxCount: totalTrx, sum: totalMaaliyah + totalTHP } 
    };
  }, [timeframedData, hakAmbilSettings]);

  // Tab 3: Klasifikasi Bank
  const bankDataMap = useMemo(() => {
    const map = {};
    timeframedData.forEach(d => {
      if(!map[d.bank]) map[d.bank] = { trx: 0, nominal: 0 };
      map[d.bank].trx += 1;
      map[d.bank].nominal += d.jumlah;
    });
    return Object.keys(map).map(k => ({ name: k, ...map[k] }));
  }, [timeframedData]);

  return (
    <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 10 }} className="space-y-6 pb-8">
      
      {/* Header and Export Modal Request */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 p-1">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary">Pemasukan</h2>
          <p className="text-sm font-medium text-emerald-600 mt-1">Data Group: {group.name}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Rentang Waktu Control */}
          <div className="flex items-center gap-2 bg-white px-2 py-2 rounded-xl border border-slate-200 shadow-sm w-full sm:w-auto justify-center sm:justify-start">
            <Calendar size={16} className="text-slate-400 ml-2" />
            <select 
              value={timeframe}
              onChange={(e) => { setTimeframe(e.target.value); setPage(1); }}
              aria-label="Rentang Waktu"
              className="appearance-none bg-transparent text-slate-700 text-sm font-bold pl-2 pr-8 py-0.5 focus:outline-none cursor-pointer"
            >
              <option value="1 Hari">1 Hari</option>
              <option value="7 Hari">7 Hari</option>
              <option value="1 Bulan">1 Bulan</option>
              <option value="6 Bulan">6 Bulan</option>
              <option value="Semua">Semua</option>
            </select>
          </div>

          <button 
             onClick={() => setConnectOpen(true)}
             className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold py-2.5 px-4 rounded-xl shadow-sm flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
          >
            <Link2 size={18} className="text-primary" /> Connect WA
          </button>

          <button 
             onClick={() => setExportOpen(true)}
             className="bg-primary hover:bg-primary/90 text-white font-bold py-2.5 px-5 rounded-xl shadow-sm flex items-center gap-2 transition-all w-full sm:w-auto justify-center"
          >
            <Download size={18} /> Download Laporan
          </button>
        </div>
      </div>

      <ExportModal isOpen={isExportOpen} onClose={() => setExportOpen(false)} groupName={group.name} />
      <ConnectWAModal isOpen={isConnectOpen} onClose={() => setConnectOpen(false)} context="pemasukan" />

      {/* TABS Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 overflow-x-auto">
         {['RANGKUMAN', 'HAK AMBIL CS', 'KLASIFIKASI BANK', isTelemarketing ? 'DATA DONATUR' : null].filter(Boolean).map(tab => (
            <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`py-3 px-6 text-xs font-bold whitespace-nowrap uppercase tracking-wider transition-all border-b-2 ${
                  activeTab === tab 
                     ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400' 
                     : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
               }`}
            >
               {tab}
            </button>
         ))}
      </div>

      {/* TAB CONTENT: RANGKUMAN */}
      {activeTab === 'RANGKUMAN' && (
        <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
           <div className="flex flex-col sm:flex-row justify-between items-center p-4 border-b border-slate-100 bg-slate-50 gap-4">
              <div className="relative w-full sm:w-64">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                 <input 
                   type="text" 
                   placeholder="Cari CS / Donatur..." 
                   value={searchTerm}
                   onChange={(e) => {setSearchTerm(e.target.value); setPage(1);}}
                   className="pl-9 pr-4 py-2 w-full text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                 />
              </div>
              <span className="text-xs text-slate-400 font-medium">{filteredData.length} data ditemukan</span>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    <th className="p-4 pl-6">Tanggal</th>
                    <th className="p-4">CS / Duta</th>
                    <th className="p-4">Donatur</th>
                    <th className="p-4">Bank</th>
                    <th className="p-4 min-w-[200px]">Keterangan</th>
                    <th className="p-4 pr-6 text-right">Jumlah (Rp)</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                  {paginatedData.length === 0 ? (
                    <tr><td colSpan="6" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                  ) : paginatedData.map((trx, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-4 pl-6 text-slate-500 whitespace-nowrap">{trx.tanggal}</td>
                      <td className="p-4 whitespace-nowrap text-emerald-700">{trx.cs}</td>
                      <td className="p-4 whitespace-nowrap">{trx.donatur}</td>
                      <td className="p-4 whitespace-nowrap">
                        <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider">{trx.bank}</span>
                      </td>
                      <td className="p-4 text-slate-500 line-clamp-1">"{trx.keterangan}"</td>
                      <td className="p-4 pr-6 text-right font-bold text-emerald-600 whitespace-nowrap">{formatCurrency(trx.jumlah)}</td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
           
           {/* Pagination */}
           <div className="p-4 border-t border-slate-100 flex justify-between items-center bg-slate-50">
              <span className="text-xs text-slate-500 font-medium">Halaman {page} dari {totalPages || 1}</span>
              <div className="flex gap-2">
                 <button disabled={page === 1} onClick={() => setPage(page-1)} className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold disabled:opacity-50 text-slate-600 hover:bg-slate-100">Prev</button>
                 <button disabled={page === totalPages || totalPages === 0} onClick={() => setPage(page+1)} className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold disabled:opacity-50 text-slate-600 hover:bg-slate-100">Next</button>
              </div>
           </div>
        </Card>
      )}

      {/* TAB CONTENT: HAK AMBIL CS */}
      {activeTab === 'HAK AMBIL CS' && (
        <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
           <div className="p-5 border-b border-slate-100 bg-slate-50">
              <h3 className="font-serif font-bold text-slate-800 text-lg">Kalkulasi Engine: Distribusi Dana</h3>
              <p className="text-xs text-slate-500 mt-1">Rule berjalan otomatis berdasar setting: Intensif {hakAmbilSettings.intensif*100}%, Ma'aliyah {hakAmbilSettings.maaliyah*100}%, THP {hakAmbilSettings.thp*100}%, Yayasan {hakAmbilSettings.yayasan*100}%. Data: Rentang <strong>{timeframe}</strong>.</p>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                     <th className="p-4 pl-6 text-left">Nama Duta</th>
                     <th className="p-4 border-l border-slate-100">Omzet Total</th>
                     <th className="p-4 border-l border-slate-100">Intensif ({hakAmbilSettings.intensif*100}%)</th>
                     <th className="p-4 text-orange-600">Ma'aliyah ({hakAmbilSettings.maaliyah*100}%)</th>
                     <th className="p-4 text-emerald-600">THP ({hakAmbilSettings.thp*100}%)</th>
                     <th className="p-4 border-l border-slate-100 text-purple-600">Yayasan ({hakAmbilSettings.yayasan*100}%)</th>
                     <th className="p-4 pr-6 text-center border-l border-slate-100">Total Resi (Trx)</th>
                   </tr>
                 </thead>
                 <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                   {aggregations.list.length === 0 ? (
                     <tr><td colSpan="7" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                   ) : aggregations.list.map(ag => (
                     <tr key={ag.staff} className="hover:bg-slate-50">
                       <td className="p-4 pl-6 text-left font-bold text-slate-800">{ag.staff}</td>
                       <td className="p-4 border-l border-slate-100">{formatCurrency(ag.omzet)}</td>
                       <td className="p-4 border-l border-slate-100 text-slate-500">{formatCurrency(ag.intensif)}</td>
                       <td className="p-4 text-orange-600">{formatCurrency(ag.maaliyah)}</td>
                       <td className="p-4 text-emerald-600 font-bold">{formatCurrency(ag.thp)}</td>
                       <td className="p-4 border-l border-slate-100 text-purple-600 font-bold bg-purple-50/30">{formatCurrency(ag.yayasan)}</td>
                       <td className="p-4 pr-6 text-center border-l border-slate-100 text-slate-400">{ag.trxCount}x</td>
                     </tr>
                   ))}
                   {/* Grand Total Row */}
                   {aggregations.list.length > 0 && (
                     <tr className="bg-slate-800 text-white font-bold">
                        <td className="p-4 pl-6 text-left">GRAND TOTAL</td>
                        <td className="p-4 border-l border-slate-700 text-emerald-400">{formatCurrency(aggregations.grandTotal.omzet)}</td>
                        <td className="p-4 border-l border-slate-700">{formatCurrency(aggregations.grandTotal.intensif)}</td>
                        <td className="p-4 text-orange-400">{formatCurrency(aggregations.grandTotal.maaliyah)}</td>
                        <td className="p-4 text-emerald-400">{formatCurrency(aggregations.grandTotal.thp)}</td>
                        <td className="p-4 border-l border-slate-700 text-purple-400">{formatCurrency(aggregations.grandTotal.yayasan)}</td>
                        <td className="p-4 pr-6 text-center border-l border-slate-700 text-slate-400">{aggregations.grandTotal.trxCount}x</td>
                     </tr>
                   )}
                </tbody>
             </table>
           </div>
        </Card>
      )}

      {/* TAB CONTENT: KLASIFIKASI BANK */}
      {activeTab === 'KLASIFIKASI BANK' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <Card className="col-span-1 lg:col-span-2 p-0 overflow-hidden shadow-sm border border-slate-200">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    <th className="p-4 pl-6">Nama Bank / Payment</th>
                    <th className="p-4 text-center">Total Transaksi</th>
                    <th className="p-4 pr-6 text-right">Total Nominal</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                  {bankDataMap.length === 0 ? (
                    <tr><td colSpan="3" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                  ) : bankDataMap.map(bank => (
                    <tr key={bank.name} className="hover:bg-slate-50">
                      <td className="p-4 pl-6 font-bold text-slate-800">{bank.name}</td>
                      <td className="p-4 text-center text-slate-500">{bank.trx}x</td>
                      <td className="p-4 pr-6 text-right font-bold text-emerald-600">{formatCurrency(bank.nominal)}</td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </Card>

           <Card className="p-6 flex flex-col items-center justify-center border border-slate-200 shadow-sm">
              <h3 className="font-serif font-bold text-slate-800 text-sm mb-4">Distribusi Bank</h3>
              <div className="h-48 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie data={bankDataMap.map(b => ({name: b.name, value: b.nominal}))} innerRadius={40} outerRadius={80} paddingAngle={4} dataKey="value">
                        {bankDataMap.map((_, i) => <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />)}
                     </Pie>
                     <RechartsTooltip formatter={(val) => `Rp ${formatCurrency(val)}`} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                   </PieChart>
                 </ResponsiveContainer>
              </div>
           </Card>
        </div>
      )}

      {/* TAB CONTENT: DATA DONATUR */}
      {activeTab === 'DATA DONATUR' && (
        <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
           <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-serif font-bold text-slate-800 text-lg">Mapping Donatur 1 to 1</h3>
              <p className="text-xs text-slate-500 mt-1">Daftar unik donatur yang dilayani oleh setiap CS.</p>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    <th className="p-4 pl-6">Nama Donatur</th>
                    <th className="p-4">CS Yang Menangani</th>
                    <th className="p-4 text-right pr-6">Total Transaksi Selesai</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                  {Array.from(new Set(timeframedData.map(d => d.donatur))).map((donorName, i) => {
                     const donorTrxs = timeframedData.filter(d => d.donatur === donorName);
                     const primaryCS = donorTrxs[0].cs;
                     return (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="p-4 pl-6 font-bold text-slate-800">{donorName}</td>
                          <td className="p-4"><span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-xs font-bold">{primaryCS}</span></td>
                          <td className="p-4 text-right pr-6 font-bold text-emerald-600">{donorTrxs.length}x</td>
                        </tr>
                     )
                  })}
                  {timeframedData.length === 0 && (
                    <tr><td colSpan="3" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                  )}
                </tbody>
             </table>
           </div>
        </Card>
      )}

    </motion.div>
  );
}
