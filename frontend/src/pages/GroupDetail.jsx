import { useParams, useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Download, ChevronLeft, FileSpreadsheet, Brain, PieChart as PieIcon, BarChart3, Clock, Search, Filter } from "lucide-react";
import { mockGroups } from "../data/mockData";
import { Card } from "../components/ui/Card";
import { formatCurrency } from "../utils/formatters";
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, Tooltip } from "recharts";

const COLORS = ['var(--color-primary)', '#34d399', '#f43f5e', '#f59e0b', '#3b82f6'];

const generateMockTransactions = (type, seed) => {
  const transactions = [];
  const count = 120; 
  
  const pools = {
    Pemasukan: {
      staff: ['Budi', 'Siti', 'Andi', 'Rina'],
      donors: ['H. Ahmad', 'Anonim', 'Ibu Ratna', 'Hamba Allah', 'Pak Johan'],
      categories: ['Donasi Pembangunan Masjid', 'Sedekah Jumat', 'Zakat Mal', 'Infaq Rutin']
    },
    Pengeluaran: {
      pic: ['Pak RT', 'Admin', 'Driver', 'Koordinator'],
      purposes: ['Sembako', 'Listrik', 'BBM', 'Konsumsi', 'ATK'],
      descriptions: ['Belanja 50 paket sembako warga', 'Bayar tagihan listrik kantor pusat', 'Operasional mobil ambulans', 'Rapat bulanan pengurus', 'Beli kertas dan tinta']
    },
    Absensi: {
      staff: ['Ahmad', 'Yusuf', 'Dimas', 'Reza'],
      locations: ['Stand Mall A', 'Stand Mall B', 'Pasar Induk', 'Masjid Jami'],
      activities: ['Jaga Stand', 'Closing', 'Briefing Pagi', 'Distribusi'],
      descriptions: ['Hadir tepat waktu', 'Hadir, kondisi ramai', 'Laporan stok akhir aman', 'Telat 15 menit']
    }
  };

  const today = new Date();
  let currentSeed = seed;
  const random = () => {
    const x = Math.sin(currentSeed++) * 10000;
    return x - Math.floor(x);
  };
  const pick = (arr) => arr[Math.floor(random() * arr.length)];

  for(let i=0; i<count; i++) {
    const isNominal = type !== 'Absensi';
    const dayOffset = Math.floor(Math.pow(random(), 1.5) * 180);
    const date = new Date(today);
    date.setDate(date.getDate() - dayOffset);
    date.setHours(Math.floor(random() * 14) + 8, Math.floor(random() * 60)); 
    
    const amount = isNominal ? (Math.floor(random() * 50) + 1) * 50000 : 0;
    
    let trx = {
      id: `TRX-${type.substring(0,3).toUpperCase()}-${1000 + i}`,
      dateObj: date,
      date: date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      amount
    };

    if (type === 'Pemasukan') {
      trx.staff_name = pick(pools.Pemasukan.staff);
      trx.donor_name = pick(pools.Pemasukan.donors);
      trx.category = pick(pools.Pemasukan.categories); 
      trx.description = trx.category; // To match dummy, description handles the donation detail
    } else if (type === 'Pengeluaran') {
      trx.pic_name = pick(pools.Pengeluaran.pic);
      trx.purpose = pick(pools.Pengeluaran.purposes);
      trx.category = trx.purpose; // map to category for pie chart
      trx.description = pick(pools.Pengeluaran.descriptions);
    } else {
      trx.staff_name = pick(pools.Absensi.staff);
      trx.location = pick(pools.Absensi.locations);
      trx.activity = pick(pools.Absensi.activities);
      trx.category = trx.activity; // map to category for pie chart
      trx.description = pick(pools.Absensi.descriptions);
    }

    transactions.push(trx);
  }
  
  // Return sorted by date descending
  return transactions.sort((a, b) => b.dateObj - a.dateObj);
}

