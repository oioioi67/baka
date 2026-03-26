import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { PieChart as PieIcon, BarChart3, TrendingUp, Users, Activity, LineChart as LineChartIcon } from "lucide-react";
import { useStore } from "../store/useStore";
import { Card } from "../components/ui/Card";
import {
  BarChart, Bar, XAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  LineChart, Line,
  AreaChart, Area,
  CartesianGrid,
} from "recharts";
import { formatCurrency } from "../utils/formatters";
import { mockGroups } from "../data/mockData";

const COLORS = ['#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];

// Strict, timeframe-specific mock datasets (no accumulation)
const CASHFLOW_BY_TIMEFRAME = {
  '1 Hari': [
    { name: '08:00', totalIn: 5000000, totalOut: 2000000, net: 3000000 },
    { name: '10:00', totalIn: 8000000, totalOut: 1000000, net: 7000000 },
    { name: '12:00', totalIn: 4500000, totalOut: 2500000, net: 2000000 },
    { name: '14:00', totalIn: 10000000, totalOut: 3000000, net: 7000000 },
    { name: '16:00', totalIn: 6000000, totalOut: 1500000, net: 4500000 },
    { name: '18:00', totalIn: 9000000, totalOut: 4000000, net: 5000000 },
  ],
  '7 Hari': [
    { name: 'Sen', totalIn: 20000000, totalOut: 8000000, net: 12000000 },
    { name: 'Sel', totalIn: 25000000, totalOut: 5000000, net: 20000000 },
    { name: 'Rab', totalIn: 18000000, totalOut: 10000000, net: 8000000 },
    { name: 'Kam', totalIn: 30000000, totalOut: 7000000, net: 23000000 },
    { name: 'Jum', totalIn: 35000000, totalOut: 12000000, net: 23000000 },
    { name: 'Sab', totalIn: 45000000, totalOut: 15000000, net: 30000000 },
    { name: 'Min', totalIn: 50000000, totalOut: 20000000, net: 30000000 },
  ],
  '1 Bulan': [
    { name: 'Minggu 1', totalIn: 80000000, totalOut: 30000000, net: 50000000 },
    { name: 'Minggu 2', totalIn: 95000000, totalOut: 40000000, net: 55000000 },
    { name: 'Minggu 3', totalIn: 110000000, totalOut: 35000000, net: 75000000 },
    { name: 'Minggu 4', totalIn: 125000000, totalOut: 45000000, net: 80000000 },
  ],
  '6 Bulan': [
    { name: 'Jan', totalIn: 300000000, totalOut: 100000000, net: 200000000 },
    { name: 'Feb', totalIn: 350000000, totalOut: 120000000, net: 230000000 },
    { name: 'Mar', totalIn: 400000000, totalOut: 150000000, net: 250000000 },
    { name: 'Apr', totalIn: 450000000, totalOut: 180000000, net: 270000000 },
    { name: 'Mei', totalIn: 500000000, totalOut: 200000000, net: 300000000 },
    { name: 'Jun', totalIn: 550000000, totalOut: 220000000, net: 330000000 },
  ],
  'All': [
    { name: 'Q1 \'25', totalIn: 1050000000, totalOut: 370000000, net: 680000000 },
    { name: 'Q2 \'25', totalIn: 1500000000, totalOut: 600000000, net: 900000000 },
    { name: 'Q3 \'25', totalIn: 1800000000, totalOut: 750000000, net: 1050000000 },
    { name: 'Q4 \'25', totalIn: 2200000000, totalOut: 900000000, net: 1300000000 },
    { name: 'Q1 \'26', totalIn: 2600000000, totalOut: 1050000000, net: 1550000000 },
  ],
  'Semua': [
    { name: 'Q1 \'25', totalIn: 1050000000, totalOut: 370000000, net: 680000000 },
    { name: 'Q2 \'25', totalIn: 1500000000, totalOut: 600000000, net: 900000000 },
    { name: 'Q3 \'25', totalIn: 1800000000, totalOut: 750000000, net: 1050000000 },
    { name: 'Q4 \'25', totalIn: 2200000000, totalOut: 900000000, net: 1300000000 },
    { name: 'Q1 \'26', totalIn: 2600000000, totalOut: 1050000000, net: 1550000000 },
  ],
};

export default function Home() {
  const { globalTimeframe, setGlobalTimeframe } = useStore();
  const [chartType, setChartType] = useState('Area');

  // --- STRICT TIMEFRAME LOGIC ---
  // All values are derived ONLY from the exact timeframe slice — zero cross-period accumulation.
  const cashflowData = CASHFLOW_BY_TIMEFRAME[globalTimeframe] || CASHFLOW_BY_TIMEFRAME['Semua'] || CASHFLOW_BY_TIMEFRAME['1 Bulan'];

  const totals = useMemo(() => ({
    net: cashflowData.reduce((a, d) => a + d.net, 0),
    in:  cashflowData.reduce((a, d) => a + d.totalIn, 0),
    out: cashflowData.reduce((a, d) => a + d.totalOut, 0),
  }), [cashflowData]);

  // Sub-widgets derive data from cashflowData as well for consistency
  const trendPemasukan  = cashflowData.map(d => ({ name: d.name, val: d.totalIn }));
  const trendPengeluaran = cashflowData.map(d => ({ name: d.name, val: d.totalOut }));

  // Absensi uses same time labels for realism
  const trendAbsensi = cashflowData.map((d, i) => ({
    name: d.name,
    val: Math.round(15 + (i * 3) + Math.sin(i) * 5),
  }));

  // Pie data for bank distribution (proportional to total pemasukan)
  const groupPemasukan = mockGroups.find(g => g.type === "Pemasukan") || mockGroups[0];
  const scaleFactor = totals.in / 410000000; // normalize against base month value
  const pieData = (groupPemasukan.pieData || []).map(d => ({
    ...d,
    value: Math.round(d.value * scaleFactor),
  }));

  // Top 5 Duta attendance (proportional to Absensi trend)
  const baseAttendance = [25, 24, 22, 20, 18];
  const attendanceScale = cashflowData.length / 4;
  const top5Duta = [
    { name: "Budi",  hadir: Math.round(baseAttendance[0] * attendanceScale) },
    { name: "Siti",  hadir: Math.round(baseAttendance[1] * attendanceScale) },
    { name: "Andi",  hadir: Math.round(baseAttendance[2] * attendanceScale) },
    { name: "Rina",  hadir: Math.round(baseAttendance[3] * attendanceScale) },
    { name: "Yusuf", hadir: Math.round(baseAttendance[4] * attendanceScale) },
  ];

  const tooltipStyle = {
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 20px -2px rgba(0,0,0,0.12)',
    padding: '12px',
    fontWeight: 'bold',
    fontSize: '12px',
  };

  const renderNetChart = () => {
    const sharedProps = {
      data: cashflowData,
      margin: { top: 5, right: 20, left: 0, bottom: 0 },
    };
    const grid = <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />;
    const xAxis = <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={11} tick={{ fill: '#94a3b8' }} dy={8} />;
    const tooltip = (
      <Tooltip
        contentStyle={tooltipStyle}
        formatter={(val, name) => [`Rp ${formatCurrency(val)}`, name === 'net' ? 'Sisa Kas Bersih' : name]}
      />
    );

    if (chartType === 'Bar') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart {...sharedProps}>
            {grid}{xAxis}{tooltip}
            <Bar dataKey="net" name="net" fill="#0ea5e9" radius={[6, 6, 0, 0]} maxBarSize={60} />
          </BarChart>
        </ResponsiveContainer>
      );
    }
    if (chartType === 'Line') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart {...sharedProps}>
            {grid}{xAxis}{tooltip}
            <Line type="monotone" dataKey="net" name="net" stroke="#0ea5e9" strokeWidth={3}
              dot={{ r: 5, fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 7, strokeWidth: 0 }} />
          </LineChart>
        </ResponsiveContainer>
      );
    }
    // Default: Area
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart {...sharedProps}>
          <defs>
            <linearGradient id="netGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#0ea5e9" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}    />
            </linearGradient>
          </defs>
          {grid}{xAxis}{tooltip}
          <Area type="monotone" dataKey="net" name="net" stroke="#0ea5e9" strokeWidth={3}
            fill="url(#netGradient)"
            dot={{ r: 4, fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Page Header + Global Timeframe */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary">Dashboard Utama</h2>
          <p className="text-sm text-slate-500 font-medium">Ringkasan Cashflow &amp; Operasional AI</p>
        </div>

        <div className="flex bg-white dark:bg-slate-800 p-1.5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          {['1 Hari', '7 Hari', '1 Bulan', '6 Bulan', 'Semua'].map(tf => (
            <button
              key={tf}
              onClick={() => setGlobalTimeframe(tf)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                globalTimeframe === tf
                  ? 'bg-primary text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* ─── NET CASHFLOW CHART (top, prominent) ─── */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-800 flex items-center gap-2">
              <Activity size={20} className="text-sky-500" />
              Sisa Kas Bersih — <span className="text-sky-500">{globalTimeframe}</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Total Pemasukan dikurangi Pengeluaran (hanya data {globalTimeframe} ini)</p>
          </div>

          {/* Chart type toggle */}
          <div className="flex items-center gap-2">
            <div className="flex bg-slate-100 p-1 rounded-lg gap-0.5">
              {[
                { key: 'Area', icon: <Activity size={15} />, label: 'Area' },
                { key: 'Line', icon: <LineChartIcon size={15} />, label: 'Line' },
                { key: 'Bar',  icon: <BarChart3 size={15} />, label: 'Bar' },
              ].map(({ key, icon }) => (
                <button
                  key={key}
                  onClick={() => setChartType(key)}
                  title={key}
                  className={`p-2 rounded-md transition-all ${
                    chartType === key
                      ? 'bg-white shadow text-sky-600'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-sky-50 rounded-xl p-4">
            <p className="text-[10px] font-bold text-sky-400 uppercase tracking-wider mb-1">Sisa Kas Bersih</p>
            <p className="text-xl font-serif font-bold text-sky-600 font-mono-numbers">Rp {formatCurrency(totals.net)}</p>
          </div>
          <div className="bg-emerald-50 rounded-xl p-4">
            <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">Pemasukan</p>
            <p className="text-xl font-serif font-bold text-emerald-600 font-mono-numbers">Rp {formatCurrency(totals.in)}</p>
          </div>
          <div className="bg-rose-50 rounded-xl p-4">
            <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wider mb-1">Pengeluaran</p>
            <p className="text-xl font-serif font-bold text-rose-600 font-mono-numbers">Rp {formatCurrency(totals.out)}</p>
          </div>
        </div>

        <div className="h-[240px] w-full">
          {renderNetChart()}
        </div>
      </Card>

      {/* ─── SUB WIDGETS ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">

        {/* Widget A: Pemasukan breakdown */}
        <Card className="p-6 flex flex-col h-full col-span-1 lg:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-bold text-emerald-600 flex items-center gap-2">
              <TrendingUp size={18} /> Pemasukan
            </h3>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg font-mono-numbers">
              Rp {formatCurrency(totals.in)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 flex-1">
            <div className="flex flex-col items-center justify-center">
              <span className="text-[10px] items-center text-slate-400 font-bold mb-2 uppercase flex gap-1">
                <PieIcon size={12}/> Distribusi Bank
              </span>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={25} outerRadius={50} paddingAngle={4} dataKey="value">
                      {pieData.map((_, i) => <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(val) => `Rp ${formatCurrency(val)}`} contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-[10px] items-center text-slate-400 font-bold mb-2 uppercase flex gap-1">
                <BarChart3 size={12}/> Tren ({globalTimeframe})
              </span>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendPemasukan}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={9} tick={{ fill: '#94a3b8' }} dy={4} />
                    <Tooltip cursor={{ fill: '#F0FDF4' }} formatter={(val) => `Rp ${formatCurrency(val)}`} contentStyle={tooltipStyle} />
                    <Bar dataKey="val" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </Card>

        {/* Widget B: Pengeluaran */}
        <Card className="p-6 flex flex-col h-full bg-rose-50 border-0 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-100 rounded-bl-full -z-10 opacity-50" />
          <div className="flex items-center justify-between mb-2 z-10">
            <h3 className="font-serif text-lg font-bold text-rose-600 flex items-center gap-2">
              <TrendingUp size={18} className="rotate-180" /> Pengeluaran
            </h3>
          </div>
          <div className="mb-4 z-10">
            <p className="text-[10px] text-rose-400 font-bold uppercase tracking-wider mb-1">Total {globalTimeframe}</p>
            <h4 className="text-3xl font-serif font-bold text-rose-600 tracking-tight font-mono-numbers">
              Rp {formatCurrency(totals.out)}
            </h4>
          </div>
          <div className="flex-1 min-h-[100px] mt-auto z-10 w-full ml-[-12px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendPengeluaran}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={9} tick={{ fill: '#fda4af' }} dy={4} />
                <Tooltip cursor={{ fill: 'rgba(255,164,175,0.15)' }} formatter={(val) => `Rp ${formatCurrency(val)}`} contentStyle={tooltipStyle} />
                <Bar dataKey="val" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Widget C: Absensi */}
        <Card className="p-6 flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 opacity-50" />
          <div className="flex items-center justify-between mb-4 z-10">
            <h3 className="font-serif text-lg font-bold text-blue-600 flex items-center gap-2">
              <Users size={18} /> Kehadiran
            </h3>
          </div>

          <div className="flex gap-4 flex-col lg:flex-row h-full">
            <div className="flex-1 min-w-[50%] min-h-[120px] z-10 -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendAbsensi}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={9} tick={{ fill: '#94a3b8' }} dy={4} />
                  <Tooltip cursor={{ fill: '#EFF6FF' }} formatter={(val) => `${val} Hadir`} contentStyle={tooltipStyle} />
                  <Bar dataKey="val" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex-1 flex flex-col z-10 border-t lg:border-t-0 lg:border-l border-slate-100 pt-3 lg:pt-0 lg:pl-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase mb-2">Top 5 Paling Rajin ({globalTimeframe})</span>
              <div className="space-y-2">
                {top5Duta.map((duta, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">{idx + 1}. {duta.name}</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold font-mono-numbers">{duta.hadir}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
