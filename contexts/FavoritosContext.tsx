import React, { createContext, useState, useContext } from 'react';
import { ImageSourcePropType } from 'react-native';

export type Produto = {
  id: string;
  nome: string;
  preco: number;
  imagem: ImageSourcePropType; // <-- importante!
};

type FavoritosContextType = {
  favoritos: Produto[];
  toggleFavorito: (produto: Produto) => void;
  isFavorito: (id: string) => boolean;
};

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

export const FavoritosProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favoritos, setFavoritos] = useState<Produto[]>([]);

  const toggleFavorito = (produto: Produto) => {
    setFavoritos((prev) => {
      const jaExiste = prev.find(p => p.id === produto.id);
      return jaExiste
        ? prev.filter(p => p.id !== produto.id)
        : [...prev, produto];
    });
  };

  const isFavorito = (id: string) => favoritos.some(p => p.id === id);

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito, isFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
};

export const useFavoritos = () => {
  const context = useContext(FavoritosContext);
  if (!context) throw new Error('useFavoritos deve ser usado dentro do FavoritosProvider');
  return context;
};