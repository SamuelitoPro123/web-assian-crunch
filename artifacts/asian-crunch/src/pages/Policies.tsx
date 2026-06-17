import { useState } from "react";
import { motion } from "framer-motion";
import { Truck, RefreshCw, CreditCard, ShieldCheck, Clock, MapPin, Package, AlertTriangle } from "lucide-react";

const SECTIONS = [
  { id: "envios", label: "Política de Envíos", icon: <Truck className="w-4 h-4" /> },
  { id: "devoluciones", label: "Cambios y Devoluciones", icon: <RefreshCw className="w-4 h-4" /> },
  { id: "pagos", label: "Métodos de Pago", icon: <CreditCard className="w-4 h-4" /> },
  { id: "seguridad", label: "Seguridad y Privacidad", icon: <ShieldCheck className="w-4 h-4" /> },
];

export default function Policies() {
  const [active, setActive] = useState("envios");

  function scrollTo(id: string) {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      {/* Header */}
      <div className="bg-card py-16 border-b border-white/5 mb-12">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 px-4 py-2 rounded-full mb-6"
          >
            <ShieldCheck className="w-4 h-4 text-secondary" />
            <span className="text-secondary text-sm font-bold">TRANSPARENCIA</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold text-white mb-4"
          >
            Políticas de la Tienda
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Información clara y honesta sobre cómo operamos. Tu confianza es lo más importante para nosotros.
          </motion.p>
          <p className="text-muted-foreground text-xs mt-4">Última actualización: Junio 2026</p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl flex flex-col lg:flex-row gap-8">
        {/* Sticky sidebar nav */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-28 bg-card border border-white/10 rounded-2xl p-4 space-y-1">
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider px-3 py-2">
              Secciones
            </p>
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                  active === s.id
                    ? "bg-primary/15 text-primary font-semibold"
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                }`}
              >
                <span className={active === s.id ? "text-primary" : ""}>{s.icon}</span>
                {s.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 space-y-14">
          {/* ENVÍOS */}
          <section id="envios">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                  <Truck className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">Política de Envíos</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-card border border-white/10 rounded-2xl p-5">
                  <Clock className="w-6 h-6 text-secondary mb-3" />
                  <h3 className="text-white font-bold mb-2">Tiempos de Entrega</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex justify-between"><span>Tegucigalpa (MDC)</span><span className="text-white font-medium">2–3 días hábiles</span></li>
                    <li className="flex justify-between"><span>San Pedro Sula</span><span className="text-white font-medium">3–4 días hábiles</span></li>
                    <li className="flex justify-between"><span>Comayagua, La Ceiba</span><span className="text-white font-medium">3–5 días hábiles</span></li>
                    <li className="flex justify-between"><span>Interior del país</span><span className="text-white font-medium">5–8 días hábiles</span></li>
                  </ul>
                  <p className="text-xs text-muted-foreground/60 mt-3 pt-3 border-t border-white/5">
                    Los tiempos cuentan desde la confirmación del pago. Días no hábiles (feriados y fines de semana) no se contabilizan.
                  </p>
                </div>
                <div className="bg-card border border-white/10 rounded-2xl p-5">
                  <MapPin className="w-6 h-6 text-primary mb-3" />
                  <h3 className="text-white font-bold mb-2">Zonas y Costos</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex justify-between"><span>Ciudades principales</span><span className="text-white font-medium">L. 80.00</span></li>
                    <li className="flex justify-between"><span>Interior del país</span><span className="text-white font-medium">L. 120.00</span></li>
                    <li className="flex justify-between"><span>Pedidos &gt; L. 800</span><span className="text-green-400 font-bold">Envío gratis ✓</span></li>
                    <li className="flex justify-between"><span>Suscriptores VIP</span><span className="text-secondary font-bold">Tarifa preferencial</span></li>
                  </ul>
                  <p className="text-xs text-muted-foreground/60 mt-3 pt-3 border-t border-white/5">
                    El costo de envío se calcula automáticamente en el carrito antes de confirmar tu pedido.
                  </p>
                </div>
              </div>

              <div className="bg-card border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Package className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Empaque y Manejo de Paquetes</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Todos los pedidos se empacan con cuidado profesional: bolsas burbuja, relleno de papel kraft y cajas de cartón rígido. Los productos de vidrio (Ramune, bebidas en botella) reciben protección adicional con espuma. El exterior de la caja no indica el contenido por razones de seguridad durante el transporte.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Paquetes Dañados en Tránsito</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Si tu paquete llega con signos evidentes de daño externo, toma fotos del embalaje y el contenido <strong className="text-white">antes de abrir completamente el paquete</strong> y contáctanos en las primeras 24 horas. Gestionamos un reenvío o reembolso sin costo adicional para el cliente.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Seguimiento del Pedido</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Una vez despachado tu pedido, te enviamos el número de guía por WhatsApp y correo electrónico para que puedas hacer seguimiento en tiempo real. También puedes revisar el estado de tu pedido en la sección "Mis Órdenes" de tu cuenta.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* DEVOLUCIONES */}
          <section id="devoluciones">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">Política de Cambios y Devoluciones</h2>
              </div>

              <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-2xl p-5 mb-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-yellow-300 font-bold mb-1">Nota sobre productos alimenticios</h4>
                    <p className="text-yellow-200/70 text-sm leading-relaxed">
                      Por razones de <strong className="text-yellow-200">higiene, frescura y seguridad alimentaria</strong>, la política general de Asia Crunch es que <strong className="text-yellow-200">no se aceptan devoluciones ni cambios</strong> una vez que el pedido ha sido entregado y el producto está en buen estado. Esto aplica a todos los snacks, dulces y bebidas del catálogo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-bold text-lg">Casos en que SÍ aceptamos devolución o reembolso:</h3>
                <div className="grid gap-3">
                  {[
                    {
                      title: "Producto dañado o en mal estado",
                      desc: "Si el producto llegó aplastado, con embalaje roto o con signos de deterioro durante el transporte. Requiere fotos dentro de las 24h de recibido.",
                    },
                    {
                      title: "Producto vencido al momento de la entrega",
                      desc: "Si la fecha de vencimiento del producto ya estaba expirada al momento de recibirlo. Verificamos cada lote antes de despachar, pero podría ocurrir un error.",
                    },
                    {
                      title: "Error en el pedido (producto incorrecto)",
                      desc: "Si recibiste un producto diferente al que ordenaste. Te enviamos el producto correcto sin costo adicional o te reembolsamos.",
                    },
                    {
                      title: "Pedido incompleto",
                      desc: "Si faltaron productos en tu paquete. Revisamos tu orden y enviamos los faltantes de inmediato.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="bg-card border border-green-500/20 rounded-xl p-4 flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-400 text-xs font-bold">✓</span>
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{item.title}</p>
                        <p className="text-muted-foreground text-sm mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-card border border-white/10 rounded-2xl p-5 mt-4">
                  <h4 className="text-white font-bold mb-3">Proceso para solicitar devolución</h4>
                  <ol className="space-y-2 text-sm text-muted-foreground">
                    {[
                      "Toma fotos del producto y del empaque dentro de las primeras 24 horas de recibido.",
                      'Envía las fotos junto con tu número de orden al WhatsApp +504 1234-5678 o correo ventas@asiancrunchhn.com.',
                      "Nuestro equipo revisa tu caso en un máximo de 48 horas hábiles.",
                      "Si aplica, procesamos el reenvío o reembolso en 3–5 días hábiles.",
                    ].map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </section>

          {/* PAGOS */}
          <section id="pagos">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">Métodos de Pago</h2>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                {[
                  {
                    title: "Tarjeta de Crédito / Débito",
                    desc: "Visa, Mastercard y American Express. Pago procesado de forma inmediata y segura.",
                    icon: "💳",
                    color: "border-blue-500/30 bg-blue-500/5",
                  },
                  {
                    title: "Transferencia Bancaria",
                    desc: "Banco Atlántida, BAC, Ficohsa y Banpais. Tu pedido se confirma al verificar el comprobante.",
                    icon: "🏦",
                    color: "border-purple-500/30 bg-purple-500/5",
                  },
                  {
                    title: "Efectivo al Recibir",
                    desc: "Disponible para pedidos en Tegucigalpa y SPS. Ten listo el monto exacto al momento de la entrega.",
                    icon: "💵",
                    color: "border-green-500/30 bg-green-500/5",
                  },
                ].map((m, i) => (
                  <div key={i} className={`border rounded-2xl p-5 ${m.color}`}>
                    <span className="text-3xl">{m.icon}</span>
                    <h3 className="text-white font-bold mt-3 mb-2 text-sm">{m.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-card border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-white font-bold">Seguridad en las Transacciones</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  {[
                    { icon: "🔒", text: "Conexión cifrada SSL/TLS en todo el sitio" },
                    { icon: "🛡️", text: "Cumplimiento con estándar PCI-DSS para tarjetas" },
                    { icon: "🚫", text: "No almacenamos datos de tarjetas en nuestros servidores" },
                    { icon: "📱", text: "Autenticación de dos factores disponible en tu cuenta" },
                    { icon: "🔍", text: "Monitoreo antifraude en tiempo real en cada transacción" },
                    { icon: "✅", text: "Confirmación por correo en cada compra realizada" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-muted-foreground">
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>

          {/* SEGURIDAD */}
          <section id="seguridad">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">Seguridad y Privacidad de Datos</h2>
              </div>

              <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                <div className="bg-card border border-white/10 rounded-2xl p-6">
                  <h3 className="text-white font-bold text-base mb-3">¿Qué datos recopilamos?</h3>
                  <p className="mb-3">Al crear tu cuenta y realizar compras, recopilamos:</p>
                  <ul className="space-y-1.5 list-disc list-inside">
                    <li>Nombre completo y dirección de correo electrónico</li>
                    <li>Dirección de entrega y número de teléfono</li>
                    <li>Historial de pedidos y preferencias de productos</li>
                    <li>Información de pago (procesada por pasarelas certificadas, nunca almacenada directamente)</li>
                  </ul>
                </div>

                <div className="bg-card border border-white/10 rounded-2xl p-6">
                  <h3 className="text-white font-bold text-base mb-3">¿Cómo usamos tu información?</h3>
                  <ul className="space-y-1.5 list-disc list-inside">
                    <li>Para procesar, enviar y hacer seguimiento a tus pedidos</li>
                    <li>Para comunicarnos contigo sobre el estado de tus compras</li>
                    <li>Para enviarte promociones y novedades <strong className="text-white">(solo con tu consentimiento)</strong></li>
                    <li>Para mejorar nuestro catálogo y servicio al cliente</li>
                  </ul>
                </div>

                <div className="bg-card border border-white/10 rounded-2xl p-6">
                  <h3 className="text-white font-bold text-base mb-3">Tus derechos</h3>
                  <p className="mb-3">Bajo la legislación hondureña de protección de datos y principios GDPR, tienes derecho a:</p>
                  <ul className="space-y-1.5 list-disc list-inside">
                    <li><strong className="text-white">Acceder</strong> a los datos que tenemos sobre ti</li>
                    <li><strong className="text-white">Rectificar</strong> datos incorrectos o desactualizados</li>
                    <li><strong className="text-white">Eliminar</strong> tu cuenta y datos personales en cualquier momento</li>
                    <li><strong className="text-white">Oponerte</strong> al uso de tus datos para marketing</li>
                  </ul>
                  <p className="mt-3">Para ejercer cualquiera de estos derechos, escríbenos a <span className="text-secondary">privacidad@asiancrunchhn.com</span></p>
                </div>

                <div className="bg-card border border-white/10 rounded-2xl p-6">
                  <h3 className="text-white font-bold text-base mb-3">Cookies</h3>
                  <p>
                    Utilizamos cookies técnicas esenciales para que el sitio funcione (carrito, sesión). También usamos cookies de análisis anónimo para mejorar la experiencia. <strong className="text-white">No usamos cookies de publicidad de terceros.</strong> Puedes deshabilitar las cookies no esenciales desde la configuración de tu navegador.
                  </p>
                </div>
              </div>
            </motion.div>
          </section>
        </main>
      </div>
    </div>
  );
}
