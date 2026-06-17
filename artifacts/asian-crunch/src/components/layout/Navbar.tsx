import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShoppingCart, LogIn, LogOut, User, BarChart3, Zap, Sparkles, Crown } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { MusicPlayer } from "@/components/MusicPlayer";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const PLAN_BADGE: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
  basic:   { icon: <Zap className="w-3 h-3" />,      color: "bg-blue-500",   label: "Starter" },
  premium: { icon: <Sparkles className="w-3 h-3" />, color: "bg-yellow-500", label: "Master" },
  vip:     { icon: <Crown className="w-3 h-3" />,    color: "bg-primary",    label: "VIP" },
};

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout, openAuthModal } = useAuth();
  const { count, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Productos", href: "/productos" },
    { name: "Suscripciones", href: "/suscripciones" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Contacto", href: "/contacto" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <span
                  className={`text-sm font-medium transition-colors hover:text-secondary cursor-pointer ${
                    location === link.href ? "text-secondary font-semibold" : "text-foreground/80"
                  }`}
                >
                  {link.name}
                </span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <MusicPlayer />

            {/* Cart — hidden for admin */}
            {!user?.isAdmin && (
              <button
                onClick={openCart}
                className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-foreground hover:text-secondary hover:border-secondary/50 transition-all"
                data-testid="button-open-cart"
              >
                <ShoppingCart className="w-4 h-4" />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-[9px] font-bold flex items-center justify-center rounded-full text-white"
                    >
                      {count > 9 ? "9+" : count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            )}

            {/* User menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 hover:border-white/30 transition-all"
                  data-testid="button-user-menu"
                >
                  <div className="relative">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${user.isAdmin ? "bg-yellow-500" : "bg-primary"}`}>
                      <User className="w-3 h-3 text-white" />
                    </div>
                    {user.subscription && !user.isAdmin && PLAN_BADGE[user.subscription.plan] && (
                      <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center ${PLAN_BADGE[user.subscription.plan].color} ring-1 ring-background`}>
                        {PLAN_BADGE[user.subscription.plan].icon}
                      </div>
                    )}
                  </div>
                  <span className="text-white text-sm font-medium">
                    {user.isAdmin ? "Admin" : user.name.split(" ")[0]}
                  </span>
                  {user.subscription && !user.isAdmin && PLAN_BADGE[user.subscription.plan] && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${PLAN_BADGE[user.subscription.plan].color} text-white`}>
                      {PLAN_BADGE[user.subscription.plan].label}
                    </span>
                  )}
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
                      onMouseLeave={() => setUserMenuOpen(false)}
                    >
                      <div className="p-3 border-b border-white/10">
                        <p className="text-white text-sm font-semibold">{user.name}</p>
                        <p className="text-muted-foreground text-xs truncate">{user.email}</p>
                        {user.isAdmin && (
                          <span className="inline-block mt-1 text-[10px] font-bold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-full">
                            ADMINISTRADOR
                          </span>
                        )}
                        {user.subscription && !user.isAdmin && PLAN_BADGE[user.subscription.plan] && (
                          <span className={`inline-flex items-center gap-1 mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${PLAN_BADGE[user.subscription.plan].color} text-white`}>
                            {PLAN_BADGE[user.subscription.plan].icon} {user.subscription.planName}
                          </span>
                        )}
                      </div>

                      {/* Admin-only stats link */}
                      {user.isAdmin && (
                        <Link href="/estadisticas">
                          <button
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-white hover:bg-white/5 transition-colors"
                          >
                            <BarChart3 className="w-4 h-4 text-yellow-400" /> Estadísticas del Sitio
                          </button>
                        </Link>
                      )}

                      <button
                        onClick={() => { logout(); setUserMenuOpen(false); }}
                        className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                        data-testid="button-logout"
                      >
                        <LogOut className="w-4 h-4" /> Cerrar Sesión
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Button
                onClick={openAuthModal}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/5 rounded-full gap-2 text-sm px-4"
                data-testid="button-login"
              >
                <LogIn className="w-4 h-4" /> Iniciar Sesión
              </Button>
            )}

            {!user?.isAdmin && (
              <Link href="/productos">
                <Button
                  className="bg-primary text-white hover:bg-primary/90 font-semibold rounded-full px-6 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                  data-testid="button-buy-now"
                >
                  Comprar Ahora
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-3 lg:hidden">
            <MusicPlayer />
            {!user?.isAdmin && (
              <button
                onClick={openCart}
                className="relative text-foreground"
                data-testid="button-mobile-cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-[9px] font-bold flex items-center justify-center rounded-full text-white">
                    {count}
                  </span>
                )}
              </button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden absolute top-full left-0 w-full bg-background border-b border-white/10 shadow-xl"
          >
            <div className="py-4 px-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <span
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block text-lg font-medium py-2.5 px-3 rounded-xl transition-colors ${
                      location === link.href
                        ? "text-secondary bg-secondary/10 font-bold"
                        : "text-foreground hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </span>
                </Link>
              ))}
              {user?.isAdmin && (
                <Link href="/estadisticas">
                  <span
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-lg font-medium py-2.5 px-3 rounded-xl text-yellow-400 hover:bg-yellow-400/5 transition-colors"
                  >
                    <BarChart3 className="w-5 h-5" /> Estadísticas
                  </span>
                </Link>
              )}
              <div className="flex gap-2 mt-3 pt-3 border-t border-white/10">
                {user ? (
                  <Button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    variant="outline"
                    className="flex-1 border-white/10 text-red-400 rounded-full gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Cerrar Sesión
                  </Button>
                ) : (
                  <Button
                    onClick={() => { openAuthModal(); setMobileMenuOpen(false); }}
                    variant="outline"
                    className="flex-1 border-white/10 text-white rounded-full gap-2"
                  >
                    <LogIn className="w-4 h-4" /> Iniciar Sesión
                  </Button>
                )}
                {!user?.isAdmin && (
                  <Link href="/productos" className="flex-1">
                    <Button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full bg-primary text-white hover:bg-primary/90 font-bold rounded-full"
                    >
                      Comprar Ahora
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
