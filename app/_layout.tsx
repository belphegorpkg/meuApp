import React from 'react';
import { Slot } from 'expo-router';

import { AuthProvider } from '../contexts/AuthContext';
import { CarrinhoProvider } from '../contexts/CarrinhoContext';
import { FavoritosProvider } from '../contexts/FavoritosContext';

export default function Layout() {
  return (
    <AuthProvider>
      <CarrinhoProvider>
        <FavoritosProvider>
          <Slot />
        </FavoritosProvider>
      </CarrinhoProvider>
    </AuthProvider>
  );
}
