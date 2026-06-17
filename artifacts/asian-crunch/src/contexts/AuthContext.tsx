import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, SubscriptionPlan, getCurrentUser, logoutUser, subscribeToPlan, cancelSubscription } from "@/lib/auth";

interface AuthContextType {
  user: User | null;
  setUser: (u: User | null) => void;
  logout: () => void;
  subscribe: (plan: SubscriptionPlan) => void;
  cancelSub: () => void;
  showAuthModal: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  logout: () => {},
  subscribe: () => {},
  cancelSub: () => {},
  showAuthModal: false,
  openAuthModal: () => {},
  closeAuthModal: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  function logout() {
    logoutUser();
    setUser(null);
  }

  function subscribe(plan: SubscriptionPlan) {
    if (!user) return;
    const updated = subscribeToPlan(user.id, plan);
    if (updated) setUser(updated);
  }

  function cancelSub() {
    if (!user) return;
    const updated = cancelSubscription(user.id);
    if (updated) setUser(updated);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        logout,
        subscribe,
        cancelSub,
        showAuthModal,
        openAuthModal: () => setShowAuthModal(true),
        closeAuthModal: () => setShowAuthModal(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
