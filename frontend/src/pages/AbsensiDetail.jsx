import { useState, useMemo } from "react";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ChevronDown, ChevronRight, Link2, Calendar, Users, Clock } from "lucide-react";
import { ExportModal } from "../components/ui/ExportModal";
import { ConnectWAModal } from "../components/ui/ConnectWAModal";
import { Card } from "../components/ui/Card";
import { mockGroups, dummyAbsensiData, dummyRekapDonaturData } from "../data/mockData";
import { filterByTimeframe } from "../utils/filterByTimeframe";

export default function AbsensiDetail() {
  const [isExportOpen, setExportOpen] = useState(false);
  const [isConnectOpen, setConnectOpen] = useState(false);
  const [timeframe, setTimeframe] = useState("1 Bulan");
  const [page, setPage] = useState(1);
  const [expandedStaff, setExpandedStaff] = useState(null);
  const [expandedDonatur, setExpandedDonatur] = useState(null);
  const rowsPerPage = 12;

  // Tabs based on group type — default: Absen Duta
  const [activeView, setActiveView] = useState("ABSEN DUTA"); // 'ABSEN DUTA' | 'REKAP DONATUR'
  const [activeTab, setActiveTab] = useState("RANGKUMAN LOG");

  const handleViewChange = (view) => {
    setActiveView(view);
    setActiveTab(view === "ABSEN DUTA" ? "RANGKUMAN LOG" : "RIWAYAT INTERAKSI");
    setPage(1);
    setExpandedStaff(null);
    setExpandedDonatur(null);
  };

  const group = mockGroups.find(g => g.type === "Absensi") || mockGroups[2];

  // ─── ABSEN DUTA data ───────────────────────────────────────────────────────
  const filteredAbsensi = useMemo(
    () => filterByTimeframe(dummyAbsensiData, timeframe),
    [timeframe]
  );

  const paginatedAbsensi = filteredAbsensi.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPagesAbsensi = Math.ceil(filteredAbsensi.length / rowsPerPage);

  const staffProfile = useMemo(() => {
    const map = {};
    filteredAbsensi.forEach(d => {
      if (!map[d.duta]) map[d.duta] = { totalHadir: 0, totalIzin: 0, history: [] };
      if (d.status === 'Hadir') map[d.duta].totalHadir++;
      else map[d.duta].totalIzin++;
      map[d.duta].history.push(d);
    });
    return Object.keys(map).map(duta => ({
      name: duta,
      ...map[duta],
      history: map[duta].history.slice().sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)),
    }));
  }, [filteredAbsensi]);

  // ─── REKAP DONATUR data ────────────────────────────────────────────────────
  // Filter by checking if any riwayat entry falls within timeframe
  const filteredRekapDonatur = useMemo(() => {
    return dummyRekapDonaturData.filter(item => {
      const latestInteraction = item.riwayat[item.riwayat.length - 1];
      const filtered = filterByTimeframe([{ tanggal: latestInteraction.tanggal }], timeframe);
      return filtered.length > 0;
    });
  }, [timeframe]);

  const totalPagesRekap = Math.ceil(filteredRekapDonatur.length / rowsPerPage);
  const paginatedRekap = filteredRekapDonatur.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const toggleExpand = (name) => setExpandedStaff(expandedStaff === name ? null : name);
  const toggleExpandDonatur = (key) => setExpandedDonatur(expandedDonatur === key ? null : key);

  const tabsToRender = activeView === "ABSEN DUTA"
    ? ['RANGKUMAN LOG', 'PROFIL DUTA']
    : ['RIWAYAT INTERAKSI', 'PROFIL SUCCESS RATE'];

  const totalPagesActive = activeView === "ABSEN DUTA" ? totalPagesAbsensi : totalPagesRekap;

  return (
    <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 10 }} className="space-y-6 pb-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 p-1">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary flex items-center gap-3">
            {activeView === "ABSEN DUTA" ? "Absensi Relawan/Staff" : "Rekap Donatur"}
          </h2>
          <p className="text-sm font-medium text-blue-600 mt-1">Data Group: {group.name}</p>
        </div>

        {/* View Switcher (Grid Card style, not Swap Type button) */}
        <div className="flex gap-2">
          {["ABSEN DUTA", "REKAP DONATUR"].map(view => (
            <button
              key={view}
              onClick={() => handleViewChange(view)}
              className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all ${
                activeView === view
                  ? "bg-blue-600 text-white border-blue-600 shadow"
                  : "bg-white text-slate-500 border-slate-200 hover:border-blue-300"
              }`}
            >
              {view === "ABSEN DUTA" ? <><Users size={12} className="inline mr-1" />Absen Duta</> : "Rekap Donatur"}
            </button>
          ))}
        </div>
      </div>

      {/* Actions row */}
      <div className="flex flex-col sm:flex-row items-center gap-3 justify-end">
        {/* Rentang Waktu Control */}
        <div className="flex items-center gap-2 bg-white px-2 py-2 rounded-xl border border-slate-200 shadow-sm">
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
           className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold py-2.5 px-4 rounded-xl shadow-sm flex items-center gap-2 transition-all"
        >
          <Link2 size={18} className="text-primary" /> Connect WA
        </button>

        <button 
           onClick={() => setExportOpen(true)}
           className="bg-primary hover:bg-primary/90 text-white font-bold py-2.5 px-5 rounded-xl shadow-sm flex items-center gap-2 transition-all"
        >
          <Download size={18} /> Download Laporan
        </button>
      </div>

      <ExportModal isOpen={isExportOpen} onClose={() => setExportOpen(false)} groupName={group.name} />
      <ConnectWAModal isOpen={isConnectOpen} onClose={() => setConnectOpen(false)} context="absensi" />

      {/* TABS Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 w-full">
         {tabsToRender.map(tab => (
            <button
               key={tab}
               onClick={() => { setActiveTab(tab); setPage(1); }}
               className={`py-3 px-6 text-xs font-bold whitespace-nowrap uppercase tracking-wider transition-all border-b-2 ${
                  activeTab === tab 
                     ? 'border-blue-500 text-blue-600 dark:text-blue-400' 
                     : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
               }`}
            >
               {tab}
            </button>
         ))}
      </div>

      {/* ── ABSEN DUTA: RANGKUMAN LOG ── */}
      {activeTab === 'RANGKUMAN LOG' && (
        <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    <th className="p-4 pl-6">Tanggal</th>
                    <th className="p-4">Duta / Staff</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 min-w-[150px]">Lokasi</th>
                    <th className="p-4 min-w-[200px]">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                  {paginatedAbsensi.length === 0 ? (
                    <tr><td colSpan="5" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                  ) : paginatedAbsensi.map((trx, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-4 pl-6 text-slate-500 whitespace-nowrap">{trx.tanggal}</td>
                      <td className="p-4 whitespace-nowrap font-bold text-slate-800">{trx.duta}</td>
                      <td className="p-4 text-center whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded text-[10px] font-bold tracking-wider ${
                           trx.status === 'Hadir' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                           {trx.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap">{trx.lokasi}</td>
                      <td className="p-4 text-slate-500 line-clamp-1">"{trx.keterangan}"</td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </Card>
      )}

      {/* ── ABSEN DUTA: PROFIL DUTA ── */}
      {activeTab === 'PROFIL DUTA' && (
        <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    <th className="w-10"></th>
                    <th className="p-4 pl-2">Nama Duta</th>
                    <th className="p-4 text-center text-emerald-600">Total Hadir</th>
                    <th className="p-4 text-center text-amber-600">Total Izin</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                  {staffProfile.length === 0 ? (
                    <tr><td colSpan="4" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                  ) : staffProfile.map(staff => (
                    <React.Fragment key={staff.name}>
                       <tr 
                          onClick={() => toggleExpand(staff.name)}
                          className={`hover:bg-blue-50/50 cursor-pointer transition-colors ${expandedStaff === staff.name ? 'bg-slate-50' : ''}`}
                       >
                         <td className="p-4 text-center text-slate-400">
                           {expandedStaff === staff.name ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                         </td>
                         <td className="p-4 pl-2 font-bold text-slate-800 text-base">{staff.name}</td>
                         <td className="p-4 text-center font-bold text-emerald-600 text-lg">{staff.totalHadir}</td>
                         <td className="p-4 text-center font-bold text-amber-600 text-lg">{staff.totalIzin}</td>
                       </tr>
                       
                       <AnimatePresence>
                         {expandedStaff === staff.name && (
                           <motion.tr
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="bg-slate-50/50"
                           >
                              <td colSpan={4} className="p-0">
                                 <div className="px-12 py-4 border-l-4 border-blue-500 m-4 rounded bg-white shadow-sm">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Histori Absensi</h4>
                                    <table className="w-full text-left border-collapse">
                                      <thead>
                                         <tr className="border-b border-slate-100 text-[10px] uppercase text-slate-400">
                                            <th className="pb-2 min-w-[110px]">Tanggal</th>
                                            <th className="pb-2">Status</th>
                                            <th className="pb-2">Lokasi</th>
                                            <th className="pb-2">Keterangan</th>
                                         </tr>
                                      </thead>
                                      <tbody className="font-mono-numbers text-xs">
                                         {staff.history.map((h, hi) => (
                                            <tr key={hi} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                                               <td className="py-2 text-slate-500">{h.tanggal}</td>
                                               <td className="py-2">
                                                 <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                                   h.status === 'Hadir' ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'
                                                 }`}>
                                                    {h.status.toUpperCase()}
                                                 </span>
                                               </td>
                                               <td className="py-2 text-slate-600">{h.lokasi}</td>
                                               <td className="py-2 text-slate-500 italic">"{h.keterangan}"</td>
                                            </tr>
                                         ))}
                                      </tbody>
                                    </table>
                                 </div>
                              </td>
                           </motion.tr>
                         )}
                       </AnimatePresence>
                    </React.Fragment>
                  ))}
                </tbody>
             </table>
        </Card>
      )}

      {/* ── REKAP DONATUR: RIWAYAT INTERAKSI ── */}
      {activeTab === 'RIWAYAT INTERAKSI' && (
        <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    <th className="p-4 pl-6">Donatur</th>
                    <th className="p-4">CS</th>
                    <th className="p-4">No. WA</th>
                    <th className="p-4">Keberhasilan</th>
                    <th className="p-4 text-center pr-6">Total Transfer</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                  {paginatedRekap.length === 0 ? (
                    <tr><td colSpan="5" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                  ) : paginatedRekap.map((item, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-4 pl-6 font-bold text-slate-800">{item.donatur}</td>
                      <td className="p-4 text-blue-700 font-bold">{item.cs}</td>
                      <td className="p-4 text-slate-500">{item.noWA}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded text-[10px] font-bold tracking-wider ${
                          parseFloat(item.keberhasilan) >= 50 ? 'bg-emerald-100 text-emerald-700' :
                          parseFloat(item.keberhasilan) > 0  ? 'bg-amber-100 text-amber-700' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {item.keberhasilan}
                        </span>
                      </td>
                      <td className="p-4 text-center pr-6 font-bold text-emerald-600">{item.totalTransfer}</td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </Card>
      )}

      {/* ── REKAP DONATUR: PROFIL SUCCESS RATE ── */}
      {activeTab === 'PROFIL SUCCESS RATE' && (
        <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-serif font-bold text-slate-800 text-lg">Profil Success Rate Donatur</h3>
            <p className="text-xs text-slate-500 mt-1">Klik nama donatur untuk melihat histori interaksi kronologis. Rentang Waktu: <strong>{timeframe}</strong>.</p>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                <th className="w-10"></th>
                <th className="p-4 pl-2">CS</th>
                <th className="p-4">Donatur</th>
                <th className="p-4">No. WA</th>
                <th className="p-4 text-center text-blue-600">Keberhasilan</th>
                <th className="p-4 text-center text-emerald-600 pr-6">Jml Transfer</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
              {filteredRekapDonatur.length === 0 ? (
                <tr><td colSpan="6" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
              ) : filteredRekapDonatur.map((item, i) => {
                const expandKey = `${item.cs}_${item.donatur}_${i}`;
                const isExpanded = expandedDonatur === expandKey;
                return (
                  <React.Fragment key={expandKey}>
                    <tr
                      onClick={() => toggleExpandDonatur(expandKey)}
                      className={`hover:bg-blue-50/50 cursor-pointer transition-colors ${isExpanded ? 'bg-slate-50' : ''}`}
                    >
                      <td className="p-4 text-center text-slate-400">
                        {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </td>
                      <td className="p-4 pl-2 font-bold text-blue-700">{item.cs}</td>
                      <td className="p-4 text-slate-800 font-semibold">{item.donatur}</td>
                      <td className="p-4 text-slate-500">{item.noWA}</td>
                      <td className="p-4 text-center">
                        <span className={`font-bold px-2 py-0.5 rounded-full text-xs ${
                          parseFloat(item.keberhasilan) >= 50 ? 'bg-emerald-100 text-emerald-700' :
                          parseFloat(item.keberhasilan) > 0  ? 'bg-amber-100 text-amber-700' :
                          'bg-rose-100 text-rose-700'
                        }`}>{item.keberhasilan}</span>
                      </td>
                      <td className="p-4 text-center font-bold text-emerald-600 text-lg pr-6">{item.totalTransfer}</td>
                    </tr>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.tr
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="bg-slate-50/60"
                        >
                          <td colSpan={6} className="p-0">
                            <div className="mx-8 my-4 border-l-4 border-blue-400 pl-4 pr-4 py-3 bg-white rounded-r-xl shadow-sm">
                              <div className="flex items-center gap-2 mb-3">
                                <Clock size={13} className="text-blue-500" />
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Histori Interaksi Kronologis</h4>
                              </div>
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="border-b border-slate-100 text-[10px] uppercase text-slate-400 font-bold">
                                    <th className="pb-2 min-w-[110px]">Tanggal</th>
                                    <th className="pb-2 min-w-[150px]">Status</th>
                                    <th className="pb-2">Respon / Nominal</th>
                                  </tr>
                                </thead>
                                <tbody className="text-xs divide-y divide-slate-50">
                                  {item.riwayat.map((h, hi) => (
                                    <tr key={hi} className="hover:bg-slate-50 transition-colors">
                                      <td className="py-2 text-slate-500 pr-4">{h.tanggal}</td>
                                      <td className="py-2 font-semibold">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                          h.respon === 'Transfer'
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-sky-100 text-sky-700'
                                        }`}>{h.status}</span>
                                      </td>
                                      <td className="py-2">
                                        {h.nominal ? (
                                          <span className="font-bold text-emerald-600">
                                            Nominal: Rp {h.nominal.toLocaleString('id-ID')}
                                          </span>
                                        ) : (
                                          <span className={`font-medium ${
                                            h.respon?.includes('Dibalas') && !h.respon?.includes('Tidak') ? 'text-blue-600' : 'text-slate-400'
                                          }`}>{h.respon}</span>
                                        )}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </motion.tr>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      {/* Master Pagination */}
      <Card className="p-0 mt-4 shadow-sm border border-slate-200">
          <div className="p-4 flex justify-between items-center bg-white">
             <span className="text-xs text-slate-500 font-medium">Halaman {page} dari {totalPagesActive || 1}</span>
             <div className="flex gap-2">
                <button disabled={page === 1} onClick={() => setPage(page-1)} className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold disabled:opacity-50 text-slate-600 hover:bg-slate-100">Prev</button>
                <button disabled={page === totalPagesActive || totalPagesActive === 0} onClick={() => setPage(page+1)} className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold disabled:opacity-50 text-slate-600 hover:bg-slate-100">Next</button>
             </div>
          </div>
      </Card>

    </motion.div>
  );
}
