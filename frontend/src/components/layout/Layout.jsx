import { useState, useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { motion } from "framer-motion";
import { Bot, Moon, Sun } from "lucide-react";

export function Layout() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-background text-slate-800 font-sans flex relative overflow-x-hidden">
      {/* Dark Mode Toggle at Top Right */}
      <button 
        onClick={() => setIsDark(!isDark)}
        className="fixed top-4 right-4 md:top-6 md:right-8 z-50 p-2.5 rounded-full bg-surface shadow-md border border-slate-100 text-slate-600 hover:text-primary transition-all hover:scale-105 active:scale-95"
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <Sidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8 pb-20 md:pb-8 w-full max-w-5xl mx-auto">
        <Outlet />
      </main>

      {/* Floating AI Assistant Button (FAB) */}
      <Link to="/ai-assistant" className="fixed bottom-24 md:bottom-8 right-6 md:right-8 z-50">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.5,
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-primary text-surface rounded-full shadow-lg shadow-primary/30 flex items-center justify-center relative group"
        >
          <Bot size={28} />
          
          {/* Ping effect */}
          <span className="absolute w-full h-full rounded-full bg-primary opacity-20 animate-ping -z-10"></span>
          
          {/* Tooltip on hover */}
          <span className="absolute right-full mr-4 bg-slate-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg opacity-0 whitespace-nowrap group-hover:opacity-100 transition-opacity pointer-events-none">
            Asisten AI
          </span>
        </motion.div>
      </Link>
    </div>
  );
}
