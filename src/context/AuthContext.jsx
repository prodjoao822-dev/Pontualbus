import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import * as authService from '../services/api/authService';

const AuthContext = createContext(null);

/**
 * Sessão do usuário (pós-MVP, sem JWT — ver server/README.md). Login é
 * opcional: o app inteiro funciona sem conta, só "amigos" e "encontros"
 * exigem usuário logado (checado nas próprias telas via useAuth().estaLogado).
 */
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    authService
      .usuarioLogado()
      .then(setUsuario)
      .finally(() => setCarregando(false));
  }, []);

  const login = useCallback(async (credenciais) => {
    const usuarioLogado = await authService.login(credenciais);
    setUsuario(usuarioLogado);
    return usuarioLogado;
  }, []);

  const cadastrar = useCallback(async (dados) => {
    await authService.cadastrar(dados);
    return login({ email: dados.email, senha: dados.senha });
  }, [login]);

  const logout = useCallback(async () => {
    await authService.logout();
    setUsuario(null);
  }, []);

  const value = useMemo(() => ({
    usuario,
    carregando,
    estaLogado: !!usuario,
    login,
    cadastrar,
    logout,
  }), [usuario, carregando, login, cadastrar, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
