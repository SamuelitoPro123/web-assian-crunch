import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, Sparkles, Zap, Crown, X, CreditCard, Building2, Banknote,
  CheckCircle2, Package, Calendar, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { SubscriptionPlan } from "@/lib/auth";
import { formatLempiras } from "@/lib/data";

const PLANS = [
  {
    id: "basic" as SubscriptionPlan,
    name: "Otaku Starter",
    price: 199,
    icon: <Zap className="w-8 h-8 text-blue-400" />,
    badge: <Zap className="w-3.5 h-3.5" />,
    badgeColor: "bg-blue-500 text-white",
    color: "from-blue-500/20 to-transparent border-blue-500/30",
    buttonColor: "bg-blue-600 hover:bg-blue-700 text-white",
    features: [
      "Caja mensual con 5–7 snacks",
      "Mix de dulces y salados",
      "1 bebida aleatoria",
      "Sticker exclusivo",
    ],
  },
  {
    id: "premium" as SubscriptionPlan,
    name: "Crunch Master",
    price: 349,
    icon: <Sparkles className="w-8 h-8 text-secondary" />,
    badge: <Sparkles className="w-3.5 h-3.5" />,
    badgeColor: "bg-yellow-500 text-black",
    color: "from-secondary/20 to-transparent border-secondary/50",
    buttonColor: "bg-secondary hover:bg-secondary/90 text-black",
    isPopular: true,
    features: [
      "Caja mensual con 10–12 snacks",
      "Productos importados premium",
      "2 bebidas exóticas",
      "Ramen picante garantizado",
      "Pines y stickers holográficos",
      "Envío gratis en Tegucigalpa",
    ],
  },
  {
    id: "vip" as SubscriptionPlan,
    name: "Emperador VIP",
    price: 549,
    icon: <Crown className="w-8 h-8 text-primary" />,
    badge: <Crown className="w-3.5 h-3.5" />,
    badgeColor: "bg-primary text-white",
    color: "from-primary/20 to-transparent border-primary/50",
    buttonColor: "bg-primary hover:bg-primary/90 text-white",
    features: [
      "Caja gigante con +15 productos",
      "Ediciones limitadas de Japón",
      "Snacks tamaño familiar",
      "Gashapon de anime original",
      "Acceso anticipado a productos nuevos",
      "Envío gratis a todo Honduras",
    ],
  },
];

type PayMethod = "card" | "transfer" | "cash";

const PAY_OPTIONS = [
  { id: "card" as PayMethod, label: "Tarjeta de Crédito / Débito", icon: <CreditCard className="w-5 h-5" />, color: "border-blue-500/50 bg-blue-500/10" },
  { id: "transfer" as PayMethod, label: "Transferencia Bancaria", icon: <Building2 className="w-5 h-5" />, color: "border-purple-500/50 bg-purple-500/10" },
  { id: "cash" as PayMethod, label: "Efectivo al Recibir", icon: <Banknote className="w-5 h-5" />, color: "border-green-500/50 bg-green-500/10" },
];

