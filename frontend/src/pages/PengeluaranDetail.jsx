import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Download, Search, Link2, Calendar } from "lucide-react";
import { ExportModal } from "../components/ui/ExportModal";
import { ConnectWAModal } from "../components/ui/ConnectWAModal";
import { Card } from "../components/ui/Card";
import { mockGroups, dummyPengeluaranData } from "../data/mockData";
import { formatCurrency } from "../utils/formatters";
import { filterByTimeframe } from "../utils/filterByTimeframe";

export default function PengeluaranDetail() {
  const [isExportOpen, setExportOpen] = useState(false);
  const [isConnectOpen, setConnectOpen] = useState(false);
  const [timeframe, setTimeframe] = useState("1 Bulan");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  const group = mockGroups.find(g => g.type === "Pengeluaran") || mockGroups[1];

  // Apply timeframe filter to static dummy data
  const timeframedData = useMemo(
    () => filterByTimeframe(dummyPengeluaranData, timeframe),
    [timeframe]
  );

  const filteredData = useMemo(
    () => timeframedData.filter(d =>
      d.penjab.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.tujuan.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [timeframedData, searchTerm]
  );

  const paginatedData = filteredData.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  return (
    <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 10 }} className="space-y-6 pb-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 p-1">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary flex items-center gap-3">
             Pengeluaran
          </h2>
          <p className="text-sm font-medium text-rose-600 mt-1">Data Group: {group.name}</p>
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
      <ConnectWAModal isOpen={isConnectOpen} onClose={() => setConnectOpen(false)} context="pengeluaran" />

      <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
         <div className="flex flex-col sm:flex-row justify-between items-center p-4 border-b border-slate-100 bg-slate-50 gap-4">
            <h3 className="font-serif font-bold text-slate-800 text-lg">Catatan Pengeluaran</h3>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 font-medium">{filteredData.length} data ditemukan</span>
              <div className="relative w-full sm:w-72">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                 <input 
                   type="text" 
                   placeholder="Cari Penanggung Jawab / Tujuan..." 
                   value={searchTerm}
                   onChange={(e) => {setSearchTerm(e.target.value); setPage(1);}}
                   className="pl-9 pr-4 py-2 w-full text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                 />
              </div>
            </div>
         </div>
         
         <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  <th className="p-4 pl-6">Tanggal</th>
                  <th className="p-4">Penjab</th>
                  <th className="p-4 min-w-[150px]">Tujuan</th>
                  <th className="p-4 min-w-[200px]">Keterangan</th>
                  <th className="p-4 pr-6 text-right">Jumlah (Rp)</th>
                </tr>
              </thead>
              <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                {paginatedData.length === 0 ? (
                   <tr><td colSpan="5" className="p-8 text-center text-slate-400">Tidak ada data untuk rentang waktu ini.</td></tr>
                ) : paginatedData.map((trx, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="p-4 pl-6 text-slate-500 whitespace-nowrap">{trx.tanggal}</td>
                    <td className="p-4 whitespace-nowrap font-bold text-slate-800">{trx.penjab}</td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="bg-rose-50 text-rose-600 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider">{trx.tujuan}</span>
                    </td>
                    <td className="p-4 text-slate-500 line-clamp-2 sm:line-clamp-none">"{trx.keterangan}"</td>
                    <td className="p-4 pr-6 text-right font-bold text-rose-600 whitespace-nowrap">- {formatCurrency(trx.jumlah)}</td>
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

    </motion.div>
  );
}
