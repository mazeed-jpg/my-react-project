import { createContext, useContext, useState } from 'react';
import { api } from '../services/api.js';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('jobify_user') || 'null'));
  const finish = (d) => {
    localStorage.setItem('jobify_token', d.token);
    localStorage.setItem('jobify_user', JSON.stringify(d.user));
    setUser(d.user);
    return d.user;
  };
  const login = async (b) => finish(await api('/auth/login', { method: 'POST', body: b }));
  const register = async (b) => finish(await api('/auth/register', { method: 'POST', body: b }));
  const logout = () => {
    localStorage.clear();
    setUser(null);
  };
  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>;
}
