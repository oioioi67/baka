import { Shield } from "lucide-react";
import { mockUser } from "../../data/mockData";
import { Link } from "react-router-dom";

export function Topbar() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-md border-b border-slate-100 z-50 px-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shadow-sm flex items-center justify-center text-slate-500 font-bold">
          {mockUser.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-800 leading-tight">{mockUser.name}</h2>
          <p className="text-xs text-slate-500">Welcome back</p>
        </div>
      </div>
      <Link to="/pricing" className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold hover:bg-primary/20 transition-colors">
        <Shield size={14} />
        <span className="uppercase tracking-wide">{mockUser.plan}</span>
      </Link>
    </header>
  );
}
