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
        const response = await axiosInstance.get(`/yennenga-wallet/balance/${motDePasse}`);
        setSolde(response.data);
        
      } catch (err: any) {
        setErrorGetSolde(true);

        if (axios.isAxiosError(err) && err.response) {
          setErrorMessageGetSolde(
            err.response.data?.debugMessage || "Erreur lors de la récupération du solde"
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
      await axiosInstance.get(`/yennenga-wallet/balance/${motDePasse}`);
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
      console.log(err);
    }
  }

  return{changePassword, successChangePassword, errorChangePassword}
}

//================ Partie à revoir correctement avec l'api ============
export const useRechargeCompte = () =>{
  const [successRecharge, setSuccessRecharge] = useState(null);
  const [loadingRecharge, setLoadingRecharge] = useState(false);
  const [errorRecharge, setErrorRecharge] = useState(null);
  
  const rechargeCompte = async(montant) =>{
    setLoadingRecharge(true)
    try {
      const response = await axiosInstance.post("/yennenga-wallet/recharges", montant);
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