export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem("ac_users") || "[]");
  } catch {
    return [];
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
  const users = getUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return "Este correo ya está registrado.";
  }
  const user: User = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  localStorage.setItem("ac_users", JSON.stringify(users));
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

export function getTotalUsers(): number {
  return getUsers().length;
}

function bumpStat(key: string) {
  const v = parseInt(localStorage.getItem(`ac_stat_${key}`) || "0") + 1;
  localStorage.setItem(`ac_stat_${key}`, String(v));
}
