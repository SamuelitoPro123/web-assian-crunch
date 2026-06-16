import { motion } from "framer-motion";
import { Target, Eye, Heart, MapPin, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-5xl">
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

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-white/10 rounded-[2rem] p-8 md:p-12 mb-12"
        >
          <h2 className="font-display text-3xl font-bold text-white mb-6">Nuestra Historia</h2>
          <div className="text-lg text-white/70 space-y-4 leading-relaxed">
            <p>
              Asian Crunch nació de la pasión de un grupo de jóvenes hondureños fanáticos del anime, el gaming y la cultura pop asiática. Nos dimos cuenta de que cada vez que veíamos a nuestros personajes favoritos disfrutar de un snack en pantalla, queríamos probarlo, pero era casi imposible encontrarlo en nuestro país.
            </p>
            <p>
              Decidimos cambiar eso. Comenzamos importando pequeñas cajas para amigos y rápidamente nos convertimos en la tienda virtual líder especializada en snacks, dulces y bebidas exóticas de Japón, Corea del Sur, China y Tailandia.
            </p>
          </div>
        </motion.div>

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
              Ofrecer una experiencia única de consumo de snacks asiáticos a través de una selección de alta calidad, variedad inigualable y comodidad en la entrega, acercando la cultura asiática al paladar de los hondureños.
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
              Ser la tienda virtual líder y el principal referente en Honduras en la comercialización de snacks y productos asiáticos, creando una comunidad vibrante de amantes de la cultura oriental en todo el país.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white mb-8">Nuestros Valores</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Autenticidad", icon: <Heart className="w-6 h-6" /> },
              { label: "Calidad Premium", icon: <Sparkles className="w-6 h-6" /> },
              { label: "Pasión Otaku", icon: <Eye className="w-6 h-6" /> },
              { label: "Entregas Rápidas", icon: <MapPin className="w-6 h-6" /> },
            ].map((v, i) => (
              <div key={i} className="bg-card border border-white/5 rounded-2xl p-6 flex flex-col items-center gap-3">
                <div className="text-primary">{v.icon}</div>
                <span className="font-bold text-white">{v.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