export default function GroupDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('7H');
  
  // Table-specific states
  const [searchTerm, setSearchTerm] = useState('');
  const [tableTimeFilter, setTableTimeFilter] = useState('Semua');

  const group = mockGroups.find(g => g.id === Number(id)) || mockGroups[0];
  
  // Stable random transactions based on group ID
  const allTransactions = useMemo(() => generateMockTransactions(group.type, group.id), [group.type, group.id]);

  const { filteredTransactions, totalMetric, dynamicPieData, dynamicBarData } = useMemo(() => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    let startDate = new Date(0);
    
    if (timeRange === '1H') {
      startDate = new Date();
      startDate.setHours(0, 0, 0, 0);
    } else if (timeRange === '7H') {
      startDate = new Date();
      startDate.setDate(startDate.getDate() - 7);
      startDate.setHours(0, 0, 0, 0);
    } else if (timeRange === '1B') {
      startDate = new Date();
      startDate.setDate(startDate.getDate() - 30);
      startDate.setHours(0, 0, 0, 0);
    } else if (timeRange === '6B') {
      startDate = new Date();
      startDate.setDate(startDate.getDate() - 180);
      startDate.setHours(0, 0, 0, 0);
    }

    const filtered = allTransactions.filter(t => t.dateObj >= startDate && t.dateObj <= today);
    
    // 1. Total Accumulation
    const total = filtered.reduce((acc, curr) => acc + (group.type === 'Absensi' ? 1 : curr.amount), 0);

    // 2. Pie Chart Data (by Category)
    const categoryCount = {};
    filtered.forEach(t => {
      if (!categoryCount[t.category]) categoryCount[t.category] = 0;
      categoryCount[t.category] += (group.type === 'Absensi' ? 1 : t.amount);
    });
    const pie = Object.keys(categoryCount).map(k => ({ name: k, value: categoryCount[k] }));

    // 3. Bar Chart Data (by Date group)
    const barGroups = {};
    
    if (timeRange === '7H' || timeRange === '1H') {
        const prefillDays = timeRange === '1H' ? 1 : 7;
        for(let i=prefillDays - 1; i>=0; i--) {
           const d = new Date();
           d.setDate(d.getDate() - i);
           const y = d.getFullYear();
           const m = (d.getMonth() + 1).toString().padStart(2, '0');
           const day = d.getDate().toString().padStart(2, '0');
           barGroups[`${y}-${m}-${day}`] = 0;
        }
    }

    filtered.forEach(t => {
      const y = t.dateObj.getFullYear();
      const m = (t.dateObj.getMonth() + 1).toString().padStart(2, '0');
      let key = '';

      if (timeRange === '1H') {
         const day = t.dateObj.getDate().toString().padStart(2, '0');
         key = `${y}-${m}-${day}`;
      } else if (timeRange === '7H' || timeRange === '1B') {
         const day = t.dateObj.getDate().toString().padStart(2, '0');
         key = `${y}-${m}-${day}`;
      } else {
         key = `${y}-${m}`;
      }
      if (barGroups[key] === undefined) barGroups[key] = 0;
      barGroups[key] += (group.type === 'Absensi' ? 1 : t.amount);
    });

    const sortedKeys = Object.keys(barGroups).sort();
    const bar = sortedKeys.map(k => {
       const [py, pm, pd] = k.split('-');
       let displayKey = k;
       if (pd) {
          const dObj = new Date(parseInt(py), parseInt(pm)-1, parseInt(pd));
          if (timeRange === '7H' || timeRange === '1H') {
             displayKey = dObj.toLocaleDateString('id-ID', { weekday: 'short' });
          } else {
             displayKey = dObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
          }
       } else {
          const dObj = new Date(parseInt(py), parseInt(pm)-1, 1);
          displayKey = dObj.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
       }
       return { name: displayKey, val: barGroups[k] };
    });

    return {
       filteredTransactions: filtered,
       totalMetric: total,
       dynamicPieData: pie.length > 0 ? pie : [{name: 'Data Kosong', value: 1}],
       dynamicBarData: bar.length > 0 ? bar : [{name: '-', val: 0}]
    };
  }, [allTransactions, timeRange, group.type]);

  // Filtering for table specifically
  const displayTransactions = useMemo(() => {
    let list = filteredTransactions;
    
    // Process Table Time Filter
    if (tableTimeFilter !== 'Semua') {
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      const start = new Date(today);
      if (tableTimeFilter === '1 Hari Terakhir') start.setHours(0, 0, 0, 0);
      else if (tableTimeFilter === '7 Hari Terakhir') start.setDate(start.getDate() - 7);
      
      list = list.filter(t => t.dateObj >= start && t.dateObj <= today);
    }

    // Process Search Filter
    if (searchTerm.trim() !== '') {
      const lower = searchTerm.toLowerCase();
      list = list.filter(t => {
        const staffMatch = t.staff_name && t.staff_name.toLowerCase().includes(lower);
        const picMatch = t.pic_name && t.pic_name.toLowerCase().includes(lower);
        const donorMatch = t.donor_name && t.donor_name.toLowerCase().includes(lower);
        const descMatch = t.description && t.description.toLowerCase().includes(lower);
        return staffMatch || picMatch || donorMatch || descMatch;
      });
    }
    
    return list;
  }, [filteredTransactions, tableTimeFilter, searchTerm]);

  const customTooltip = { borderRadius: '8px', border: '1px solid var(--slate-100)', backgroundColor: 'var(--color-surface)', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' };

  // Badge class selector
  const badgeColor = group.type === 'Pemasukan' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                   : group.type === 'Pengeluaran' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                   : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 pb-4"
    >
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-surface text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors px-4 py-2 rounded-full text-xs font-semibold shadow-sm">
            <FileSpreadsheet size={16} className="text-emerald-500" />
            <span className="hidden sm:inline">Excel</span>
          </button>
          <button className="flex items-center gap-2 bg-primary text-slate-50 hover:opacity-90 transition-opacity px-4 py-2 rounded-full text-xs font-semibold shadow-sm">
            <Download size={16} />
            <span>Unduh Laporan</span>
          </button>
        </div>
      </div>

      <div className="px-1 mb-6 flex flex-col xl:flex-row xl:items-start justify-between gap-6">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary mb-2">{group.name}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-sm ${badgeColor}`}>
              {group.type}
            </span>
            {group.originalName && (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium border-l border-slate-300 dark:border-slate-600 pl-2">
                Source: {group.originalName}
              </span>
            )}
          </div>
        </div>

        {/* Dynamic Range Selector & Metric Card */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-surface p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1 text-slate-400">
               <Clock size={14} />
               <span className="text-[10px] uppercase font-bold tracking-wider">Durasi Global</span>
            </div>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              {['1H', '7H', '1B', '6B', 'ALL'].map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${timeRange === range ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          
          <div className="hidden sm:block w-px h-12 bg-slate-200 dark:bg-slate-700"></div>

          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
               Total {timeRange === 'ALL' ? 'Semua' : timeRange === '1H' ? 'Hari Ini' : timeRange === '7H' ? '7 Hari' : timeRange === '1B' ? '1 Bulan' : '6 Bulan'}
            </span>
            <span className={`text-2xl font-bold font-serif ${
               group.type === 'Pemasukan' ? 'text-emerald-600 dark:text-emerald-400' :
               group.type === 'Pengeluaran' ? 'text-rose-600 dark:text-rose-400' : 'text-blue-600 dark:text-blue-400'
            }`}>
               {group.type === 'Absensi' ? `${totalMetric} Data` : `Rp ${formatCurrency(totalMetric)}`}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-5 overflow-hidden shadow-sm bg-surface border border-slate-200 rounded-2xl flex flex-col items-center justify-center relative">
          <div className="w-full mb-3 flex items-center justify-between z-10">
            <h3 className="font-serif text-sm font-bold text-slate-800 dark:text-slate-100">Sebaran Kategori</h3>
            <PieIcon className="text-slate-400" size={16} />
          </div>
          <div className="h-40 w-full relative z-10">
            {filteredTransactions.length === 0 ? (
               <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400 font-medium">Beli/Donasi kosong di rentang ini</div>
            ) : (
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie data={dynamicPieData} innerRadius={40} outerRadius={70} paddingAngle={4} dataKey="value">
                     {dynamicPieData.map((_, i) => (
                       <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip 
                      formatter={(val) => group.type === 'Absensi' ? `${val} Laporan` : `Rp ${formatCurrency(val)}`}
                      contentStyle={customTooltip} 
                   />
                 </PieChart>
               </ResponsiveContainer>
            )}
          </div>
        </Card>

        <Card className="p-5 overflow-hidden shadow-sm bg-surface border border-slate-200 rounded-2xl flex flex-col items-center justify-center relative">
          <div className="w-full mb-3 flex items-center justify-between z-10">
            <h3 className="font-serif text-sm font-bold text-slate-800 dark:text-slate-100">Tren {timeRange === '7H' ? 'Mingguan' : timeRange === '1H' ? 'Hari Ini' : 'Berkala'}</h3>
            <BarChart3 className="text-slate-400" size={16} />
          </div>
          <div className="h-40 w-full relative z-10">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={dynamicBarData}>
                   <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} tick={{fill: 'var(--slate-400)'}} dy={8} />
                   <Tooltip 
                      cursor={{fill: 'var(--slate-100)'}} 
                      formatter={(val) => group.type === 'Absensi' ? `${val} Laporan` : `Rp ${formatCurrency(val)}`}
                      contentStyle={customTooltip} 
                   />
                   <Bar dataKey="val" fill={group.type === 'Pemasukan' ? '#34d399' : group.type === 'Pengeluaran' ? '#ef4444' : '#3b82f6'} radius={[4, 4, 0, 0]} maxBarSize={40} />
                 </BarChart>
               </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-0 overflow-hidden shadow-sm bg-[#1B3E32] border-none rounded-2xl flex flex-col justify-between text-slate-50">
          <div className="p-5 relative z-10">
            <div className="flex items-center gap-2 mb-4 text-emerald-400">
               <Brain size={24} />
               <h3 className="font-serif text-lg font-bold text-slate-50">Saran AI</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-300 uppercase tracking-widest font-bold mb-1">Skor Kesehatan</p>
                <p className="text-xl font-bold text-slate-50">{group.aiScore}</p>
              </div>
              <div>
                <p className="text-xs text-slate-300 uppercase tracking-widest font-bold mb-1">Analisis AI</p>
                <p className="text-sm font-medium leading-relaxed text-slate-100">{group.aiInsight}</p>
              </div>
              <div className="pt-2 border-t border-[#ffffff1a]">
                 <p className="text-xs text-slate-300 uppercase tracking-widest font-bold mb-1">Indikator Utama</p>
                 <p className="text-sm text-slate-100">{group.clientMetric}</p>
              </div>
            </div>
          </div>
          <div className="absolute right-[-20%] bottom-[-20%] opacity-10 pointer-events-none">
            <Brain size={200} />
          </div>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 bg-surface">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-100">Riwayat Transaksi AI</h3>
            <p className="text-xs text-slate-500 mt-1">Data otomatis ditarik & dikategorikan dari WhatsApp Group.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
             {/* Local Table Search */}
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Cari nama/keterangan..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 w-full sm:w-64 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-primary/40 dark:text-slate-200"
                />
             </div>
             {/* Local Table Filter */}
             <div className="relative">
                <select 
                   value={tableTimeFilter} 
                   onChange={(e) => setTableTimeFilter(e.target.value)}
                   className="pl-3 pr-8 py-2 w-full sm:w-auto text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 dark:text-slate-200 font-medium"
                >
                   <option value="Semua">Semua Riwayat</option>
                   <option value="1 Hari Terakhir">1 Hari Terakhir</option>
                   <option value="7 Hari Terakhir">7 Hari Terakhir</option>
                </select>
                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
             </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              {group.type === 'Pemasukan' && (
                <tr className="bg-surface border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  <th className="p-4 pl-6 whitespace-nowrap">Tanggal</th>
                  <th className="p-4 whitespace-nowrap">CS/Staff</th>
                  <th className="p-4 whitespace-nowrap">Donatur</th>
                  <th className="p-4 min-w-[200px]">Keterangan</th>
                  <th className="p-4 pr-6 text-right whitespace-nowrap">Jumlah</th>
                </tr>
              )}
              {group.type === 'Pengeluaran' && (
                <tr className="bg-surface border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  <th className="p-4 pl-6 whitespace-nowrap">Tanggal</th>
                  <th className="p-4 whitespace-nowrap">Penjab</th>
                  <th className="p-4 pr-6 text-right whitespace-nowrap">Jumlah</th>
                  <th className="p-4 whitespace-nowrap">Tujuan</th>
                  <th className="p-4 min-w-[200px]">Keterangan</th>
                </tr>
              )}
              {group.type === 'Absensi' && (
                <tr className="bg-surface border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  <th className="p-4 pl-6 whitespace-nowrap">Tanggal</th>
                  <th className="p-4 whitespace-nowrap">Staff</th>
                  <th className="p-4 whitespace-nowrap">Lokasi</th>
                  <th className="p-4 whitespace-nowrap">Kegiatan</th>
                  <th className="p-4 min-w-[200px]">Keterangan</th>
                </tr>
              )}
            </thead>
            <tbody className="text-sm font-medium text-slate-700 dark:text-slate-300 divide-y divide-slate-50 dark:divide-slate-800">
              {displayTransactions.length === 0 ? (
                 <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-400">Tidak ada data transaksi yang cocok.</td>
                 </tr>
              ) : displayTransactions.map((trx, idx) => (
                <tr key={trx.id || idx} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  {/* Dynamic Render based on specific group layout */}
                  {group.type === 'Pemasukan' && (
                    <>
                      <td className="p-4 pl-6 text-slate-500 text-xs whitespace-nowrap">{trx.date}</td>
                      <td className="p-4 font-medium whitespace-nowrap">{trx.staff_name}</td>
                      <td className="p-4 whitespace-nowrap">{trx.donor_name}</td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1 items-start">
                           <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
                             {trx.category}
                           </span>
                           <span className="line-clamp-2 md:line-clamp-none font-normal text-slate-600 dark:text-slate-400 mt-1">"{trx.description}"</span>
                        </div>
                      </td>
                      <td className="p-4 pr-6 text-right font-bold text-emerald-500 whitespace-nowrap">+Rp {formatCurrency(trx.amount)}</td>
                    </>
                  )}

                  {group.type === 'Pengeluaran' && (
                    <>
                      <td className="p-4 pl-6 text-slate-500 text-xs whitespace-nowrap">{trx.date}</td>
                      <td className="p-4 font-medium whitespace-nowrap">{trx.pic_name}</td>
                      <td className="p-4 pr-6 text-right font-bold text-rose-500 whitespace-nowrap">-Rp {formatCurrency(trx.amount)}</td>
                      <td className="p-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
                          {trx.purpose}
                        </span>
                      </td>
                      <td className="p-4 line-clamp-2 md:line-clamp-none font-normal text-slate-600 dark:text-slate-400">"{trx.description}"</td>
                    </>
                  )}

                  {group.type === 'Absensi' && (
                    <>
                      <td className="p-4 pl-6 text-slate-500 text-xs whitespace-nowrap">{trx.date}</td>
                      <td className="p-4 font-medium whitespace-nowrap">{trx.staff_name}</td>
                      <td className="p-4 whitespace-nowrap font-normal text-slate-600 dark:text-slate-400">{trx.location}</td>
                      <td className="p-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
                          {trx.activity}
                        </span>
                      </td>
                      <td className="p-4 line-clamp-2 md:line-clamp-none font-normal text-slate-600 dark:text-slate-400">"{trx.description}"</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}
