import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { BarChart3, Users, ShoppingBag, DollarSign, Eye, TrendingUp, Globe, RefreshCw, ShieldAlert } from "lucide-react";
import { getSiteStats, SiteStats } from "@/lib/stats";
import { formatLempiras } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const PAGE_LABELS: Record<string, string> = {
  "/": "Inicio",
  "/productos": "Productos",
  "/suscripciones": "Suscripciones",
  "/nosotros": "Nosotros",
  "/contacto": "Contacto",
  "/terminos": "Términos de Uso",
  "/privacidad": "Aviso de Privacidad",
  "/estadisticas": "Estadísticas",
};

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card border border-white/5 rounded-2xl p-6 flex flex-col gap-4"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-muted-foreground text-sm">{label}</p>
        <p className="text-white font-display font-bold text-3xl mt-1">{value}</p>
        {sub && <p className="text-muted-foreground text-xs mt-1">{sub}</p>}
      </div>
    </motion.div>
  );
}

export default function Estadisticas() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [stats, setStats] = useState<SiteStats | null>(null);

  useEffect(() => {
    if (!user || !user.isAdmin) {
      setLocation("/");
    }
  }, [user, setLocation]);

  function load() {
    setStats(getSiteStats());
  }

  useEffect(() => {
    if (!user?.isAdmin) return;
    load();
    const interval = setInterval(load, 10000);
    return () => clearInterval(interval);
  }, [user]);

  if (!user || !user.isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 bg-card border border-white/10 rounded-3xl max-w-sm mx-4"
        >
          <ShieldAlert className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-white mb-2">Acceso Restringido</h2>
          <p className="text-muted-foreground mb-6">Esta sección es exclusiva para administradores.</p>
          <Button onClick={() => setLocation("/")} className="bg-primary text-white rounded-full">
            Volver al Inicio
          </Button>
        </motion.div>
      </div>
    );
  }

  if (!stats) return null;

  const maxViews = Math.max(...stats.topPages.map((p) => p.views), 1);
  const maxSession = Math.max(...stats.dailySessions.map((s) => s.count), 1);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      {/* Header */}
      <div className="bg-card py-16 border-b border-white/5 mb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-7 h-7 text-primary" />
                <h1 className="font-display text-4xl font-bold text-white">Estadísticas del Sitio</h1>
              </div>
              <p className="text-muted-foreground">
                Panel de análisis en tiempo real · Solo visible para administradores
              </p>
            </div>
            <Button
              onClick={load}
              variant="outline"
              className="border-white/10 text-white hover:bg-white/5 gap-2 rounded-full"
            >
              <RefreshCw className="w-4 h-4" /> Actualizar
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 space-y-10">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Eye}
            label="Vistas Totales"
            value={stats.totalViews.toLocaleString()}
            sub="Desde el lanzamiento"
            color="bg-primary"
            delay={0}
          />
          <StatCard
            icon={Users}
            label="Usuarios Registrados"
            value={stats.totalUsers.toLocaleString()}
            sub="Sin contar administradores"
            color="bg-blue-600"
            delay={0.05}
          />
          <StatCard
            icon={ShoppingBag}
            label="Pedidos Realizados"
            value={stats.totalOrders.toLocaleString()}
            sub="Órdenes confirmadas"
            color="bg-purple-600"
            delay={0.1}
          />
          <StatCard
            icon={DollarSign}
            label="Ingresos Totales"
            value={formatLempiras(stats.revenue)}
            sub="Ventas acumuladas"
            color="bg-yellow-600"
            delay={0.15}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Pages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-white/5 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Globe className="w-5 h-5 text-primary" />
              <h2 className="font-display text-xl font-bold text-white">Páginas Más Visitadas</h2>
            </div>
            {stats.topPages.length === 0 ? (
              <p className="text-muted-foreground text-sm">Navega el sitio para generar datos.</p>
            ) : (
              <div className="space-y-4">
                {stats.topPages.map((p, i) => (
                  <div key={p.page}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-white font-medium">
                        {i + 1}. {PAGE_LABELS[p.page] || p.page}
                      </span>
                      <span className="text-muted-foreground">{p.views} vistas</span>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(p.views / maxViews) * 100}%` }}
                        transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
                        className="h-2 rounded-full bg-gradient-to-r from-primary to-yellow-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Daily Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-card border border-white/5 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-yellow-400" />
              <h2 className="font-display text-xl font-bold text-white">Actividad Reciente</h2>
            </div>
            {stats.dailySessions.length === 0 ? (
              <p className="text-muted-foreground text-sm">Navega el sitio para generar datos.</p>
            ) : (
              <div className="flex items-end gap-1.5 h-40">
                {stats.dailySessions.slice(-14).map((s, i) => (
                  <div key={s.date} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(s.count / maxSession) * 100}%` }}
                      transition={{ delay: 0.3 + i * 0.03, duration: 0.5 }}
                      className="w-full rounded-t-sm bg-primary/70 hover:bg-primary transition-colors min-h-[4px]"
                      title={`${s.date}: ${s.count} visitas`}
                    />
                    <span className="text-muted-foreground text-[8px] rotate-45 origin-left whitespace-nowrap">
                      {s.date.slice(0, 5)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Info note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-card border border-white/5 rounded-2xl p-6 flex items-start gap-4"
        >
          <BarChart3 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-white font-semibold mb-1">Sobre estas estadísticas</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Los datos se almacenan localmente en el navegador y se actualizan en tiempo real mientras los usuarios navegan el sitio.
              Las vistas se registran por página visitada, los usuarios corresponden a cuentas creadas (sin administradores)
              y los ingresos reflejan pedidos procesados. Para análisis avanzados, integra Google Analytics en producción.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
