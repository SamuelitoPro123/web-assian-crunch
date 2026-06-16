import { motion } from "framer-motion";
import { Target, Eye, Heart, MapPin, Sparkles, Star } from "lucide-react";

export default function About() {
  const values = [
    { label: "Autenticidad", icon: <Heart className="w-6 h-6" />, desc: "Productos 100% importados y auténticos de Asia." },
    { label: "Calidad Premium", icon: <Sparkles className="w-6 h-6" />, desc: "Solo seleccionamos lo mejor de cada país." },
    { label: "Innovación", icon: <Star className="w-6 h-6" />, desc: "Siempre trayendo lo más nuevo del mercado asiático." },
    { label: "Entregas Rápidas", icon: <MapPin className="w-6 h-6" />, desc: "Envíos a toda Honduras de forma segura y puntual." },
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Title */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-black text-white mb-6"
          >
            Sobre <span className="text-primary">Asian Crunch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Conectando a Honduras con la vibrante cultura de los snacks asiáticos.
          </motion.p>
        </div>

        {/* Historia */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-white/10 rounded-[2rem] p-8 md:p-12 mb-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <h2 className="font-display text-3xl font-bold text-white mb-6">Nuestra Historia</h2>
          <div className="text-lg text-white/70 leading-relaxed">
            <p>
              Asian Crunch nació con la idea de acercar los sabores de Asia a los consumidores hondureños.
              Al observar el creciente interés por la cultura asiática y la dificultad para encontrar snacks
              importados en el mercado local, surgió la oportunidad de crear una tienda en línea especializada
              en productos de países como Japón, Corea del Sur y China.
            </p>
            <p className="mt-4">
              La empresa busca ofrecer una experiencia diferente a través de snacks, dulces y bebidas auténticas,
              permitiendo a los clientes descubrir nuevos sabores de forma fácil, segura y accesible desde
              cualquier parte de Honduras.
            </p>
          </div>
        </motion.div>

        {/* Misión y Visión */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-card to-card/50 border border-white/5 rounded-[2rem] p-8"
          >
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-4">Misión</h3>
            <p className="text-white/70 leading-relaxed">
              Ofrecer a los consumidores una experiencia única a través de la venta de snacks, dulces,
              bebidas y productos asiáticos importados, brindando calidad, variedad y comodidad
              mediante una plataforma de comercio electrónico accesible y segura.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-card to-card/50 border border-white/5 rounded-[2rem] p-8"
          >
            <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-4">Visión</h3>
            <p className="text-white/70 leading-relaxed">
              Ser la tienda en línea líder en Honduras especializada en snacks asiáticos, reconocida por
              su excelente servicio, innovación y capacidad para acercar la cultura gastronómica
              asiática a todos los consumidores.
            </p>
          </motion.div>
        </div>

        {/* Valores */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white mb-8">Nuestros Valores</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-white/5 rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  {v.icon}
                </div>
                <span className="font-bold text-white">{v.label}</span>
                <p className="text-muted-foreground text-xs leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Objetivos */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-card border border-white/10 rounded-[2rem] p-8 md:p-12"
        >
          <h2 className="font-display text-3xl font-bold text-white mb-6">Nuestros Objetivos</h2>
          <ul className="space-y-4">
            {[
              "Incrementar las ventas mediante un canal de comercio electrónico disponible las 24 horas.",
              "Facilitar el acceso de los clientes a productos asiáticos importados desde cualquier parte de Honduras.",
              "Fortalecer el posicionamiento de la marca Asian Crunch en el mercado nacional a través de estrategias digitales.",
            ].map((obj, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-white/70 leading-relaxed">{obj}</p>
              </li>
            ))}
          </ul>
        </motion.div>

      </div>
    </div>
  );
}
