export type SubscriptionPlan = "basic" | "premium" | "vip";

export interface Subscription {
  plan: SubscriptionPlan;
  planName: string;
  price: number;
  since: string;
  nextBilling: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
  createdAt: string;
  subscription?: Subscription;
}

const PLAN_META: Record<SubscriptionPlan, { name: string; price: number }> = {
  basic:   { name: "Otaku Starter",  price: 199 },
  premium: { name: "Crunch Master",  price: 349 },
  vip:     { name: "Emperador VIP",  price: 549 },
};

function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem("ac_users") || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem("ac_users", JSON.stringify(users));
}

export function seedAdminUser() {
  const users = getUsers();
  const adminEmail = "admin@asian.crunch";
  if (!users.find((u) => u.email === adminEmail)) {
    const admin: User = {
      id: "admin-asian-crunch-fixed-id",
      name: "Administrador",
      email: adminEmail,
      password: "123456",
      isAdmin: true,
      createdAt: new Date().toISOString(),
    };
    users.push(admin);
    saveUsers(users);
  }
}

export function getCurrentUser(): User | null {
  try {
    const userId = localStorage.getItem("ac_current_user");
    if (!userId) return null;
    return getUsers().find((u) => u.id === userId) || null;
  } catch {
    return null;
  }
}

export function registerUser(name: string, email: string, password: string): User | string {
  if (email.toLowerCase() === "admin@asian.crunch") {
    return "Este correo no está disponible.";
  }
  const users = getUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return "Este correo ya está registrado.";
  }
  const user: User = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    isAdmin: false,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  localStorage.setItem("ac_current_user", user.id);
  bumpStat("users_registered");
  return user;
}

export function loginUser(email: string, password: string): User | string {
  const users = getUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return "Correo o contraseña incorrectos.";
  localStorage.setItem("ac_current_user", user.id);
  return user;
}

export function logoutUser() {
  localStorage.removeItem("ac_current_user");
}

export function subscribeToPlan(userId: string, plan: SubscriptionPlan): User | null {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;

  const now = new Date();
  const next = new Date(now);
  next.setMonth(next.getMonth() + 1);

  const meta = PLAN_META[plan];
  users[idx].subscription = {
    plan,
    planName: meta.name,
    price: meta.price,
    since: now.toISOString(),
    nextBilling: next.toISOString(),
  };
  saveUsers(users);
  bumpStat("subscriptions");
  return users[idx];
}

export function cancelSubscription(userId: string): User | null {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;
  delete users[idx].subscription;
  saveUsers(users);
  return users[idx];
}

export function getTotalUsers(): number {
  return getUsers().filter((u) => !u.isAdmin).length;
}

function bumpStat(key: string) {
  const v = parseInt(localStorage.getItem(`ac_stat_${key}`) || "0") + 1;
  localStorage.setItem(`ac_stat_${key}`, String(v));
}
