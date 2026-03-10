import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export const useSubscribe = () => {
  const [successSubscription, setSuccesSubscription] = useState(null);
  const [errorSubscription, setErrorSubscription] = useState(null);
  const [loadingSubscription, setLoadingSubscription] = useState(false);

  const subscribe = async(plan:string) =>{
    setLoadingSubscription(true);
    try {
      const response = await axiosInstance.post("/transactions/subcriber", plan);
      setSuccesSubscription(response.data);
    } catch (err:any) {
      setErrorSubscription(err.message || "Erreur lors de l'abonnement à cette formule");
      console.log(err);
    } finally{
      setLoadingSubscription(false);
    }
  }

  return{subscribe, successSubscription, loadingSubscription, errorSubscription}
};

export const useSuscriptionDetails = () => {
  const [detailSubscription, setDetailSubscription] = useState({});
  const [errorDetailSubscription, setErrorDetailSubscription] = useState(null);

  useEffect(()=>{
    const getSubscriptionDetail = async() =>{
      try {
        const response = await axiosInstance.get("/subcription");
        setDetailSubscription(response.data);
      } catch (err:any) {
        setErrorDetailSubscription(err || "Erreur lors de l'affichage des détails de l'abonnement")
        console.log(err)
      }
    }

    getSubscriptionDetail();
  },[])

  return{detailSubscription, errorDetailSubscription}
};
