import axios from "axios";

export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://entraidebackend.essitechgroup.com/api/v1";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Ajouter automatiquement le token dans les requêtes si l'utilisateur est connecté
axiosInstance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token"); // ou sessionStorage si tu préfères
    if (token) {
      config.headers.Authorization = `Bearer ${token.toString()}`;
      console.log("Token ajouté à la requete: ", token);
    } else {
      console.warn("Aucun token trouvé pour la requete");
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

//===== Intercepteur de réponse : déconnecte l'utilisateur si erreur 401 Unauthorized ======
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response && error.response.status === 401) {
//       console.error("Session expirée ou token invalide. Déconnexion...");
//       sessionStorage.removeItem("token");
//       window.location.href = "/login"; // rediriger vers la page de connexion
//     }
//     return Promise.reject(error);
//   }
// );

export default axiosInstance;
