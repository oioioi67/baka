import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Users, Tag, ChevronDown, Activity, Wallet, UserCheck } from "lucide-react";
import { mockGroups, mockFoundations } from "../data/mockData";
import { Card } from "../components/ui/Card";
import { Link } from "react-router-dom";

const getClassStyles = (type) => {
  switch(type) {
    case 'Donation': return { border: 'border-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-700', icon: Wallet };
    case 'Operational': return { border: 'border-rose-500', bg: 'bg-rose-50', text: 'text-rose-700', icon: Activity };
    case 'Attendance': return { border: 'border-blue-500', bg: 'bg-blue-50', text: 'text-blue-700', icon: UserCheck };
    case 'Cashflow': return { border: 'border-slate-300', bg: 'bg-slate-50', text: 'text-slate-600', icon: Filter };
    default: return { border: 'border-slate-200', bg: 'bg-white', text: 'text-slate-500', icon: Tag };
  }
};

export default function GroupManagement() {
  const [groups, setGroups] = useState(mockGroups);

  const handleClassChange = (id, newType) => {
    setGroups(groups.map(g => g.id === id ? { ...g, type: newType } : g));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-end justify-between px-1">
        <div>
          <h2 className="font-serif text-2xl text-primary font-bold mb-1">Group Hub</h2>
          <p className="text-sm text-slate-500">Classify WhatsApp groups by data type.</p>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        {groups.map((group, idx) => {
          const styles = getClassStyles(group.type);
          const Icon = styles.icon;

          return (
            <motion.div 
              key={group.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className={`p-0 overflow-hidden border-l-[6px] transition-all bg-white shadow-sm ${styles.border}`}>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <Link to={`/group/${group.id}`} className="block flex-1 hover:opacity-80 transition-opacity">
                      <h3 className="text-base font-semibold text-slate-800 leading-tight flex items-center gap-2">
                        {group.customName}
                        <div className="bg-slate-100 text-slate-400 p-1 rounded hover:bg-slate-200 transition-colors">
                          <Tag size={12} />
                        </div>
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">Origin: {group.originalName}</p>
                    </Link>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Foundation</span>
                      <span className="text-xs font-semibold text-primary bg-primary/5 px-2 py-0.5 rounded-full">
                        {mockFoundations.find(f => f.id === group.foundationId)?.name || "Global"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-md ${styles.bg}`}>
                        <Icon size={14} className={styles.text} />
                      </div>
                      <span className={`text-xs font-bold uppercase tracking-widest ${styles.text}`}>
                        {group.type}
                      </span>
                    </div>

                    <div className="relative">
                      <select 
                        value={group.type}
                        onChange={(e) => handleClassChange(group.id, e.target.value)}
                        className="appearance-none bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg pl-3 pr-8 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer hover:bg-slate-100 transition-colors"
                      >
                        <option value="Donation">Donation</option>
                        <option value="Operational">Operational</option>
                        <option value="Attendance">Attendance</option>
                        <option value="Cashflow">Cashflow</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
