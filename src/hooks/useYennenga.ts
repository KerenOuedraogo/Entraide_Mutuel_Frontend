import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export const useGetYennenga = () => {
  const [valeurYennenga, setValeurYennenga] = useState(0);
  const [errorGetYennenga, setErrorGetYennenga] = useState(null);

  useEffect(() => {
    const getValeurYennenga = async () => {
      try {
        const response = await axiosInstance.get("/yennenga/values");
        setValeurYennenga(response.data);
      } catch (err: any) {
        setErrorGetYennenga(
          err.message || "Erreur lors de l'affichage de la valeur du yennenga"
        );
      }
    };
    getValeurYennenga();
  }, []);

  return { valeurYennenga, errorGetYennenga };
};

export const useUpdateYennenga = () => {
  const [successUpdateYennenga, setSuccessUpdateYennenga] = useState(null);
  const [errorUpdateYennenga, setErrorUpdateYennenga] = useState(null);

  const updateValue = async (montant: number) => {
    try {
      const response = await axiosInstance.post("/yennenga/values", montant);
      setSuccessUpdateYennenga(response.data);
    } catch (err: any) {
      setErrorUpdateYennenga(
        err.message || "Erreur lors de la modification de la valeur du Yennenga"
      );
    }
  };

  return { updateValue, successUpdateYennenga, errorUpdateYennenga };
};

export const useGetYennengaHist = () => {
  const [historiqueYennenga, setHistoriqueYennenga] = useState([]);
  const [errorHistorique, setErrorHistorique] = useState(null);

  useEffect(() => {
    const getHistorique = async () => {
      try {
        const response = await axiosInstance.get("/yennenga/values/historic");
        setHistoriqueYennenga(response.data);
      } catch (err: any) {
        setErrorHistorique(err.message || "Erreur lors d'affichage de yenenga");
      }
    };
    getHistorique();
  }, []);
  return { historiqueYennenga, errorHistorique };
};
