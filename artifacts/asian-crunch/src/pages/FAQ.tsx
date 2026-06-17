import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Package, CreditCard, Truck, RefreshCw, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

const FAQS = [
  {
    category: "Pedidos",
    icon: <Package className="w-5 h-5" />,
    color: "text-red-400",
    items: [
      {
        q: "¿Cómo hago un pedido en Asian Crunch?",
        a: "Es muy sencillo: explora nuestro catálogo, agrega los productos que quieras a tu carrito, y haz clic en \"Elegir Método de Pago\". Elige cómo pagar, confirma tu compra y recibirás un número de pedido. ¡Listo!",
      },
      {
        q: "¿Necesito crear una cuenta para comprar?",
        a: "Sí, necesitas registrarte para realizar pedidos. Esto nos permite darte seguimiento a tu pedido, guardar tu historial de compras y enviarte actualizaciones sobre el estado de tu envío.",
      },
      {
        q: "¿Puedo modificar o cancelar mi pedido después de hacerlo?",
        a: "Puedes cancelar o modificar tu pedido dentro de las primeras 2 horas de haberlo realizado. Después de ese tiempo, el pedido entra a proceso de preparación y ya no es posible modificarlo. Contáctanos lo antes posible por WhatsApp si necesitas hacer cambios.",
      },
      {
        q: "¿Cómo sé que mi pedido fue confirmado?",
        a: "Al completar tu compra verás una factura con número de pedido en pantalla. También te llegará una notificación a tu correo electrónico con los detalles de tu orden. Puedes revisar el estado de todos tus pedidos en la sección \"Mis Órdenes\" de tu perfil.",
      },
    ],
  },
  {
    category: "Envíos",
    icon: <Truck className="w-5 h-5" />,
    color: "text-orange-400",
    items: [
      {
        q: "¿A qué partes de Honduras hacen envíos?",
        a: "Enviamos a todo el territorio hondureño: Tegucigalpa, San Pedro Sula, Comayagua, La Ceiba, Choloma, Siguatepeque y más. Para municipios y aldeas rurales, coordinamos el envío con transportistas locales. Consulta disponibilidad por WhatsApp.",
      },
      {
        q: "¿Cuánto tiempo tarda en llegar mi pedido?",
        a: "Para Tegucigalpa, SPS y ciudades principales: de 3 a 5 días hábiles. Para el interior del país puede tardar de 5 a 8 días hábiles. Te notificamos cuando tu pedido salga de nuestras instalaciones.",
      },
      {
        q: "¿Cuánto cuesta el envío?",
        a: "El costo estándar de envío es de L. 80.00 a cualquier parte de Honduras. Los pedidos superiores a L. 800.00 tienen envío gratis a ciudades principales. Los miembros de nuestros planes de suscripción tienen envíos con tarifa preferencial.",
      },
      {
        q: "¿Cómo empaca Asian Crunch los productos?",
        a: "Empacamos todos los productos con material protector (burbujas, cinta y cajas rígidas) para evitar daños durante el traslado. Los productos frágiles o de vidrio (como el Ramune) tienen protección extra. Si tu paquete llega dañado, contáctanos de inmediato con fotos.",
      },
    ],
  },
  {
    category: "Devoluciones",
    icon: <RefreshCw className="w-5 h-5" />,
    color: "text-yellow-400",
    items: [
      {
        q: "¿Puedo devolver un producto si no me gustó?",
        a: "Por normas de higiene y seguridad alimentaria, no aceptamos devoluciones de productos que ya fueron entregados y están en buen estado. Sí gestionamos cambios o reembolsos si el producto llegó dañado, vencido o fue un error de empaque de nuestra parte.",
      },
      {
        q: "¿Qué hago si mi pedido llegó incompleto o con productos incorrectos?",
        a: "Contáctanos dentro de las primeras 24 horas de recibir el pedido, enviando fotos del contenido del paquete a nuestro WhatsApp o correo ventas@asiancrunchhn.com. Resolvemos el problema enviando los productos faltantes o correctos sin costo adicional.",
      },
      {
        q: "¿Cómo tramito un reembolso?",
        a: "Si aplicas para reembolso (producto dañado, vencido o error nuestro), te devolvemos el monto en 3 a 5 días hábiles al mismo método de pago que usaste. También podemos ofrecerte un crédito en tienda con 10% extra de bonus.",
      },
    ],
  },
  {
    category: "Pagos",
    icon: <CreditCard className="w-5 h-5" />,
    color: "text-blue-400",
    items: [
      {
        q: "¿Qué métodos de pago aceptan?",
        a: "Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), transferencias bancarias (Banco Atlántida, BAC, Ficohsa, Banpais) y efectivo al momento de la entrega para pedidos dentro de Tegucigalpa y SPS.",
      },
      {
        q: "¿Es seguro pagar con tarjeta en su sitio?",
        a: "Sí. Usamos protocolos de seguridad SSL y todas las transacciones están encriptadas. No almacenamos los datos de tu tarjeta en nuestros servidores. Trabajamos con pasarelas de pago certificadas bajo estándar PCI-DSS.",
      },
      {
        q: "¿Puedo pagar en cuotas?",
        a: "Actualmente no ofrecemos financiamiento directo, pero muchas tarjetas de crédito te permiten diferir el pago con tu banco. Consulta a tu entidad financiera sobre opciones de pago en cuotas.",
      },
      {
        q: "¿Qué hago si mi pago fue rechazado?",
        a: "Verifica que los datos de tu tarjeta sean correctos y que tengas fondos disponibles. Si el problema persiste, prueba con otro método de pago o contáctanos. A veces los bancos bloquean transacciones en línea por seguridad — llama a tu banco para autorizarlo.",
      },
    ],
  },
  {
    category: "Productos",
    icon: <ShieldCheck className="w-5 h-5" />,
    color: "text-emerald-400",
    items: [
      {
        q: "¿Los productos son originales e importados?",
        a: "Sí. Todos nuestros productos son 100% auténticos e importados directamente desde Japón, Corea del Sur, China y Tailandia. Trabajamos con distribuidores oficiales y verificamos la autenticidad de cada lote recibido.",
      },
      {
        q: "¿Los productos vienen con información en español?",
        a: "La mayoría de los productos vienen en su empaque original en japonés, coreano, chino o tailandés. Incluimos una tarjeta informativa en español con ingredientes, instrucciones de uso y fecha de vencimiento para cada producto.",
      },
      {
        q: "¿Cómo verifico si un producto está disponible?",
        a: "El catálogo en línea siempre muestra los productos disponibles en stock. Si un producto está agotado, lo indicamos claramente. Puedes suscribirte a notificaciones de reabastecimiento desde la página del producto.",
      },
      {
        q: "¿Qué hago con alergias alimentarias?",
        a: "Revisa siempre la tarjeta de ingredientes incluida en tu pedido. Muchos productos asiáticos contienen gluten, mariscos, nueces y lácteos. Si tienes dudas específicas sobre un producto, consúltanos antes de comprar. La seguridad de nuestros clientes es prioridad.",
      },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 p-5 text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-white font-semibold text-sm leading-relaxed">{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 mt-0.5">
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-white/5 pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const displayed = activeCategory
    ? FAQS.filter((g) => g.category === activeCategory)
    : FAQS;

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      {/* Header */}
      <div className="bg-card py-16 border-b border-white/5 mb-12">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-6"
          >
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-bold">SOPORTE</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold text-white mb-4"
          >
            Preguntas Frecuentes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Todo lo que necesitas saber antes, durante y después de tu compra.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        {/* Category filter pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
              !activeCategory
                ? "bg-primary text-white border-primary"
                : "text-muted-foreground border-white/10 hover:border-white/30 hover:text-white"
            }`}
          >
            Todas
          </button>
          {FAQS.map((g) => (
            <button
              key={g.category}
              onClick={() => setActiveCategory(g.category === activeCategory ? null : g.category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border flex items-center gap-1.5 ${
                activeCategory === g.category
                  ? "bg-white/10 text-white border-white/30"
                  : "text-muted-foreground border-white/10 hover:border-white/30 hover:text-white"
              }`}
            >
              <span className={g.color}>{g.icon}</span>
              {g.category}
            </button>
          ))}
        </div>

        {/* FAQ Groups */}
        <div className="space-y-10">
          {displayed.map((group, gi) => (
            <motion.section
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.05 }}
            >
              <div className={`flex items-center gap-3 mb-4 ${group.color}`}>
                {group.icon}
                <h2 className="font-display text-xl font-bold text-white">{group.category}</h2>
              </div>
              <div className="space-y-3">
                {group.items.map((item, i) => (
                  <AccordionItem key={i} q={item.q} a={item.a} />
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* CTA at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-card border border-white/10 rounded-3xl p-8 text-center"
        >
          <HelpCircle className="w-10 h-10 text-primary mx-auto mb-4" />
          <h3 className="font-display text-2xl font-bold text-white mb-2">¿No encontraste tu respuesta?</h3>
          <p className="text-muted-foreground mb-6">
            Nuestro equipo responde en menos de 2 horas en horario de atención.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/50412345678"
              target="_blank"
              rel="noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-full transition-colors inline-flex items-center gap-2 justify-center"
            >
              💬 WhatsApp
            </a>
            <Link href="/contacto">
              <button className="bg-primary hover:bg-primary/90 text-white font-bold px-6 py-3 rounded-full transition-colors">
                Formulario de Contacto
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
