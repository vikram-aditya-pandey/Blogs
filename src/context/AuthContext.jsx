import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const emailFromCookie = Cookies.get('username');
    if (emailFromCookie) {
      setUser({ email: emailFromCookie });
    }
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find((u) => u.email === email && u.password === password);

    if (foundUser) {
      setUser({ email });
      Cookies.set('username', email, { path: '/', expires: 7 }); 
      return true;
    }

    return false;
  };

  const register = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.some((u) => u.email === email);

    if (userExists) return false;

    const newUser = { email, password };
    localStorage.setItem('users', JSON.stringify([...users, newUser]));
    setUser({ email });
    Cookies.set('username', email, { path: '/', expires: 7 });
    return true;
  };

  const logout = () => {
    setUser(null);
    Cookies.remove('username');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
