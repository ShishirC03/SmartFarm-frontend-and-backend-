import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";
import { saveToken,getToken,removeToken } from "../utils/storage";
type AuthContextType = {
  isLoggedIn: boolean;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ check token on app start
  useEffect(() => {
    const checkLogin = async () => {
      const token = await getToken();
      if (token) setIsLoggedIn(true);
    };
    checkLogin();
  }, []);

  const login = async (token: string) => {
    await saveToken(token);   // save to AsyncStorage
    setIsLoggedIn(true);
  };

  const logout = async () => {
    await removeToken();      // clear from AsyncStorage
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

