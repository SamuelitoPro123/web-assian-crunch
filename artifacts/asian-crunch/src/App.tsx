import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { InvoiceModal } from "@/components/cart/InvoiceModal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { trackPageView } from "@/lib/stats";
import { seedAdminUser } from "@/lib/auth";

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import Subscriptions from "@/pages/Subscriptions";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import FAQ from "@/pages/FAQ";
import Policies from "@/pages/Policies";
import Estadisticas from "@/pages/Estadisticas";
import NotFound from "@/pages/not-found";

// Seed admin on module load (before first render)
seedAdminUser();

const queryClient = new QueryClient();

function PageTracker() {
  const [location] = useLocation();
  useEffect(() => {
    trackPageView(location);
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <PageTracker />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/productos" component={Products} />
        <Route path="/suscripciones" component={Subscriptions} />
        <Route path="/nosotros" component={About} />
        <Route path="/contacto" component={Contact} />
        <Route path="/terminos" component={Terms} />
        <Route path="/privacidad" component={Privacy} />
        <Route path="/preguntas-frecuentes" component={FAQ} />
        <Route path="/politicas" component={Policies} />
        <Route path="/estadisticas" component={Estadisticas} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function AppInner() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Router />
      </main>
      <Footer />
      <AuthModal />
      <CartDrawer />
      <InvoiceModal />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <CartProvider>
              <AppInner />
            </CartProvider>
          </AuthProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
