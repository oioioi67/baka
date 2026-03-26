import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Bot, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Onboarding() {
  const steps = [
    { icon: Bot, title: "Add Bot to WhatsApp", desc: "Save our number to your contacts" },
    { icon: MessageCircle, title: "Invite to Group", desc: "Add the bot to any group you want to track" },
    { icon: CheckCircle2, title: "Start Chatting", desc: "Type 'Bayar supplier 1 juta' and let AI do the rest" }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pt-12 pb-8 px-6 absolute inset-0 z-[100]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 flex flex-col items-center justify-center -mt-10"
      >
        <div className="w-20 h-20 bg-primary rounded-3xl mb-8 flex items-center justify-center shadow-[0_8px_30px_rgba(27,67,50,0.3)] -rotate-3">
          <MessageCircle size={36} className="text-surface" />
        </div>
        
        <h1 className="font-serif text-4xl text-center text-primary leading-tight mb-4">
          Track Cashflow From <span className="text-emerald-600 italic">WhatsApp</span>
        </h1>
        
        <p className="text-center text-slate-500 mb-12 max-w-sm px-4">
          The smartest AI-driven financial tracker that lives directly inside your chats.
        </p>

        <div className="space-y-6 w-full max-w-sm mb-12">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15 + 0.3 }}
              className="flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-slate-100 text-primary">
                <step.icon size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm mb-0.5">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="w-full max-w-sm mx-auto mt-auto"
      >
        <Link 
          to="/"
          className="w-full bg-primary text-surface py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/25 hover:bg-primary/95 transition-all focus:ring-4 focus:ring-primary/20"
        >
          <span>Connect WhatsApp</span>
          <ArrowRight size={18} />
        </Link>
      </motion.div>
    </div>
  );
}
