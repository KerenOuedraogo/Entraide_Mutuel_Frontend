import { useEffect, useState } from "react"
import axiosInstance from "../api/axiosInstance";
import useSWR from "swr";
import fetcher from "../utils/fetcher";


export const useListNotification = () =>{
  const {data, error, isLoading, mutate} = useSWR("/notification/for-connectuser", fetcher)

  return{
    notifications: data || [],
    errorListNotifs: error,
    isLoading,
    refreshNotifications: mutate,
  }
}

export const useListNotifNonLu = () =>{
  const {data, error, isLoading, mutate} = useSWR("/notification/Unread/for-connectuser",fetcher)
  
  return{
    notificationsNonLu: data || [],
    errorListNotifsNonLu: error,
    isLoadingNonLu: isLoading,
    refreshNotificationNonLu: mutate,
  }
}




export const useMarkAsReadNotif = ()=>{
  const [successMarkAsRead, setSuccessMarkAsRead] = useState(null)
  const [errorMarkAsRead, setErrorMarkAsRead] = useState(null)

  const markAsReadNotif = async(id:number) =>{
    try {
      const response = await axiosInstance.post(`/notification/markAsRead/${id}`)
      setSuccessMarkAsRead(response.data)
    } catch (err:any) {
      setErrorMarkAsRead(err.message || "Erreur lors du marquage de la notification comme lu")
    }
  }

  return{markAsReadNotif, successMarkAsRead, errorMarkAsRead}
}