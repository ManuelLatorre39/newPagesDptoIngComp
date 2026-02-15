import { createContext, useContext, useState, useCallback } from 'react';
import { verifyPassword } from '@/services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [password, setPassword] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const login = useCallback(async (pwd) => {
    setVerifying(true);
    try {
      const valid = await verifyPassword(pwd);
      if (valid) {
        setPassword(pwd);
        setIsAdmin(true);
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      setVerifying(false);
    }
  }, []);

  const logout = useCallback(() => {
    setPassword(null);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider value={{ isAdmin, password, login, logout, verifying }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}
