// src/AuthContext.jsx

import React, { createContext, useContext, useState, useMemo } from 'react';
import { PERMISSIONS_MAP, FAKE_USERS } from './rbacConfig';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Inicializa o usuário lendo do localStorage para simular "manter logado"
  // Ou inicia como null se não houver nada
  const initialUser = JSON.parse(localStorage.getItem('fakeUser')) || null;
  const [user, setUser] = useState(initialUser); 
  
  // Função que simula o login
  const login = (userId) => {
    
    const foundUser = FAKE_USERS.find(u => u.id === userId);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('fakeUser', JSON.stringify(foundUser)); 
    }
  };

  // Função para deslogar o usuário
  const logout = () => {
    setUser(null);
    localStorage.removeItem('fakeUser');
  };
  
  // Função principal do RBAC: Checa se o usuário tem a permissão
  const can = (permission) => {
    if (!user) {
      return false;
    }
    
    const userPermissions = PERMISSIONS_MAP[user.role] || [];
    
    if (userPermissions.includes('EDITAR_TUDO')) {
      return true;
    }

    return userPermissions.includes(permission);
  };
  
  const value = useMemo(() => ({
    user,
    login,
    logout,
    can
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);