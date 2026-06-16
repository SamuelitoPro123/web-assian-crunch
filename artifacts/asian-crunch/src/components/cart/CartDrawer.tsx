import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, ShoppingBag, Minus, Plus, Trash2, ArrowRight,
  CreditCard, Building2, Banknote, Check, ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { formatLempiras, COUNTRY_STYLES } from "@/lib/data";
import { PaymentMethod } from "@/lib/cart";

type Step = "cart" | "payment";

interface PaymentOption {
  id: PaymentMethod;
  label: string;
  icon: React.ReactNode;
  desc: string;
  color: string;
}

const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: "card",
    label: "Tarjeta de Crédito / Débito",
    icon: <CreditCard className="w-5 h-5" />,
    desc: "Visa, Mastercard, American Express",
    color: "border-blue-500/50 bg-blue-500/10",
  },
  {
    id: "transfer",
    label: "Transferencia Bancaria",
    icon: <Building2 className="w-5 h-5" />,
    desc: "Banco Atlántida, BAC, Ficohsa",
    color: "border-purple-500/50 bg-purple-500/10",
  },
  {
    id: "cash",
    label: "Efectivo al Recibir",
    icon: <Banknote className="w-5 h-5" />,
    desc: "Paga cuando llegue tu pedido",
    color: "border-green-500/50 bg-green-500/10",
  },
];

