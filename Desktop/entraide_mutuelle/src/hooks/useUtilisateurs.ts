import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import axios from "axios";

//================ fonction pour créer un utilisateur avec axios ================
export const useCreateUser = () => {
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitUser = async (utilisateur) => {
    setSuccess(null);
    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post("/users/register", utilisateur);
      setSuccess(response.data);
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return {
    submitUser,
    success,
    loading,
    error,
  };
};

export const useCreateUserByAdmin = () => {
  const [successCreateUserByAdmin, setSuccessCreateUserByAdmin] = useState(null);
  const [loadingCreateUserByAdmin, setLoadingCreateUserByAdmin] = useState(false);
  const [errorCreateUserByAdmin, setErrorCreateUserByAdmin] = useState<string | null>(null);

  const getBackendErrorMessage = (err: any) => {
    if (!err) return "Erreur lors de la création du profil utilisateur";
    if (axios.isAxiosError(err)) {
      return (
        err.response?.data?.message ||
        err.response?.data?.debugMessage ||
        err.response?.data?.error ||
        err.message ||
        "Erreur lors de la création du profil utilisateur"
      );
    }
    return err.message || "Erreur lors de la création du profil utilisateur";
  };

  const sanitizePayload = (utilisateur: any) => {
    const payload = {
      ...utilisateur,
      telephone: String(utilisateur?.telephone || "").replace(/\s+/g, ""),
      dateNaissance: utilisateur?.dateNaissance || null,
      competences: Array.isArray(utilisateur?.competences) ? utilisateur.competences : [],
    };

    if (!payload.dateNaissance) {
      delete payload.dateNaissance;
    }

    if (!payload.competences?.length) {
      delete payload.competences;
    }

    return payload;
  };

  const createUserByAdmin = async (utilisateur) => {
    setSuccessCreateUserByAdmin(null);
    setLoadingCreateUserByAdmin(true);
    setErrorCreateUserByAdmin(null);

    const token = sessionStorage.getItem("token");
    if (!token || token === "demo-token") {
      setErrorCreateUserByAdmin(
        "Session non authentifiee pour le backend. Connectez-vous avec un vrai compte admin (pas en mode demo)."
      );
      setLoadingCreateUserByAdmin(false);
      return;
    }

    try {
      const cleanPayload = sanitizePayload(utilisateur);
      const response = await axiosInstance.post("/users/register", cleanPayload);
      setSuccessCreateUserByAdmin(response.data);
    } catch (err: any) {
      setErrorCreateUserByAdmin(getBackendErrorMessage(err));
    } finally {
      setLoadingCreateUserByAdmin(false);
    }
  };

  return {
    createUserByAdmin,
    successCreateUserByAdmin,
    loadingCreateUserByAdmin,
    errorCreateUserByAdmin,
  };
};

//================================================================

export const useListUsers = () => {
  const [listUsers, setListUsers] = useState([]);
  const [errorListUser, setErrorListUser] = useState(null);

  const fetchUserList = async () => {
    try {
      const response = await axiosInstance.get("/users");
      setListUsers(response.data);
    } catch (err: any) {
      setErrorListUser(
        err.message ||
          "Erreur lors de l'affichage de la liste des utilisateurs"
      );
    }
  };

  useEffect(() => {
    fetchUserList();
  }, []);

  return { listUsers, errorListUser, refreshListUsers: fetchUserList };
};

// //==================================================================================

export const useGetInfoUser = () => {
  const [user, setUser] = useState({});
  const [errorGetUser, setErrorGetUser] = useState(null);

  const fetchInfoUser = async () => {
    try {
      const response = await axiosInstance.get("/users/connect");
      setUser(response.data);
    } catch (err: any) {
      setErrorGetUser(
        err || "Erreur lors de l'affichage de l'utilisateur connecté"
      );
    }
  };

  useEffect(() => {
    fetchInfoUser();
  }, []);

  return { user, errorGetUser, refreshUser: fetchInfoUser };
};

export const useUpdateUser = () => {
  const [successUpdateUser, setSuccessUpdateUser] = useState<string | null>(
    null
  );
  const [errorUpdateUser, setErrorUpdateUser] = useState<string | null>(null);

  const getBackendErrorMessage = (err: any) => {
    if (!err) return "Erreur lors de la mise à jour du profil";
    if (axios.isAxiosError(err)) {
      return (
        err.response?.data?.message ||
        err.response?.data?.debugMessage ||
        err.response?.data?.error ||
        err.message ||
        "Erreur lors de la mise à jour du profil"
      );
    }
    return err.message || "Erreur lors de la mise à jour du profil";
  };

  const sanitizePayload = (infos: any) => {
    const payload = {
      ...infos,
      telephone: String(infos?.telephone || "").replace(/\s+/g, ""),
      dateNaissance: infos?.dateNaissance || null,
      competences: Array.isArray(infos?.competences) ? infos.competences : [],
    };

    if (!payload.dateNaissance) {
      delete payload.dateNaissance;
    }
    if (!payload.competences?.length) {
      delete payload.competences;
    }
    return payload;
  };

  const updateUser = async (infos) => {
    setSuccessUpdateUser(null);
    setErrorUpdateUser(null);
    try {
      const cleanPayload = sanitizePayload(infos);
      const response = await axiosInstance.patch(
        "/users/personnal-information",
        cleanPayload
      );
      setSuccessUpdateUser(response.data);
    } catch (err: any) {
      setErrorUpdateUser(getBackendErrorMessage(err));
    }
  };

  return { updateUser, successUpdateUser, errorUpdateUser };
};

export const useAdminUpdateUser = () => {
  const [successAdminUpdateUser, setSuccessAdminUpdateUser] = useState<string | null>(null);
  const [loadingAdminUpdateUser, setLoadingAdminUpdateUser] = useState(false);
  const [errorAdminUpdateUser, setErrorAdminUpdateUser] = useState<string | null>(null);

  const updateUserByAdmin = async (idUser: string | number, infos: any) => {
    setSuccessAdminUpdateUser(null);
    setErrorAdminUpdateUser(null);
    setLoadingAdminUpdateUser(true);

    try {
      const response = await axiosInstance.patch(`/users/${idUser}`, infos);
      setSuccessAdminUpdateUser(response.data);
    } catch (patchErr: any) {
      try {
        const response = await axiosInstance.put(`/users/${idUser}`, infos);
        setSuccessAdminUpdateUser(response.data);
      } catch (putErr: any) {
        const errorMessage =
          putErr?.response?.data?.message ||
          patchErr?.response?.data?.message ||
          putErr?.message ||
          patchErr?.message ||
          "Erreur lors de la mise a jour du profil utilisateur";
        setErrorAdminUpdateUser(errorMessage);
      }
    } finally {
      setLoadingAdminUpdateUser(false);
    }
  };

  return {
    updateUserByAdmin,
    successAdminUpdateUser,
    loadingAdminUpdateUser,
    errorAdminUpdateUser,
  };
};

export const useDesactivateUser = () => {
  const [successDesactivate, setSuccessDesactivate] = useState<string | null>(
    null
  );
  const [errorDesactivate, setErrorDesactivate] = useState<string | null>(null);

  const desactivateUser = async (idUser: string | number) => {
    try {
      const response = await axiosInstance.patch(`/users/${idUser}/deactivate`);
      setSuccessDesactivate(response.data);
    } catch (err: any) {
      setErrorDesactivate(
        err.message || "Erreur lors de la désactivation du compte"
      );
    }
  };

  return { desactivateUser, successDesactivate, errorDesactivate };
};

export const useActivateUser = () => {
  const [successActivate, setSuccessActivate] = useState<string | null>(null);
  const [errorActivate, setErrorActivate] = useState<string | null>(null);

  const activateUser = async (idUser: string | number) => {
    try {
      const response = await axiosInstance.patch(`/users/${idUser}/activate`);
      setSuccessActivate(response.data);
    } catch (err: any) {
      setErrorActivate(
        err.message || "Erreur lors de la désactivation du compte"
      );
    }
  };

  return { activateUser, successActivate, errorActivate };
};

export const useChangePasswordUser = () => {
  const [successChangePasswordUser, setSuccessChangePasswordUser] = 
  useState<string | null>(null);
  const [errorChangePasswordUser, setErrorChangePasswordUser] = 
  useState<string | null>(null);

  const changePasswordUser = async (newData) => {
    try {
      const response = await axiosInstance.patch(
        "/users/change-password",
        newData
      );
      setSuccessChangePasswordUser(response.data);
    } catch (err: any) {
      setErrorChangePasswordUser(
        err.message || "Erreur lors du changement du mot de passe"
      );
    }
  };

  return {
    changePasswordUser,
    successChangePasswordUser,
    errorChangePasswordUser,
  };
};

export const useAskResetPasswordUser = () => {
  const [successAskResetPasswordUser, setSuccessAskResetPasswordUser] =
    useState<string | null>(null);
  const [errorAskResetPasswordUser, setErrorAskResetPasswordUser] = 
  useState<string | null>(null);
  const [errorMessAskResetPasswordUser, setErrorMessAskResetPasswordUser] =
    useState<string | null>(null);

  const askResetPasswordUser = async (email) => {
    try {
      const response = await axiosInstance.post(
        "/users/forgot-password",
        email
      );
      setSuccessAskResetPasswordUser(response.data);
    } catch (err: any) {
      if (axios.isAxiosError(err) && err.response) {
        if (err.response.status === 500) {
          setErrorMessAskResetPasswordUser(
            err.response.data.debugMessage || "Erreur serveur"
          );
        }
        setErrorAskResetPasswordUser(
          err.response.data?.message ||
            "Erreur lors de la demande de récupération du mot de passe"
        );
      } else {
        setErrorAskResetPasswordUser("Erreur inattendue");
      }
    }
  };

  return {
    askResetPasswordUser,
    successAskResetPasswordUser,
    errorAskResetPasswordUser,
    errorMessAskResetPasswordUser,
  };
};

export const useVerifyUserCode = () => {
  const [userEmailResponse, setuserEmailResponse] = 
  useState<string | null>(null);
  const [errorVerifyUserCode, setErrorVerifyUserCode] = 
  useState<string | null>(null);
  const [errorMessVerifyUserCode, setErrorMessVerifyUserCode] = 
  useState<string | null>(null);

  const verifyUserCode = async (codePin) => {
    try {
      const response = await axiosInstance.get(`/users/Verify-Password-reset-access/${codePin}`);
      setuserEmailResponse(response.data);
    } catch (err: any) {
      if (axios.isAxiosError(err) && err.response) {
        const msg = err.response.data?.message || err.response.data?.debugMessage || "Code PIN invalide ou expiré";
        setErrorMessVerifyUserCode(msg);
      } else {
        setErrorVerifyUserCode("Erreur réseau, veuillez vérifier votre connexion");
      }
    }
  };

  return { verifyUserCode, userEmailResponse, errorVerifyUserCode, errorMessVerifyUserCode };
};

export const useResetPasswordUser = () => {
  const [successResetPasswordUser, setSuccessResetPasswordUser] = useState<string | null>(null);
  const [errorResetPasswordUser, setErrorResetPasswordUser] = useState<string | null>(null);

  const resetPasswordUser = async (newData) => {
    try {
      const response = await axiosInstance.patch(
        "/users/reset-password",
        newData
      );
      setSuccessResetPasswordUser(response.data);
    } catch (err: any) {
      setErrorResetPasswordUser(
        err.message || "Erreur lors du changement du mot de passe"
      );
    }
  };

  return {
    resetPasswordUser,
    successResetPasswordUser,
    errorResetPasswordUser,
  };
};