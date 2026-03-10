import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

 type AuthContextType = {
   isAuthenticated: boolean;
   isLoadingAuth: boolean;
   login: (token: string, username:string, userId:number, role:string) => void;
   logout: () => void;
 };

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true);


  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token){
      setIsAuthenticated(true);
    }
    setIsLoadingAuth(false);
  }, []);

  const login = (token: string, username:string, userId:number, role:string) => {
    sessionStorage.setItem("token", token);
    sessionStorage.setItem("username", username);
    sessionStorage.setItem("userId", String(userId));
    sessionStorage.setItem("role", role);
    setIsAuthenticated(true);
    
  };

  const logout = () => {
    sessionStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoadingAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context){
    throw new Error("useAuthContext doit être utilisé dans un AuthProvider");
  } 
  return context;
};