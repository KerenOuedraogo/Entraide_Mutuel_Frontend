import { useEffect, useState } from "react"
import axiosInstance from "../api/axiosInstance"


export const useNotation = () =>{
  const [successNotation, setSuccessNotation]=useState<string|null>(null)
  const [errorNotation, setErrorNotation]=useState<string|null>(null)

  const noterService = async(note) =>{
    try {
      const response = await axiosInstance.post("/Evaluate", note)
      setSuccessNotation(response.data)
    } catch (err:any) {
      setErrorNotation(err.message || "Erreur lors de la notation")
    }
  }

  return {noterService, successNotation, errorNotation}
}


export const useSignalisation = () =>{
  const [successSignalisation, setSuccessSignalisation]=useState<string|null>(null)
  const [errorSignalisation, setErrorSignalisation]=useState<string|null>(null)

  const signalerService = async(signal) =>{
    try {
      const response = await axiosInstance.post("/Alert-Service", signal)
      setSuccessSignalisation(response.data)
    } catch (err:any) {
      setErrorSignalisation(err.message || "Erreur lors de la signalisation")
    }
  }

  return {signalerService, successSignalisation, errorSignalisation}
}

export const useListSignal = (serviceId:string|number) =>{
  const [listSignal, setListSignal] = useState([])
  const [errorListSignal, setErrorListSignal] = useState<string|null>(null)

  useEffect(()=>{
    if (!serviceId) return;
    const getListSignal = async() =>{
      try {
        const response = await axiosInstance.get(`/Alert-Service/${serviceId}`)
        setListSignal(response.data)
      } catch (err:any) {
        setErrorListSignal(err.message || "Erreur lors de l'affichage de la liste des signalements")
      }
    }
    getListSignal()
  },[serviceId])

  return {listSignal, errorListSignal}
}

export const useListNote = (serviceId:string|number) =>{
  const [listNote, setListNote] = useState([])
  const [errorListNote, setErrorListNote] = useState<string|null>(null)

   useEffect(()=>{
    if (!serviceId) return;
    const getListNote = async() =>{
      try {
        const response = await axiosInstance.get(`/Evaluate/${serviceId}`)
        setListNote(response.data)
      } catch (err:any) {
        setErrorListNote(err.message || "Erreur lors de l'affichage de la liste des signalements")
      }
    }
    getListNote()
  },[serviceId])

  return {listNote, errorListNote}
}