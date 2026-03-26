import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowUpRight, ArrowDownRight, Calendar, BarChart2, TrendingUp, Layers } from "lucide-react";
import { mockGlobalStats } from "../data/mockData";
import { Card } from "../components/ui/Card";
import { 
  LineChart, Line, 
  BarChart, Bar, 
  AreaChart, Area, 
  XAxis, Tooltip, ResponsiveContainer, CartesianGrid, YAxis 
} from "recharts";
import { formatCurrency } from "../utils/formatters";
import { useStore } from "../store/useStore";

export default function Dashboard() {
  const { globalTimeframe, setGlobalTimeframe } = useStore();
  const [chartType, setChartType] = useState("line"); // 'line', 'bar', 'area'

  // Dynamic Calculation based on filter (simplified for mock)
  const stats = useMemo(() => {
    let donation = mockGlobalStats.totalDonation;
    let expense = mockGlobalStats.totalExpense;
    let chart = mockGlobalStats.chartData;

    // Simulate timeframe filtering logic (mock)
    if (globalTimeframe === "1 Hari") {
      donation = donation * 0.05;
      expense = expense * 0.03;
      chart = chart.slice(-1);
    } else if (globalTimeframe === "7 Hari") {
      donation = donation * 0.25;
      expense = expense * 0.20;
      chart = chart.slice(-7);
    }

    return { donation, expense, chart };
  }, [globalTimeframe]);

  const renderChart = () => {
    const commonProps = {
      data: stats.chart,
      margin: { top: 10, right: 10, left: -20, bottom: 0 }
    };

    const commonAxisAndTooltip = (
      <>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} tick={{fill: '#94a3b8'}} dy={10} />
        <YAxis axisLine={false} tickLine={false} fontSize={10} tick={{fill: '#94a3b8'}} tickFormatter={(value) => `Rp${(value/1000000).toFixed(0)}M`} />
        <Tooltip 
          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgb(0 0 0 / 0.1)', padding: '12px' }}
          cursor={{ stroke: '#e2e8f0', strokeWidth: 1, strokeDasharray: '4 4' }}
          formatter={(value) => [`Rp ${formatCurrency(value)}`, undefined]}
        />
      </>
    );

    if (chartType === "bar") {
      return (
        <BarChart {...commonProps}>
          {commonAxisAndTooltip}
          <Bar dataKey="income" name="Pemasukan" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
          <Bar dataKey="expense" name="Pengeluaran" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={40} />
        </BarChart>
      );
    }

    if (chartType === "area") {
      return (
        <AreaChart {...commonProps}>
          {commonAxisAndTooltip}
          <Area type="monotone" dataKey="income" name="Pemasukan" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={3} />
          <Area type="monotone" dataKey="expense" name="Pengeluaran" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.1} strokeWidth={3} />
        </AreaChart>
      );
    }

    // Default Line Chart
    return (
      <LineChart {...commonProps}>
        {commonAxisAndTooltip}
        <Line type="monotone" dataKey="income" name="Pemasukan" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2}} />
        <Line type="monotone" dataKey="expense" name="Pengeluaran" stroke="#f43f5e" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6, fill: '#f43f5e', stroke: '#fff', strokeWidth: 2}} />
      </LineChart>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h2 className="font-serif text-3xl text-primary font-bold">Beranda</h2>
           <p className="text-sm font-medium text-slate-500 mt-1">Ringkasan Cashflow &amp; Operasional</p>
        </div>
        
        {/* Global Timeframe Control */}
        <div className="flex items-center gap-2 bg-white px-2 py-1.5 rounded-xl border border-slate-200 shadow-sm">
          <Calendar size={16} className="text-slate-400 ml-2" />
          <select 
            value={globalTimeframe}
            onChange={(e) => setGlobalTimeframe(e.target.value)}
            className="appearance-none bg-transparent text-slate-700 text-sm font-bold pl-2 pr-8 py-1 focus:outline-none cursor-pointer"
          >
            <option value="1 Hari">1 Hari</option>
            <option value="7 Hari">7 Hari</option>
            <option value="1 Bulan">1 Bulan</option>
            <option value="6 Bulan">6 Bulan</option>
            <option value="Semua">Semua</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="bg-emerald-600 text-white flex flex-col justify-center p-6 border-0 shadow-md relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-emerald-500 rounded-full opacity-50 blur-2xl"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-emerald-100/90 text-[11px] font-bold uppercase tracking-widest">Total Pemasukan</span>
            <div className="bg-emerald-500 text-white p-1.5 rounded-full"><ArrowUpRight size={16} /></div>
          </div>
          <h2 className="text-4xl font-serif text-white tracking-tight relative z-10">
            Rp {formatCurrency(stats.donation)}
          </h2>
        </Card>
        
        <Card className="bg-rose-600 text-white flex flex-col justify-center p-6 border-0 shadow-md relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-rose-500 rounded-full opacity-50 blur-2xl"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-rose-100/90 text-[11px] font-bold uppercase tracking-widest">Total Pengeluaran</span>
            <div className="bg-rose-500 text-white p-1.5 rounded-full"><ArrowDownRight size={16} /></div>
          </div>
          <h2 className="text-4xl font-serif text-white tracking-tight relative z-10">
            Rp {formatCurrency(stats.expense)}
          </h2>
        </Card>
      </div>

      <Card className="p-5 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-800 leading-tight">Tren Cashflow</h3>
            <p className="text-xs text-slate-500 font-medium mt-1">Perbandingan Pemasukan vs Pengeluaran</p>
          </div>
          
          {/* Chart View Controls */}
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
             <button 
                onClick={() => setChartType('line')}
                className={`p-1.5 rounded-md transition-all ${chartType === 'line' ? 'bg-white shadow-sm text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                title="Line Chart"
             >
                <TrendingUp size={16} />
             </button>
             <button 
                onClick={() => setChartType('bar')}
                className={`p-1.5 rounded-md transition-all ${chartType === 'bar' ? 'bg-white shadow-sm text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                title="Bar Chart"
             >
                <BarChart2 size={16} />
             </button>
             <button 
                onClick={() => setChartType('area')}
                className={`p-1.5 rounded-md transition-all ${chartType === 'area' ? 'bg-white shadow-sm text-primary' : 'text-slate-400 hover:text-slate-600'}`}
                title="Line Zone (Area)"
             >
                <Layers size={16} />
             </button>
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  );
}
