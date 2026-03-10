import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginData } from "../types/loginDataType";
import axiosInstance from "../api/axiosInstance";
import { useAuthContext } from "../context/AuthContext";

export const useAuth = () => {
  const { login } = useAuthContext();

  const navigate = useNavigate();
  const [loadingLoginUser, setLoadingLoginUser] = useState(false);
  const [errorMessageLoginUser, setErrorMessageLoginUser] = useState<string | null>(null);

  const loginUser = async (data: LoginData) => {
    setLoadingLoginUser(true);
    setErrorMessageLoginUser(null);

    try {
      const response = await axiosInstance.post("/auth/login", data);
      const token = response.data.token;
      const username = response.data.compteUtilisateur.username;
      const userId = response.data.compteUtilisateur.id;
      const role = response.data.compteUtilisateur.role;

      console.log(response);
      console.log(response.data);

      login(token, username, userId, role);

      if (role === "Admin" || role === "Super admin") {
        navigate("/tableau-de-bord-admin");
      } else if (role === "Utilisateur") {
        navigate("/accueil");
      }

    } catch (err: any) {
      const status = err?.response?.status;

      console.log(status)

      if (status === 401) {
        setErrorMessageLoginUser("Email ou mot de passe incorrect");
      } else if (status === 500) {
        setErrorMessageLoginUser("Problème de connexion");
      } else if (status === 403) {
        setErrorMessageLoginUser("Non autorisé");
      } else if (status === 404) {
        navigate("*");
      } else {
        setErrorMessageLoginUser(err.message || "Erreur inconnue lors de la connexion");
      }
    } finally {
      setLoadingLoginUser(false);
    }
  };

  return { loginUser, loadingLoginUser, errorMessageLoginUser };
};