export function CartDrawer() {
  const { items, count, total, showCart, closeCart, removeItem, updateQty, checkout } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  function resetPayment() {
    setStep("cart");
    setSelectedMethod(null);
    setCardName("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
  }

  function handleClose() {
    closeCart();
    setTimeout(resetPayment, 400);
  }

  function goToPayment() {
    setStep("payment");
  }

  function formatCardNumber(val: string) {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }

  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  }

  function canConfirm(): boolean {
    if (!selectedMethod) return false;
    if (selectedMethod === "card") {
      return cardName.length > 2 && cardNumber.replace(/\s/g, "").length === 16 && cardExpiry.length === 5 && cardCvv.length === 3;
    }
    return true;
  }

  async function handleConfirmPayment() {
    if (!selectedMethod || !canConfirm()) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));

    let detail = "";
    if (selectedMethod === "card") {
      detail = `**** **** **** ${cardNumber.replace(/\s/g, "").slice(-4)} — ${cardName}`;
    } else if (selectedMethod === "transfer") {
      detail = "Transferencia bancaria — confirmación pendiente";
    } else {
      detail = "Pago en efectivo al recibir";
    }

    checkout(selectedMethod, detail);
    setProcessing(false);
    resetPayment();
  }

  return (
    <AnimatePresence>
      {showCart && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-[95] bg-card border-l border-white/10 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 flex-shrink-0">
              <div className="flex items-center gap-3">
                {step === "payment" && (
                  <button onClick={() => setStep("cart")} className="text-muted-foreground hover:text-white mr-1">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}
                <ShoppingBag className="w-6 h-6 text-primary" />
                <h2 className="font-display text-xl font-bold text-white">
                  {step === "cart" ? "Tu Carrito" : "Método de Pago"}
                </h2>
                {step === "cart" && count > 0 && (
                  <span className="bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {count}
                  </span>
                )}
              </div>
              <button onClick={handleClose} className="text-muted-foreground hover:text-white transition-colors p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* STEP: CART */}
            <AnimatePresence mode="wait">
              {step === "cart" ? (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex-1 overflow-y-auto p-4 space-y-3"
                >
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-20">
                      <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
                      <p className="text-muted-foreground text-lg">Tu carrito está vacío</p>
                      <p className="text-muted-foreground text-sm">Agrega productos del catálogo</p>
                      <Button onClick={handleClose} className="bg-primary text-white rounded-full mt-2">
                        Explorar Productos
                      </Button>
                    </div>
                  ) : (
                    <AnimatePresence initial={false}>
                      {items.map((item) => {
                        const style = COUNTRY_STYLES[item.country] || COUNTRY_STYLES["Japón"];
                        return (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20, height: 0 }}
                            className="bg-background border border-white/5 rounded-2xl p-4 flex gap-4"
                          >
                            <div className={`w-16 h-16 bg-gradient-to-br ${style.from} ${style.to} border ${style.border} rounded-xl flex items-center justify-center flex-shrink-0 text-3xl`}>
                              {item.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white font-semibold text-sm line-clamp-2 leading-tight">{item.name}</p>
                              <p className="text-muted-foreground text-xs mt-0.5">{item.country}</p>
                              <p className="text-secondary font-bold text-sm mt-1">{formatLempiras(item.price)}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  onClick={() => updateQty(item.id, item.quantity - 1)}
                                  className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-white font-bold text-sm w-5 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => updateQty(item.id, item.quantity + 1)}
                                  className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                                <button onClick={() => removeItem(item.id)} className="ml-auto text-red-400 hover:text-red-300 transition-colors">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  )}
                </motion.div>
              ) : (
                /* STEP: PAYMENT */
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex-1 overflow-y-auto p-5 space-y-4"
                >
                  <p className="text-muted-foreground text-sm">Selecciona cómo quieres pagar tu pedido:</p>

                  {/* Payment method selector */}
                  <div className="space-y-3">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedMethod(opt.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${
                          selectedMethod === opt.id
                            ? `${opt.color} border-opacity-100`
                            : "border-white/10 bg-background hover:border-white/20"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${selectedMethod === opt.id ? "text-white" : "text-muted-foreground"}`}>
                          {opt.icon}
                        </div>
                        <div className="flex-1">
                          <p className={`font-semibold text-sm ${selectedMethod === opt.id ? "text-white" : "text-muted-foreground"}`}>
                            {opt.label}
                          </p>
                          <p className="text-muted-foreground text-xs mt-0.5">{opt.desc}</p>
                        </div>
                        {selectedMethod === opt.id && (
                          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Card form */}
                  <AnimatePresence>
                    {selectedMethod === "card" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 overflow-hidden"
                      >
                        <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-white/10 rounded-2xl p-4 space-y-3">
                          <Input
                            placeholder="Nombre en la tarjeta"
                            className="bg-background border-white/10 text-white placeholder:text-muted-foreground"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                          />
                          <Input
                            placeholder="Número de tarjeta"
                            className="bg-background border-white/10 text-white placeholder:text-muted-foreground font-mono"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                            maxLength={19}
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              placeholder="MM/AA"
                              className="bg-background border-white/10 text-white placeholder:text-muted-foreground"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                              maxLength={5}
                            />
                            <Input
                              placeholder="CVV"
                              className="bg-background border-white/10 text-white placeholder:text-muted-foreground"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                              maxLength={3}
                            />
                          </div>
                        </div>
                        <p className="text-muted-foreground text-xs text-center">
                          🔒 Tus datos están protegidos. Este es un pago ficticio de demostración.
                        </p>
                      </motion.div>
                    )}
                    {selectedMethod === "transfer" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-purple-900/20 border border-purple-500/20 rounded-2xl p-4 space-y-2">
                          <p className="text-white font-semibold text-sm">Datos para transferencia:</p>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between"><span className="text-muted-foreground">Banco:</span><span className="text-white">Banco Atlántida</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Cuenta:</span><span className="text-white font-mono">1234-5678-9012</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Nombre:</span><span className="text-white">Asian Crunch S.A.</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">RTN:</span><span className="text-white font-mono">08011996123456</span></div>
                          </div>
                          <p className="text-muted-foreground text-xs pt-2 border-t border-white/10">
                            Envía el comprobante a ventas@asiancrunchhn.com para confirmar tu pedido.
                          </p>
                        </div>
                      </motion.div>
                    )}
                    {selectedMethod === "cash" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-green-900/20 border border-green-500/20 rounded-2xl p-4 text-sm">
                          <p className="text-white font-semibold mb-2">Pago en efectivo al recibir</p>
                          <p className="text-muted-foreground leading-relaxed">
                            Ten listo el monto exacto al momento de la entrega. Nuestro repartidor pasará en
                            un plazo de 3 a 5 días hábiles. ¡Te avisaremos antes de llegar! 📦
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/10 p-6 space-y-4 flex-shrink-0">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-white">{formatLempiras(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Envío</span>
                    <span className="text-white">L. 80.00</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-white/10 pt-2">
                    <span className="text-white">Total</span>
                    <span className="text-secondary">{formatLempiras(total + 80)}</span>
                  </div>
                </div>

                {step === "cart" ? (
                  <Button
                    onClick={goToPayment}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full py-6 text-base shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center gap-2"
                  >
                    Elegir Método de Pago <ArrowRight className="w-5 h-5" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleConfirmPayment}
                    disabled={!canConfirm() || processing}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full py-6 text-base shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Procesando...
                      </>
                    ) : (
                      <>
                        <Check className="w-5 h-5" /> Confirmar Compra
                      </>
                    )}
                  </Button>
                )}
                <p className="text-center text-muted-foreground text-xs">
                  Pago seguro — Envíos a toda Honduras
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