export default function Subscriptions() {
  const { user, subscribe, cancelSub, openAuthModal } = useAuth();

  const [checkoutPlan, setCheckoutPlan] = useState<typeof PLANS[0] | null>(null);
  const [step, setStep] = useState<"pay" | "done">("pay");
  const [payMethod, setPayMethod] = useState<PayMethod | null>(null);
  const [cardName, setCardName] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  const currentPlan = user?.subscription;
  const currentPlanMeta = currentPlan ? PLANS.find((p) => p.id === currentPlan.plan) : null;

  function openCheckout(plan: typeof PLANS[0]) {
    if (!user) { openAuthModal(); return; }
    setCheckoutPlan(plan);
    setStep("pay");
    setPayMethod(null);
    setCardName(""); setCardNum(""); setCardExp(""); setCardCvv("");
  }

  function closeCheckout() {
    setCheckoutPlan(null);
    setStep("pay");
  }

  function formatCardNum(v: string) {
    return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExp(v: string) {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  }

  function canConfirm() {
    if (!payMethod) return false;
    if (payMethod === "card") {
      return cardName.length > 2 && cardNum.replace(/\s/g, "").length === 16 && cardExp.length === 5 && cardCvv.length === 3;
    }
    return true;
  }

  async function handleConfirm() {
    if (!checkoutPlan || !canConfirm()) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1800));
    subscribe(checkoutPlan.id);
    setProcessing(false);
    setStep("done");
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Payment modal */}
      <AnimatePresence>
        {checkoutPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card border border-white/10 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              {step === "done" ? (
                <div className="p-8 text-center space-y-5">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-10 h-10 text-green-400" />
                  </motion.div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">¡Suscripción Activa!</h2>
                    <p className="text-muted-foreground mt-2">
                      Bienvenido al plan <span className="text-secondary font-bold">{checkoutPlan.name}</span>.
                      Tu primera caja llegará en los próximos 5 días hábiles.
                    </p>
                  </div>
                  <div className="bg-background border border-white/10 rounded-2xl p-4 text-left space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Plan</span><span className="text-white font-semibold">{checkoutPlan.name}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Monto mensual</span><span className="text-secondary font-bold">{formatLempiras(checkoutPlan.price)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Próximo cobro</span><span className="text-white">{new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString("es-HN", { day: "numeric", month: "long", year: "numeric" })}</span></div>
                  </div>
                  <Button onClick={closeCheckout} className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full py-6">
                    ¡Genial, gracias!
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between p-5 border-b border-white/10">
                    <div>
                      <p className="text-muted-foreground text-xs">Suscripción mensual</p>
                      <h2 className="font-display text-xl font-bold text-white">{checkoutPlan.name}</h2>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-black text-secondary">{formatLempiras(checkoutPlan.price)}<span className="text-sm font-normal text-muted-foreground">/mes</span></span>
                      <button onClick={closeCheckout} className="text-muted-foreground hover:text-white p-1"><X className="w-5 h-5" /></button>
                    </div>
                  </div>

                  <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
                    <p className="text-muted-foreground text-sm">Selecciona tu método de pago:</p>

                    <div className="space-y-2">
                      {PAY_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setPayMethod(opt.id)}
                          className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border transition-all text-left ${payMethod === opt.id ? opt.color : "border-white/10 bg-background hover:border-white/20"}`}
                        >
                          <span className={payMethod === opt.id ? "text-white" : "text-muted-foreground"}>{opt.icon}</span>
                          <span className={`text-sm font-medium ${payMethod === opt.id ? "text-white" : "text-muted-foreground"}`}>{opt.label}</span>
                          {payMethod === opt.id && <Check className="w-4 h-4 text-white ml-auto" />}
                        </button>
                      ))}
                    </div>

                    <AnimatePresence>
                      {payMethod === "card" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden space-y-2">
                          <Input placeholder="Nombre en la tarjeta" className="bg-background border-white/10 text-white" value={cardName} onChange={(e) => setCardName(e.target.value)} />
                          <Input placeholder="Número de tarjeta" className="bg-background border-white/10 text-white font-mono" value={cardNum} onChange={(e) => setCardNum(formatCardNum(e.target.value))} maxLength={19} />
                          <div className="grid grid-cols-2 gap-2">
                            <Input placeholder="MM/AA" className="bg-background border-white/10 text-white" value={cardExp} onChange={(e) => setCardExp(formatExp(e.target.value))} maxLength={5} />
                            <Input placeholder="CVV" className="bg-background border-white/10 text-white" value={cardCvv} onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))} maxLength={3} />
                          </div>
                          <p className="text-muted-foreground text-xs text-center">🔒 Pago ficticio de demostración</p>
                        </motion.div>
                      )}
                      {payMethod === "transfer" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                          <div className="bg-purple-900/20 border border-purple-500/20 rounded-2xl p-4 text-sm space-y-1.5">
                            <div className="flex justify-between"><span className="text-muted-foreground">Banco</span><span className="text-white">Banco Atlántida</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Cuenta</span><span className="text-white font-mono">1234-5678-9012</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">A nombre de</span><span className="text-white">Asian Crunch S.A.</span></div>
                            <p className="text-muted-foreground text-xs pt-2 border-t border-white/10">Envía el comprobante a ventas@asiancrunchhn.com</p>
                          </div>
                        </motion.div>
                      )}
                      {payMethod === "cash" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                          <div className="bg-green-900/20 border border-green-500/20 rounded-2xl p-4 text-sm text-muted-foreground">
                            Coordinaremos el cobro al momento de entregar tu primera caja. 📦
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="p-5 border-t border-white/10">
                    <Button
                      onClick={handleConfirm}
                      disabled={!canConfirm() || processing}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full py-6 disabled:opacity-50 gap-2"
                    >
                      {processing ? (
                        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Procesando...</>
                      ) : (
                        <><CheckCircle2 className="w-5 h-5" /> Confirmar Suscripción</>
                      )}
                    </Button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 relative z-10">
        {/* Active plan banner */}
        <AnimatePresence>
          {currentPlan && currentPlanMeta && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto mb-12"
            >
              <div className="bg-gradient-to-r from-card to-card border border-secondary/30 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${currentPlanMeta.badgeColor}`}>
                  <span className="scale-150">{currentPlanMeta.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-secondary text-xs font-bold uppercase tracking-wider">Plan Activo</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${currentPlanMeta.badgeColor}`}>{currentPlanMeta.name}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mt-0.5">¡Tu suscripción está activa!</h3>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5" />
                      <span>Activo desde {new Date(currentPlan.since).toLocaleDateString("es-HN", { day: "numeric", month: "long" })}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Próximo cobro: {new Date(currentPlan.nextBilling).toLocaleDateString("es-HN", { day: "numeric", month: "long", year: "numeric" })}</span>
                    </div>
                    <span className="text-secondary font-bold">{formatLempiras(currentPlan.price)}/mes</span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    onClick={() => { const other = PLANS.filter(p => p.id !== currentPlan.plan); if(other.length) openCheckout(other[1] || other[0]); }}
                    variant="outline"
                    size="sm"
                    className="border-white/20 text-white hover:bg-white/5 rounded-full gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5" /> Cambiar plan
                  </Button>
                  <Button
                    onClick={cancelSub}
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:bg-red-500/10 rounded-full text-xs"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-black text-white mb-6"
          >
            La Sorpresa Perfecta <br /> Cada Mes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Únete al club y recibe una cuidadosa selección de la cultura asiática directamente en tu puerta.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan, i) => {
            const isActive = currentPlan?.plan === plan.id;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={`relative bg-card rounded-[2rem] p-8 border bg-gradient-to-b ${plan.color} ${plan.isPopular ? "scale-105 shadow-[0_0_40px_rgba(234,179,8,0.15)] z-10" : ""} ${isActive ? "ring-2 ring-secondary/60" : ""}`}
              >
                {plan.isPopular && !isActive && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-black font-bold px-4 py-1 rounded-full text-sm">
                    Más Popular
                  </div>
                )}
                {isActive && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white font-bold px-4 py-1 rounded-full text-sm flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" /> Plan Activo
                  </div>
                )}

                <div className="mb-8">
                  <div className="mb-4">{plan.icon}</div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{formatLempiras(plan.price)}</span>
                    <span className="text-muted-foreground">/mes</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 bg-white/10 rounded-full p-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-white/80">{feat}</span>
                    </li>
                  ))}
                </ul>

                {isActive ? (
                  <div className={`w-full rounded-full h-14 text-base font-bold flex items-center justify-center gap-2 ${plan.badgeColor}`}>
                    <CheckCircle2 className="w-5 h-5" /> Suscrito
                  </div>
                ) : (
                  <Button
                    onClick={() => openCheckout(plan)}
                    className={`w-full rounded-full h-14 text-lg font-bold ${plan.buttonColor}`}
                  >
                    {currentPlan ? "Cambiar a este plan" : "Elegir Plan"}
                  </Button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
