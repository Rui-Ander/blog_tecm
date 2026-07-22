import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
};

type StoredUser = User & { passwordHash: string };

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<Omit<User, "id">> & { password?: string }) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const USERS_KEY = "mindblog.users";
const SESSION_KEY = "mindblog.session";

function hash(pw: string) {
  // Simple non-cryptographic hash — local demo only.
  let h = 5381;
  for (let i = 0; i < pw.length; i++) h = ((h << 5) + h) ^ pw.charCodeAt(i);
  return `h_${(h >>> 0).toString(16)}`;
}

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function writeUsers(u: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(u));
}

function seedDefaultUser() {
  const users = readUsers();
  if (users.length === 0) {
    const demo: StoredUser = {
      id: "u_demo",
      name: "Ana Martins",
      email: "ana@mind.dev",
      passwordHash: hash("mind1234"),
      bio: "Engenheira de software e entusiasta de IA.",
    };
    writeUsers([demo]);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedDefaultUser();
    const sid = localStorage.getItem(SESSION_KEY);
    if (sid) {
      const u = readUsers().find((x) => x.id === sid);
      if (u) {
        const { passwordHash: _p, ...pub } = u;
        setUser(pub);
      }
    }
    setLoading(false);
  }, []);

  async function login(email: string, password: string) {
    const users = readUsers();
    const u = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u || u.passwordHash !== hash(password)) {
      throw new Error("Email ou senha inválidos.");
    }
    localStorage.setItem(SESSION_KEY, u.id);
    const { passwordHash: _p, ...pub } = u;
    setUser(pub);
  }

  async function register(name: string, email: string, password: string) {
    const users = readUsers();
    if (users.some((x) => x.email.toLowerCase() === email.toLowerCase())) {
      throw new Error("Já existe uma conta com este email.");
    }
    const nu: StoredUser = {
      id: `u_${Date.now().toString(36)}`,
      name,
      email,
      passwordHash: hash(password),
    };
    writeUsers([...users, nu]);
    localStorage.setItem(SESSION_KEY, nu.id);
    const { passwordHash: _p, ...pub } = nu;
    setUser(pub);
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  async function updateProfile(data: Partial<Omit<User, "id">> & { password?: string }) {
    if (!user) throw new Error("Não autenticado");
    const users = readUsers();
    const idx = users.findIndex((x) => x.id === user.id);
    if (idx === -1) throw new Error("Usuário não encontrado");
    const updated: StoredUser = {
      ...users[idx],
      ...data,
      passwordHash: data.password ? hash(data.password) : users[idx].passwordHash,
    };
    users[idx] = updated;
    writeUsers(users);
    const { passwordHash: _p, ...pub } = updated;
    setUser(pub);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
