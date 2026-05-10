import React, { createContext, useContext, useState, ReactNode } from 'react';

type Usuario = {
  nome: string;
  email: string;
};

type AuthContextType = {
  usuario: Usuario | null;
  login: (nome: string, email: string) => void;
  logout: () => void;
  estaLogado: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  const login = (nome: string, email: string) => {
    setUsuario({ nome, email });
  };

  const logout = () => {
    setUsuario(null);
  };

  const estaLogado = !!usuario;

  return (
    <AuthContext.Provider value={{ usuario, login, logout, estaLogado }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};