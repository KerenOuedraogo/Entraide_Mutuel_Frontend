import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import axios from "axios";


export const useGetSolde = (motDePasse: string | null) => {
  const [solde, setSolde] = useState<number | null>(null);
  const [loadingGetSolde, setLoadingGetSolde] = useState(false);
  const [errorGetSolde, setErrorGetSolde] = useState(false);
  const [errorMessageGetSolde, setErrorMessageGetSolde] = useState<string | null>(null);

  useEffect(() => {
    if (!motDePasse) return; // Ne rien faire si pas encore de mot de passe

    const getSolde = async () => {
      setLoadingGetSolde(true);
      setErrorGetSolde(false);
      setErrorMessageGetSolde(null);

      try {
        const response = await axiosInstance.post(`/yennenga-wallet/balance`, { password: motDePasse });
        setSolde(response.data);
        
      } catch (err: any) {
        setErrorGetSolde(true);

        if (axios.isAxiosError(err) && err.response) {
          setErrorMessageGetSolde(
            err.response.data?.debugMessage || err.response.data?.message || "Erreur lors de la récupération du solde"
          );
        } else {
          setErrorMessageGetSolde("Erreur inattendue");
        }
      } finally {
        setLoadingGetSolde(false);
      }
    };

    getSolde();
  }, [motDePasse]);

  return { solde, errorGetSolde, errorMessageGetSolde, loadingGetSolde };
};

export const useVerifyWalletPassword = () => {
  const [loadingVerifyWalletPassword, setLoadingVerifyWalletPassword] = useState(false);
  const [errorVerifyWalletPassword, setErrorVerifyWalletPassword] = useState<string | null>(null);

  const verifyWalletPassword = async (motDePasse: string): Promise<boolean> => {
    setLoadingVerifyWalletPassword(true);
    setErrorVerifyWalletPassword(null);

    try {
      await axiosInstance.post(`/yennenga-wallet/balance`, { password: motDePasse });
      return true;
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        setErrorVerifyWalletPassword(
          err.response.data?.debugMessage || "Mot de passe portefeuille invalide"
        );
      } else {
        setErrorVerifyWalletPassword("Erreur inattendue lors de la verification du mot de passe");
      }
      return false;
    } finally {
      setLoadingVerifyWalletPassword(false);
    }
  };

  return {
    verifyWalletPassword,
    loadingVerifyWalletPassword,
    errorVerifyWalletPassword,
  };
};


export const useChangePassword = ()=>{
  const [successChangePassword, setSuccessChangePassword] = useState(null);
  const [errorChangePassword, setErrorChangePassword] = useState(null);

  const changePassword = async(donnees) =>{
    try {
      const response = await axiosInstance.patch("/yennenga-wallet/change-password", donnees);
      setSuccessChangePassword(response.data);
    } catch (err: any) {
      setErrorChangePassword(err.message || "Erreur lors du changement de mot de passe");
    }
  }

  return{changePassword, successChangePassword, errorChangePassword}
}

export const useAskResetWalletPassword = () => {
  const [successAskResetWalletPassword, setSuccessAskResetWalletPassword] = useState<string | null>(null);
  const [errorAskResetWalletPassword, setErrorAskResetWalletPassword] = useState<string | null>(null);
  const [errorMessAskResetWalletPassword, setErrorMessAskResetWalletPassword] = useState<string | null>(null);
  const [loadingAskResetWalletPassword, setLoadingAskResetWalletPassword] = useState(false);

  const askResetWalletPassword = async (payload: any) => {
    setSuccessAskResetWalletPassword(null);
    setErrorAskResetWalletPassword(null);
    setErrorMessAskResetWalletPassword(null);
    setLoadingAskResetWalletPassword(true);

    try {
      const response = await axiosInstance.post('/yennenga-wallet/forgot-password', payload);
      setSuccessAskResetWalletPassword(response.data);
    } catch (err: any) {
      if (axios.isAxiosError(err) && err.response) {
        setErrorMessAskResetWalletPassword(
          err.response.data?.debugMessage || err.response.data?.message || 'Erreur serveur'
        );
        setErrorAskResetWalletPassword(
          err.response.data?.message || 'Erreur lors de la demande de reinitialisation du mot de passe portefeuille'
        );
      } else {
        setErrorAskResetWalletPassword('Erreur inattendue');
      }
    } finally {
      setLoadingAskResetWalletPassword(false);
    }
  };

  return {
    askResetWalletPassword,
    successAskResetWalletPassword,
    errorAskResetWalletPassword,
    errorMessAskResetWalletPassword,
    loadingAskResetWalletPassword,
  };
};

