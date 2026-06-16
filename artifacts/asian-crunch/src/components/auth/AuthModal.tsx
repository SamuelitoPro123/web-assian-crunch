import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { loginUser, registerUser } from "@/lib/auth";

export function AuthModal() {
  const { showAuthModal, closeAuthModal, setUser } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function reset() {
    setName("");
    setEmail("");
    setPassword("");
    setError("");
    setShowPw(false);
  }

  function switchMode(m: "login" | "register") {
    setMode(m);
    reset();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));

    if (mode === "login") {
      const result = loginUser(email, password);
      if (typeof result === "string") {
        setError(result);
      } else {
        setUser(result);
        closeAuthModal();
        reset();
      }
    } else {
      if (!name.trim()) { setError("Ingresa tu nombre completo."); setLoading(false); return; }
      if (password.length < 6) { setError("La contraseña debe tener al menos 6 caracteres."); setLoading(false); return; }
      const result = registerUser(name, email, password);
      if (typeof result === "string") {
        setError(result);
      } else {
        setUser(result);
        closeAuthModal();
        reset();
      }
    }
    setLoading(false);
  }

  return (
    <AnimatePresence>
      {showAuthModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) { closeAuthModal(); reset(); } }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="w-full max-w-md bg-card border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-br from-primary to-red-800 p-8 text-center">
              <button
                onClick={() => { closeAuthModal(); reset(); }}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img src="/logo.jpeg" alt="Asian Crunch" className="w-20 h-20 object-contain mx-auto mb-3 rounded-full border-2 border-white/30" />
              <h2 className="font-display text-2xl font-bold text-white">
                {mode === "login" ? "Bienvenido de vuelta" : "Crea tu cuenta"}
              </h2>
              <p className="text-white/70 text-sm mt-1">
                {mode === "login" ? "Inicia sesión para comprar" : "Únete y descubre sabores de Asia"}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/10">
              <button
                onClick={() => switchMode("login")}
                className={`flex-1 py-3 flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${
                  mode === "login" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-white"
                }`}
              >
                <LogIn className="w-4 h-4" /> Iniciar Sesión
              </button>
              <button
                onClick={() => switchMode("register")}
                className={`flex-1 py-3 flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${
                  mode === "register" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-white"
                }`}
              >
                <UserPlus className="w-4 h-4" /> Registrarse
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <AnimatePresence mode="wait">
                {mode === "register" && (
                  <motion.div
                    key="name"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                      Nombre completo
                    </label>
                    <Input
                      placeholder="Tu nombre"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-background border-white/10 focus:border-primary"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Correo electrónico
                </label>
                <Input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background border-white/10 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Contraseña
                </label>
                <div className="relative">
                  <Input
                    type={showPw ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-background border-white/10 focus:border-primary pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
                >
                  {error}
                </motion.p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full py-6 text-base shadow-[0_0_20px_rgba(220,38,38,0.4)] mt-2"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {mode === "login" ? "Ingresando..." : "Creando cuenta..."}
                  </span>
                ) : mode === "login" ? "Iniciar Sesión" : "Crear Cuenta"}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
