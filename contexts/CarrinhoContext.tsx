import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ImageSourcePropType } from 'react-native';

export type Produto = {
  id: string;
  nome: string;
  preco: number;
  imagem: ImageSourcePropType;
};

export type ItemCarrinho = Produto & { quantidade: number };

type CarrinhoContextType = {
  carrinho: ItemCarrinho[];
  favoritos: string[];
  adicionar: (produto: Produto) => void;
  remover: (id: string) => void;
  limpar: () => void;
  adicionarFavorito: (id: string) => void;
  removerFavorito: (id: string) => void;
  isFavorito: (id: string) => boolean;
};

const CarrinhoContext = createContext<CarrinhoContextType | undefined>(undefined);

export const CarrinhoProvider = ({ children }: { children: ReactNode }) => {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [favoritos, setFavoritos] = useState<string[]>([]);

  const adicionar = (produto: Produto) => {
    setCarrinho((prev) => {
      const existente = prev.find((item) => item.id === produto.id);
      if (existente) {
        return prev.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      } else {
        return [...prev, { ...produto, quantidade: 1 }];
      }
    });
  };

  const remover = (id: string) => {
    setCarrinho((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const limpar = () => {
    setCarrinho([]);
  };

  const adicionarFavorito = (id: string) => {
    setFavoritos((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const removerFavorito = (id: string) => {
    setFavoritos((prev) => prev.filter((favId) => favId !== id));
  };

  const isFavorito = (id: string) => favoritos.includes(id);

  return (
    <CarrinhoContext.Provider
      value={{
        carrinho,
        favoritos,
        adicionar,
        remover,
        limpar,
        adicionarFavorito,
        removerFavorito,
        isFavorito,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
};

export const useCarrinho = (): CarrinhoContextType => {
  const context = useContext(CarrinhoContext);
  if (!context) {
    throw new Error('useCarrinho must be used within a CarrinhoProvider');
  }
  return context;
};