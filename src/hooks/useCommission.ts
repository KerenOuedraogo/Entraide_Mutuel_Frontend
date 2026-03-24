import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const normalizeCommissionRate = (payload: any): number => {
  if (typeof payload === "number") {
    return payload;
  }

  if (payload && typeof payload.rate === "number") {
    return payload.rate;
  }

  if (payload && payload.data && typeof payload.data.rate === "number") {
    return payload.data.rate;
  }

  return 0;
};

export const useGetCommission = () => {
  const [commissionRate, setCommissionRate] = useState(0);
  const [errorGetCommission, setErrorGetCommission] = useState<string | null>(null);

  useEffect(() => {
    const getCommissionRate = async () => {
      try {
        const response = await axiosInstance.get("/commission/rate");
        setCommissionRate(normalizeCommissionRate(response.data));
      } catch (err: any) {
        setErrorGetCommission(
          err.message || "Erreur lors de l'affichage du taux de commission"
        );
        console.log(err);
      }
    };
    getCommissionRate();
  }, []);

  return { commissionRate, errorGetCommission };
};

export const useUpdateCommission = () => {
  const [successUpdateCommission, setSuccessUpdateCommission] = useState<any>(null);
  const [errorUpdateCommission, setErrorUpdateCommission] = useState<string | null>(null);

  const updateCommissionRate = async (rate: number): Promise<number | null> => {
    setErrorUpdateCommission(null);
    setSuccessUpdateCommission(null);

    try {
      const response = await axiosInstance.post("/commission/rate", { rate });
      setSuccessUpdateCommission(response.data);
      return normalizeCommissionRate(response.data) || rate;
    } catch (err: any) {
      setErrorUpdateCommission(
        err.message || "Erreur lors de la modification du taux de commission"
      );
      console.log(err);
      return null;
    }
  };

  return { updateCommissionRate, successUpdateCommission, errorUpdateCommission };
};

// Utilitaire pour calculer le prix avec commission
export const calculatePriceWithCommission = (basePrice: number, commissionRate: number): number => {
  return basePrice + (basePrice * commissionRate / 100);
};

// Utilitaire pour obtenir le prix de base sans commission
export const calculateBasePrice = (totalPrice: number, commissionRate: number): number => {
  return totalPrice / (1 + commissionRate / 100);
};