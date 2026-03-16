import { useEffect, useState } from "react"
import axiosInstance from "../api/axiosInstance";
import axios, { AxiosError } from "axios";

export const useListTransaction = () =>{
  const [listTransaction, setListTransaction] = useState([]);
  const [errorListTransaction, setErrorListTransaction] = useState<string|null>(null)

  useEffect(()=>{
    const getListTransaction = async() =>{
      try {
        const response = await axiosInstance.get("/transactions/historiques")
        setListTransaction(response.data)
      } catch (err:any) {
        setErrorListTransaction(err.message || "Erreur lors de l'affichage de la liste des transactions")
      }
    }

    getListTransaction()
  }, [])
  return{listTransaction, errorListTransaction}
}


export const useRequestService = () =>{
  const [successRequestServ, setSuccessRequestServ] = useState<string|null>(null)
  const [errorRequestServ, setErrorRequestServ] = useState<string|null>(null)
  const [errorWithStatuRequestServ, setErrorWithStatuRequestServ] = useState<string|null>(null)

  const requestService = async(infoServ)=>{
    try {
      const response = await axiosInstance.post("/services/requests", { serviceId: infoServ })
      setSuccessRequestServ(response.data)
    } catch (err:any) {
      if (axios.isAxiosError(err) && err.response){
        if(err.response?.status === 500){
          setErrorWithStatuRequestServ(err.response.data.debugMessage ||"Erreur serveur")
        }
        setErrorRequestServ(err.response.data?.message || "Erreur lors de la demande du service")
      } else {
        setErrorRequestServ("Erreur inattendue");
      }
    }
  }

  return {requestService, successRequestServ, errorRequestServ, errorWithStatuRequestServ}
}

export const useConfirmServiceRendu = () =>{
  const [successConfirmServiceRendu, setSuccessConfirmServiceRendu] = useState<string|null>(null)
  const [errorConfirmServiceRendu, setErrorConfirmServiceRendu] = useState<string|null>(null)
  const [errorWithStatuConfirmServiceRendu, setErrorWithStatuConfirmServiceRendu] = useState<string|null>(null)

  const confirmServiceRendu = async(infoServ)=>{
    try {
      const response = await axiosInstance.patch("/services/requests/confirm", infoServ)
      setSuccessConfirmServiceRendu(response.data)
    } catch (err:any) {
      if (axios.isAxiosError(err) && err.response){
        if(err.response?.status === 500){
          setErrorWithStatuConfirmServiceRendu(err.response.data.debugMessage ||"Erreur serveur")
        }
        setErrorConfirmServiceRendu(err.response.data?.message || "Erreur lors de la demande du service")
      } else {
        setErrorConfirmServiceRendu("Erreur inattendue");
      }
    }
  }

  return {confirmServiceRendu, successConfirmServiceRendu, errorConfirmServiceRendu, errorWithStatuConfirmServiceRendu}
}

export const useListTransactionAdmin = () =>{
  const [listTransactionAdmin, setListTransactionAdmin] = useState([]);
  const [errorListTransactionAdmin, setErrorListTransactionAdmin] = useState<string|null>(null)

  useEffect(()=>{
    const getListTransactionAdmin = async() =>{
      try {
        const response = await axiosInstance.get("/transactions/admin-transaction")
        setListTransactionAdmin(response.data)
      } catch (err:any) {
        setErrorListTransactionAdmin(err.message || "Erreur lors de l'affichage de la liste des transactions")
      }
    }

    getListTransactionAdmin()
  }, [])
  return{listTransactionAdmin, errorListTransactionAdmin}
}