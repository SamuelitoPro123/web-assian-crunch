import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PRODUCT_DATA, formatLempiras } from "@/lib/data";
import { ChevronRight, ArrowRight, Star, MapPin, Sparkles } from "lucide-react";

export default function Home() {
  const featuredProducts = PRODUCT_DATA.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Abstract Asian pattern background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
          <motion.div 
            className="w-full h-full bg-[url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          />
          {/* Floating decorative elements */}
          <div className="absolute top-1/4 left-10 w-32 h-32 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-secondary/20 rounded-full blur-[120px]" />
        </div>

        <div className="container relative z-20 mx-auto px-4 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/50 text-primary font-bold tracking-wider text-sm mb-6 uppercase">
              🇭🇳 La tienda #1 de Honduras
            </span>
            <h1 className="font-display text-6xl md:text-8xl font-black text-white leading-tight mb-6 drop-shadow-2xl">
              El sabor de <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-rose-500">Asia</span>
              <br />en cada bocado.
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 font-light max-w-2xl mx-auto mb-10">
              Snacks vibrantes, dulces exóticos y bebidas únicas de Japón, Corea, China y Tailandia, directos a tu puerta.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/productos">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-white shadow-[0_0_30px_rgba(220,38,38,0.4)] transition-all hover:scale-105">
                  Explorar Catálogo <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/suscripciones">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-white/20 hover:bg-white/10 hover:text-white transition-all">
                  Cajas de Suscripción
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 relative z-10 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl font-bold text-white mb-2">Lo Más Deseado</h2>
              <p className="text-muted-foreground text-lg">Descubre los favoritos de la comunidad otaku y gamer.</p>
            </motion.div>
            <Link href="/productos">
              <Button variant="ghost" className="text-secondary hover:text-secondary/80 hover:bg-secondary/10">
                Ver todos <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-card border border-card-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors"
              >
                <div className="aspect-square bg-black/40 p-6 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <motion.img 
                    src={product.img} 
                    alt={product.name}
                    className="w-full h-full object-contain relative z-20 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-background/80 backdrop-blur-sm border border-white/10 text-xs font-bold px-2 py-1 rounded text-white">
                      {product.country}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-secondary font-medium text-sm mb-1">{product.category}</p>
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-white">{formatLempiras(product.price)}</span>
                    <Button size="sm" className="bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-full">
                      Agregar
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Brief */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 skew-y-[-3deg] transform origin-top-left" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop" 
                alt="Asian snacks culture" 
                className="rounded-3xl shadow-2xl border border-white/10"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
                Nuestra Misión es el Sabor
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nacimos con un objetivo simple: traer la auténtica cultura del snack asiático a cada rincón de Honduras. Sabemos lo difícil que es encontrar ese ramen picante que viste en un K-Drama o los Pockys exclusivos de Japón.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <div className="text-4xl font-black text-secondary mb-2">+500</div>
                  <p className="text-sm font-medium text-white">Productos Únicos</p>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">4</div>
                  <p className="text-sm font-medium text-white">Países de Origen</p>
                </div>
              </div>
              <div className="pt-6">
                <Link href="/nosotros">
                  <Button variant="outline" className="rounded-full">Conoce más de nosotros</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Viaja con el Paladar</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Seleccionamos meticulosamente los mejores productos de las capitales del sabor asiático.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Japón", desc: "Dulces kawaii y snacks umami", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop" },
              { name: "Corea del Sur", desc: "Ramen picante y bebidas K-pop", img: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?q=80&w=800&auto=format&fit=crop" },
              { name: "China", desc: "Sabores tradicionales y exóticos", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop" },
              { name: "Tailandia", desc: "Toques tropicales y boba tea", img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=800&auto=format&fit=crop" },
            ].map((country, i) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
              >
                <img src={country.img} alt={country.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-1">{country.name}</h3>
                  <p className="text-white/70 text-sm">{country.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-card to-background border border-primary/20 rounded-[3rem] p-8 md:p-16 text-center max-w-5xl mx-auto shadow-[0_0_50px_rgba(220,38,38,0.15)] relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]" />
            
            <Star className="w-12 h-12 text-secondary mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Recibe Asia en una Caja Cada Mes
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Suscríbete a nuestras cajas temáticas y recibe una selección sorpresa de snacks premium, dulces exclusivos y mercancía anime.
            </p>
            <Link href="/suscripciones">
              <Button size="lg" className="h-16 px-10 rounded-full bg-secondary hover:bg-secondary/90 text-black font-bold text-xl transition-transform hover:scale-105">
                Ver Planes de Suscripción <Sparkles className="ml-2 w-6 h-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
