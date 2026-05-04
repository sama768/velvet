import React, { createContext, useEffect, useState } from "react";
import { authenticateUser, getCurrentUser, logoutUser, registerUser } from "../../services/authService";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

  useEffect(() => {
    setCurrentUser(getCurrentUser());
  }, []);

  const register = async (data) => {
    const user = registerUser(data);
    setCurrentUser(user);
    return user;
  };

  const login = async (name, password) => {
    const user = authenticateUser(name, password);
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    logoutUser();
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, isAuthenticated: Boolean(currentUser), register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
