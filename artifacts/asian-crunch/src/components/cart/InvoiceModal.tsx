import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, Download, Package, MapPin, Calendar, CreditCard, Building2, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { formatLempiras, COUNTRY_STYLES } from "@/lib/data";
import { PaymentMethod } from "@/lib/cart";

const PAYMENT_ICONS: Record<PaymentMethod, React.ReactNode> = {
  card: <CreditCard className="w-4 h-4 text-blue-400" />,
  transfer: <Building2 className="w-4 h-4 text-purple-400" />,
  cash: <Banknote className="w-4 h-4 text-green-400" />,
};

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  card: "Tarjeta de Crédito / Débito",
  transfer: "Transferencia Bancaria",
  cash: "Efectivo al Recibir",
};

export function InvoiceModal() {
  const { lastOrder, clearLastOrder } = useCart();

  function printInvoice() {
    window.print();
  }

  if (!lastOrder) return null;

  const formattedDate = new Date(lastOrder.date).toLocaleDateString("es-HN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <AnimatePresence>
      {lastOrder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 overflow-y-auto"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-lg bg-card border border-white/10 rounded-3xl overflow-hidden shadow-2xl my-4"
            id="invoice-content"
          >
            {/* Success header */}
            <div className="bg-gradient-to-br from-green-600 to-green-800 p-8 text-center relative">
              <button
                onClick={clearLastOrder}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
              >
                <CheckCircle className="w-16 h-16 text-white mx-auto mb-3" />
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-white">¡Pedido Confirmado!</h2>
              <p className="text-white/80 text-sm mt-1">Tu orden ha sido procesada exitosamente</p>
              <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 inline-block">
                <span className="text-white font-bold text-lg tracking-widest">{lastOrder.orderNumber}</span>
              </div>
            </div>

            {/* Invoice body */}
            <div className="p-6 space-y-5">
              {/* Customer & Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background rounded-xl p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                    <Package className="w-3 h-3" /> CLIENTE
                  </div>
                  <p className="text-white font-semibold text-sm">{lastOrder.userName}</p>
                  <p className="text-muted-foreground text-xs truncate">{lastOrder.userEmail}</p>
                </div>
                <div className="bg-background rounded-xl p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                    <Calendar className="w-3 h-3" /> FECHA
                  </div>
                  <p className="text-white font-semibold text-sm">{formattedDate}</p>
                  <p className="text-green-400 text-xs font-medium mt-0.5">{lastOrder.status}</p>
                </div>
              </div>

              {/* Payment method */}
              <div className="bg-background rounded-xl p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  {PAYMENT_ICONS[lastOrder.paymentMethod]}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{PAYMENT_LABELS[lastOrder.paymentMethod]}</p>
                  <p className="text-muted-foreground text-xs">{lastOrder.paymentDetail}</p>
                </div>
              </div>

              {/* Delivery */}
              <div className="bg-background rounded-xl p-4 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">Entrega a domicilio</p>
                  <p className="text-muted-foreground text-xs">Tegucigalpa, San Pedro Sula o Comayagua · 3-5 días hábiles</p>
                </div>
              </div>

              {/* Items */}
              <div>
                <h3 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">Productos</h3>
                <div className="space-y-2">
                  {lastOrder.items.map((item) => {
                    const style = COUNTRY_STYLES[item.country] || COUNTRY_STYLES["Japón"];
                    return (
                      <div key={item.id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${style.from} ${style.to} border ${style.border} flex items-center justify-center text-xl flex-shrink-0`}>
                          {item.emoji}
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium line-clamp-1">{item.name}</p>
                          <p className="text-muted-foreground text-xs">{item.country} · x{item.quantity}</p>
                        </div>
                        <span className="text-white font-bold text-sm flex-shrink-0">
                          {formatLempiras(item.price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Totals */}
              <div className="bg-background rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-white">{formatLempiras(lastOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Envío</span>
                  <span className="text-white">{formatLempiras(lastOrder.shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-white/10 pt-2 mt-1">
                  <span className="text-white">TOTAL</span>
                  <span className="text-secondary">{formatLempiras(lastOrder.total)}</span>
                </div>
              </div>

              {/* Logo */}
              <div className="flex items-center gap-3 py-3 border-t border-white/5">
                <img src="/logo.jpeg" alt="Asian Crunch" className="w-10 h-10 object-contain rounded-full" />
                <div>
                  <p className="text-white font-bold text-sm">Asian Crunch</p>
                  <p className="text-muted-foreground text-xs">www.asiancrunchhn.com</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  onClick={printInvoice}
                  variant="outline"
                  className="flex-1 border-white/10 text-white hover:bg-white/5 rounded-full gap-2"
                >
                  <Download className="w-4 h-4" /> Imprimir
                </Button>
                <Button
                  onClick={clearLastOrder}
                  className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-full font-bold"
                >
                  Listo
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
