import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Edit2, Save, Trash2, Inbox as InboxIcon } from "lucide-react";
import { Card } from "../components/ui/Card";
import { formatCurrency } from "../utils/formatters";

export default function Inbox() {
  const [pendingData, setPendingData] = useState([
    {
      id: 1,
      source: "WA Donasi Yatim",
      rawText: "Transfer dari hamba allah 500rb via bca",
      parsed: {
        date: new Date().toLocaleDateString('id-ID'),
        staff: "Bot AI",
        category: "Pemasukan",
        desc: "Donasi Hamba Allah",
        amount: 500000
      },
      editedFields: {}
    },
    {
      id: 2,
      source: "WA Operasional",
      rawText: "Bayar listrik kantor 1.2jt ya",
      parsed: {
        date: new Date().toLocaleDateString('id-ID'),
        staff: "Pak RT",
        category: "Pengeluaran",
        desc: "Listrik bulanan",
        amount: 1200000
      },
      editedFields: {}
    },
    {
      id: 3,
      source: "WA Relawan",
      rawText: "Ahmad hadir di Stand A jam 8 pagi",
      parsed: {
        date: new Date().toLocaleDateString('id-ID'),
        staff: "Ahmad",
        category: "Absensi",
        desc: "Hadir - Stand Mall A",
        amount: 0
      },
      editedFields: {}
    }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({ ...item.parsed });
  };

  const saveEdit = (id) => {
    setPendingData(prev => prev.map(item => {
      if(item.id === id) {
        const newEditedFields = { ...item.editedFields };
        // Check what fields were actually changed from the original parsed AI data
        Object.keys(editForm).forEach(key => {
           if(item.parsed[key] !== editForm[key]) {
             newEditedFields[key] = true;
           }
        });
        return {
          ...item,
          parsed: editForm,
          editedFields: newEditedFields
        };
      }
      return item;
    }));
    setEditingId(null);
  };

  const approveItem = (id) => {
    // In a real app, this sends data to the main database to be included in Dashboard
    setPendingData(prev => prev.filter(item => item.id !== id));
  };

  const rejectItem = (id) => {
    setPendingData(prev => prev.filter(item => item.id !== id));
  };

  return (
    <motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 10 }} className="space-y-6 pb-8">
      
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 p-1 rounded-2xl">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary flex items-center gap-3">
            <div className="bg-amber-100 p-2 rounded-xl text-amber-600"><InboxIcon size={24} /></div>
            Double Check (Staging)
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-2 max-w-2xl">
            Verifikasi data mentah yang ditangkap AI dari WhatsApp sebelum masuk ke laporan utama. 
            Revisi manual akan ditandai dengan warna <span className="text-amber-600 font-bold bg-amber-50 px-1 rounded">kuning</span> sebagai jejak audit.
          </p>
        </div>
      </div>

      <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 bg-surface">
         <div className="flex flex-col sm:flex-row justify-between items-center p-4 border-b border-slate-100 bg-slate-50 gap-4">
            <h3 className="font-serif font-bold text-slate-800 text-base">Antrean Menunggu Review ({pendingData.length})</h3>
         </div>
         
         <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-slate-100 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  <th className="p-4 pl-6 min-w-[200px]">Sumber Teks (WhatsApp)</th>
                  <th className="p-4">Staff/Entity</th>
                  <th className="p-4">Kategori</th>
                  <th className="p-4 min-w-[150px]">Keterangan</th>
                  <th className="p-4">Nominal</th>
                  <th className="p-4 pr-6 text-center min-w-[140px]">Aksi</th>
                </tr>
              </thead>
              <tbody className="text-sm font-medium text-slate-700 divide-y divide-slate-50 font-mono-numbers">
                <AnimatePresence>
                  {pendingData.length === 0 ? (
                    <motion.tr initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                       <td colSpan="6" className="p-12 text-center">
                         <div className="flex flex-col items-center justify-center text-slate-400 gap-3">
                           <Check size={48} className="text-emerald-300" />
                           <p className="text-base font-bold text-slate-500">Semua data sudah di-review!</p>
                           <p className="text-xs">Tidak ada antrean WhatsApp baru.</p>
                         </div>
                       </td>
                    </motion.tr>
                  ) : pendingData.map(item => {
                    const isEditing = editingId === item.id;
                    return (
                      <motion.tr 
                         key={item.id} 
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                         className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="p-4 pl-6">
                           <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.source}</span>
                              <span className="text-xs text-slate-600 bg-slate-100 p-2 rounded-lg italic border border-slate-200">
                                "{item.rawText}"
                              </span>
                           </div>
                        </td>
                        
                        <td className={`p-4 transition-colors ${item.editedFields.staff && !isEditing ? 'bg-amber-50' : ''}`}>
                           {isEditing ? (
                             <input 
                               type="text" 
                               value={editForm.staff} 
                               onChange={(e) => setEditForm({...editForm, staff: e.target.value})}
                               className="w-full border border-primary/40 rounded px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                             />
                           ) : (
                             <span className={item.editedFields.staff ? 'text-amber-700 font-bold' : ''}>{item.parsed.staff}</span>
                           )}
                        </td>
                        
                        <td className={`p-4 transition-colors ${item.editedFields.category && !isEditing ? 'bg-amber-50' : ''}`}>
                           {isEditing ? (
                             <select
                               value={editForm.category}
                               onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                               className="w-full border border-primary/40 rounded px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                             >
                                <option value="Pemasukan">Pemasukan</option>
                                <option value="Pengeluaran">Pengeluaran</option>
                                <option value="Absensi">Absensi</option>
                             </select>
                           ) : (
                             <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider ${
                               item.parsed.category === 'Pemasukan' ? 'bg-emerald-100 text-emerald-700' :
                               item.parsed.category === 'Pengeluaran' ? 'bg-rose-100 text-rose-700' :
                               'bg-blue-100 text-blue-700'
                             }`}>
                                {item.parsed.category}
                             </span>
                           )}
                        </td>
                        
                        <td className={`p-4 transition-colors ${item.editedFields.desc && !isEditing ? 'bg-amber-50' : ''}`}>
                           {isEditing ? (
                             <input 
                               type="text" 
                               value={editForm.desc} 
                               onChange={(e) => setEditForm({...editForm, desc: e.target.value})}
                               className="w-full border border-primary/40 rounded px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                             />
                           ) : (
                             <span className={`line-clamp-2 text-xs ${item.editedFields.desc ? 'text-amber-700 font-bold' : 'text-slate-500'}`}>"{item.parsed.desc}"</span>
                           )}
                        </td>
                        
                        <td className={`p-4 transition-colors ${item.editedFields.amount && !isEditing ? 'bg-amber-50' : ''}`}>
                           {isEditing ? (
                             <input 
                               type="number" 
                               value={editForm.amount} 
                               onChange={(e) => setEditForm({...editForm, amount: Number(e.target.value)})}
                               className="w-full border border-primary/40 rounded px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                             />
                           ) : (
                             <span className={`font-bold ${item.editedFields.amount ? 'text-amber-700' : 'text-slate-800'}`}>
                               Rp {formatCurrency(item.parsed.amount)}
                             </span>
                           )}
                        </td>
                        
                        <td className="p-4 pr-6">
                           <div className="flex items-center justify-center gap-2">
                             {isEditing ? (
                               <button onClick={() => saveEdit(item.id)} className="p-1.5 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200" title="Simpan">
                                  <Save size={16} />
                               </button>
                             ) : (
                               <>
                                 <button onClick={() => startEdit(item)} className="p-1.5 bg-slate-100 text-slate-600 rounded hover:bg-slate-200" title="Edit manual">
                                    <Edit2 size={16} />
                                 </button>
                                 <button onClick={() => approveItem(item.id)} className="p-1.5 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200" title="Approve & Masukkan">
                                    <Check size={16} />
                                 </button>
                                 <button onClick={() => rejectItem(item.id)} className="p-1.5 bg-rose-100 text-rose-700 rounded hover:bg-rose-200" title="Reject (Hapus)">
                                    <Trash2 size={16} />
                                 </button>
                               </>
                             )}
                           </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
           </table>
         </div>
      </Card>

    </motion.div>
  );
}