export const useVerifyWalletResetCode = () => {
  const [walletResetAccess, setWalletResetAccess] = useState<string | null>(null);
  const [errorVerifyWalletResetCode, setErrorVerifyWalletResetCode] = useState<string | null>(null);
  const [errorMessVerifyWalletResetCode, setErrorMessVerifyWalletResetCode] = useState<string | null>(null);
  const [loadingVerifyWalletResetCode, setLoadingVerifyWalletResetCode] = useState(false);

  const verifyWalletResetCode = async (codePin: string) => {
    setErrorVerifyWalletResetCode(null);
    setErrorMessVerifyWalletResetCode(null);
    setLoadingVerifyWalletResetCode(true);

    try {
      const response = await axiosInstance.get(`/yennenga-wallet/verify-password-reset-access/${codePin}`);
      setWalletResetAccess(response.data);
    } catch (err: any) {
      if (axios.isAxiosError(err) && err.response) {
        setErrorMessVerifyWalletResetCode(
          err.response.data?.debugMessage || err.response.data?.message || 'Code invalide ou expire'
        );
      } else {
        setErrorVerifyWalletResetCode('Erreur inattendue');
      }
    } finally {
      setLoadingVerifyWalletResetCode(false);
    }
  };

  return {
    verifyWalletResetCode,
    walletResetAccess,
    errorVerifyWalletResetCode,
    errorMessVerifyWalletResetCode,
    loadingVerifyWalletResetCode,
  };
};

export const useResetWalletPassword = () => {
  const [successResetWalletPassword, setSuccessResetWalletPassword] = useState<string | null>(null);
  const [errorResetWalletPassword, setErrorResetWalletPassword] = useState<string | null>(null);
  const [loadingResetWalletPassword, setLoadingResetWalletPassword] = useState(false);

  const resetWalletPassword = async (payload: any) => {
    setSuccessResetWalletPassword(null);
    setErrorResetWalletPassword(null);
    setLoadingResetWalletPassword(true);

    try {
      const response = await axiosInstance.patch('/yennenga-wallet/reset-password', payload);
      setSuccessResetWalletPassword(response.data);
    } catch (err: any) {
      if (axios.isAxiosError(err) && err.response) {
        setErrorResetWalletPassword(
          err.response.data?.debugMessage || err.response.data?.message || 'Erreur lors de la reinitialisation du mot de passe portefeuille'
        );
      } else {
        setErrorResetWalletPassword('Erreur inattendue');
      }
    } finally {
      setLoadingResetWalletPassword(false);
    }
  };

  return {
    resetWalletPassword,
    successResetWalletPassword,
    errorResetWalletPassword,
    loadingResetWalletPassword,
  };
};

//================ Partie à revoir correctement avec l'api ============
export const useRechargeCompte = () =>{
  const [successRecharge, setSuccessRecharge] = useState(null);
  const [loadingRecharge, setLoadingRecharge] = useState(false);
  const [errorRecharge, setErrorRecharge] = useState(null);
  
  const rechargeCompte = async(montant) =>{
    setLoadingRecharge(true)
    try {
      const response = await axiosInstance.post("/yennenga-wallet/recharges", {montant});
      setSuccessRecharge(response.data)
    } catch (err:any) {
      setErrorRecharge(err.message || "Erreur lors de la recharge")
    }finally{
      setLoadingRecharge(false)
    }
  }

  return {rechargeCompte ,successRecharge, errorRecharge, loadingRecharge}
}

//===================================================================