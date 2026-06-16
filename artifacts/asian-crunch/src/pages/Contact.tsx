import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiFacebook, SiInstagram, SiTiktok } from "react-icons/si";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-6xl font-black text-white mb-6"
          >
            Hablemos
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            ¿Preguntas sobre un pedido o buscas un snack en específico? Escríbenos.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-card border border-white/5 rounded-[2rem] p-8">
              <h3 className="font-display text-2xl font-bold text-white mb-6">Información de Contacto</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Email</p>
                    <p className="text-white font-medium text-lg">hola@asiancrunchhn.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Envíos a todo Honduras</p>
                    <p className="text-white font-medium text-lg">Tegucigalpa, San Pedro Sula, Comayagua y más</p>
                  </div>
                </div>
              </div>

              <hr className="border-white/10 my-8" />

              <h3 className="font-display text-xl font-bold text-white mb-4">Síguenos en Redes</h3>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors">
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors">
                  <SiTiktok className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors">
                  <SiFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-white/5 rounded-[2rem] p-8 md:p-10"
          >
            <h3 className="font-display text-2xl font-bold text-white mb-6">Envíanos un mensaje</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-sm font-medium text-white/70 mb-2 block">Nombre Completo</label>
                <Input className="bg-background border-white/10 h-12 text-white" placeholder="Ej. Naruto Uzumaki" />
              </div>
              <div>
                <label className="text-sm font-medium text-white/70 mb-2 block">Correo Electrónico</label>
                <Input type="email" className="bg-background border-white/10 h-12 text-white" placeholder="ejemplo@correo.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-white/70 mb-2 block">Asunto</label>
                <Input className="bg-background border-white/10 h-12 text-white" placeholder="¿En qué podemos ayudarte?" />
              </div>
              <div>
                <label className="text-sm font-medium text-white/70 mb-2 block">Mensaje</label>
                <Textarea className="bg-background border-white/10 min-h-[120px] text-white" placeholder="Escribe tu mensaje aquí..." />
              </div>
              <Button className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-white rounded-xl">
                Enviar Mensaje <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
