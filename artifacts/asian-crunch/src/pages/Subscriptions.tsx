import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Subscriptions() {
  const plans = [
    {
      id: "basic",
      name: "Otaku Starter",
      price: "L. 199",
      period: "/mes",
      icon: <Zap className="w-8 h-8 text-blue-400" />,
      color: "from-blue-500/20 to-transparent border-blue-500/30",
      buttonColor: "bg-blue-600 hover:bg-blue-700 text-white",
      features: [
        "Caja mensual con 5-7 snacks",
        "Mix de dulces y salados",
        "1 bebida aleatoria",
        "Sticker exclusivo",
      ]
    },
    {
      id: "premium",
      name: "Crunch Master",
      price: "L. 349",
      period: "/mes",
      icon: <Sparkles className="w-8 h-8 text-secondary" />,
      color: "from-secondary/20 to-transparent border-secondary/50",
      buttonColor: "bg-secondary hover:bg-secondary/90 text-black",
      isPopular: true,
      features: [
        "Caja mensual con 10-12 snacks",
        "Productos importados premium",
        "2 bebidas exóticas",
        "Ramen picante garantizado",
        "Pines y stickers holográficos",
        "Envío gratis en Tegucigalpa"
      ]
    },
    {
      id: "vip",
      name: "Emperador VIP",
      price: "L. 549",
      period: "/mes",
      icon: <Crown className="w-8 h-8 text-primary" />,
      color: "from-primary/20 to-transparent border-primary/50",
      buttonColor: "bg-primary hover:bg-primary/90 text-white",
      features: [
        "Caja gigante con +15 productos",
        "Ediciones limitadas de Japón",
        "Snacks tamaño familiar",
        "Gashapon de anime original",
        "Acceso anticipado a productos nuevos",
        "Envío gratis a todo Honduras"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-black text-white mb-6"
          >
            La Sorpresa Perfecta <br/> Cada Mes
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Ahorra tiempo y dinero. Únete al club y recibe una cuidadosa selección de la cultura asiática directamente en tu puerta.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className={`relative bg-card rounded-[2rem] p-8 border bg-gradient-to-b ${plan.color} ${plan.isPopular ? 'scale-105 shadow-[0_0_40px_rgba(234,179,8,0.15)] z-10' : ''}`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-black font-bold px-4 py-1 rounded-full text-sm">
                  Más Popular
                </div>
              )}
              
              <div className="mb-8">
                <div className="mb-4">{plan.icon}</div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 bg-white/10 rounded-full p-0.5">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className={`w-full rounded-full h-14 text-lg font-bold ${plan.buttonColor}`}>
                Elegir Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
