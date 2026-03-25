import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type User = { 
  uid: string;
  username: string; 
  email: string;
  role: 'admin' | 'user';
} | null;

interface AuthContextType {
  user: User;
  isAuthReady: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('village_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsAuthReady(true);
  }, []);

  const login = async (username: string, password: string) => {
    const trimmedUsername = username.trim().toLowerCase();
    const trimmedPassword = password.trim();

    // Demo credentials
    if (trimmedUsername === 'demo' && trimmedPassword === 'demo') {
      const mockUser: User = {
        uid: 'demo123',
        username: 'Demo Admin',
        email: 'demo@sonaichiwadi.in',
        role: 'admin'
      };
      localStorage.setItem('village_user', JSON.stringify(mockUser));
      setUser(mockUser);
    } else {
      throw new Error('Invalid username or password. Please use "demo" for both.');
    }
  };

  const logout = async () => {
    localStorage.removeItem('village_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthReady, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

