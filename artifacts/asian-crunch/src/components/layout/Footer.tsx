import { Link } from "wouter";
import { Logo } from "@/components/Logo";
import { SiFacebook, SiInstagram, SiTiktok } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-card pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
            <Logo />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              La tienda virtual líder en Honduras para snacks asiáticos. Descubre un mundo de sabores exóticos traídos directamente desde Japón, Corea del Sur, China y Tailandia.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <SiTiktok className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <SiFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li><Link href="/"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Inicio</span></Link></li>
              <li><Link href="/productos"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Productos</span></Link></li>
              <li><Link href="/suscripciones"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Suscripciones</span></Link></li>
              <li><Link href="/nosotros"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Sobre Nosotros</span></Link></li>
              <li><Link href="/contacto"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Contacto</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white">Categorías</h4>
            <ul className="space-y-3">
              <li><Link href="/productos?cat=snacks"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Snacks Salados</span></Link></li>
              <li><Link href="/productos?cat=dulces"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Dulces y Postres</span></Link></li>
              <li><Link href="/productos?cat=bebidas"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Bebidas Exóticas</span></Link></li>
              <li><Link href="/productos?country=japon"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Importado de Japón</span></Link></li>
              <li><Link href="/productos?country=corea"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Importado de Corea</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white">Soporte & Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/preguntas-frecuentes"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Preguntas Frecuentes</span></Link></li>
              <li><Link href="/politicas"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Políticas de la Tienda</span></Link></li>
              <li className="pt-1"><Link href="/terminos"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Términos de Uso</span></Link></li>
              <li><Link href="/privacidad"><span className="text-muted-foreground hover:text-secondary transition-colors cursor-pointer">Aviso de Privacidad</span></Link></li>
              <li className="pt-1"><span className="text-muted-foreground text-xs">Envíos a toda Honduras</span></li>
              <li><span className="text-muted-foreground text-xs">Tegucigalpa · SPS · Comayagua</span></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; 2026 Asian Crunch. Todos los derechos reservados.
          </p>
          <a href="https://www.asiancrunchhn.com" className="text-secondary hover:text-white font-medium text-sm transition-colors">
            www.asiancrunchhn.com
          </a>
        </div>
      </div>
    </footer>
  );
}
