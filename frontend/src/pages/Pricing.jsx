import { motion } from "framer-motion";
import { Check, CheckCircle2, Star, Shield, Zap } from "lucide-react";
import { Card } from "../components/ui/Card";
import { formatCurrency } from "../utils/formatters";

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "49k",
      icon: Shield,
      color: "bg-slate-100 text-slate-600",
      features: ["1 Group Limit", "AI Parsing", "Basic Reports"],
      highlight: false
    },
    {
      name: "Pro",
      price: "99k",
      icon: Zap,
      color: "bg-primary text-surface",
      features: ["Up to 5 Groups", "Custom Labels", "Simple Insights", "Priority Support"],
      highlight: true
    },
    {
      name: "Ultra",
      price: "199k",
      icon: Star,
      color: "bg-gradient-to-br from-indigo-500 to-purple-600 text-white",
      features: ["Unlimited Groups", "Advanced AI Insights", "Auto Reports", "Priority Processing"],
      highlight: false
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-6"
    >
      <div className="text-center px-4 py-6">
        <h2 className="font-serif text-3xl text-primary mb-2">Upgrade Plan</h2>
        <p className="text-sm text-slate-500">Track more groups and unlock AI insights.</p>
      </div>

      <div className="space-y-4">
        {plans.map((plan, idx) => (
          <motion.div 
            key={plan.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
          >
            <Card className={`relative overflow-hidden p-6 ${plan.highlight ? 'border-primary ring-2 ring-primary/20 shadow-lg' : ''}`}>
              {plan.highlight && (
                <div className="absolute top-0 right-0 bg-primary text-surface text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${plan.color}`}>
                  <plan.icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-2xl font-serif font-semibold text-primary">Rp {formatCurrency(plan.price.replace(/\D/g, ''))}</span>
                    {plan.price !== "Custom" && <span className="text-sm text-slate-500 font-medium">/bln</span>}
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-emerald-600" />
                    </div>
                    <span className="text-sm text-slate-600 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-3 rounded-xl font-semibold text-sm transition-all focus:ring-4 ${
                plan.highlight 
                  ? 'bg-primary text-surface hover:bg-primary/90 focus:ring-primary/20 shadow-md' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-100'
              }`}>
                Upgrade to {plan.name}
              </button>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
