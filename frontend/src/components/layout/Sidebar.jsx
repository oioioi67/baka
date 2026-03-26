import { Home, ArrowDownRight, ArrowUpRight, Users, Inbox, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { clsx } from "clsx";
import { mockUser } from "../../data/mockData";
import { Logo } from "../ui/Logo";

const navItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: ArrowDownRight, label: "Pemasukan", path: "/pemasukan" },
  { icon: ArrowUpRight, label: "Pengeluaran", path: "/pengeluaran" },
  { icon: Users, label: "Absensi", path: "/absensi" },
  { icon: Inbox, label: "Double Check", path: "/inbox" },
  { icon: Settings, label: "Pengaturan", path: "/settings" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-surface border-r border-slate-100 p-6 z-50">
        <div className="flex items-center gap-3 mb-10 pl-2">
          <Logo className="w-10 h-10 text-primary" />
          <h1 className="font-serif text-2xl font-bold text-primary tracking-tight">Manager AI</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors",
                  isActive ? "bg-primary/10 text-primary" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                )}
              >
                <item.icon size={20} strokeWidth={isActive ? 3 : 2} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex items-center gap-3 pt-6 border-t border-slate-100">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold flex-shrink-0">
            {mockUser.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800 leading-tight">{mockUser.name}</h3>
            <p className="text-xs text-slate-400">{mockUser.role}</p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface border-t border-slate-100 flex items-center justify-around px-2 z-50 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex flex-col items-center justify-center w-16 h-full gap-1 transition-all duration-300",
                isActive ? "text-primary scale-105" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
