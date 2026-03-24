import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export const useSetAvatar = () => {
  const [successSetAvatar, setSuccessSetAvatar] = useState(false);
  const [errorSetAvatar, setErrorSetAvatar] = useState(null);

  const setAvatar = async (photo:File) => {
    setSuccessSetAvatar(false)
    try {
      const formData = new FormData();
      formData.append('photo', photo);
      await axiosInstance.put("/users/change-avatar", formData, {
        headers:{
          'Content-Type':'multipart/form-data',
        },
      });
      setSuccessSetAvatar(true);
      
    } catch (err: any) {
      setErrorSetAvatar(err.message || "Erreur lors de l'upload de la photo de profil");
      console.log(err);
    }
  };
  return { setAvatar, successSetAvatar, errorSetAvatar };
};

export const useGetAvatar = () => {
  const [avatar, setAvatar] = useState<string | null>(null);
  const [errorGetAvatar, setErrorGetAvatar] = useState<string | null>(null);

  useEffect(() => {
    const getAvatar = async () => {
      try {
        const response = await axiosInstance.get("/users/avatar", {
          responseType: "blob",
        });

        if (response.data.size === 0) {
          // L'utilisateur n'a pas encore de photo
          setAvatar(null); // ou ne rien faire
        } else {
          const imageUrl = URL.createObjectURL(response.data);
          setAvatar(imageUrl);
        }

      } catch (err: any) {
        setAvatar(null); // IMPORTANT : pour forcer l'affichage de l'image par défaut
        setErrorGetAvatar(err.message || "Erreur lors de l'affichage de la photo de profil");
      }
    };

    getAvatar();
  }, []);

  return { avatar, errorGetAvatar };
};

export const useDeleteAvatar = () =>{
  const [successDeleteAvatar, setSuccessDeleteAvatar] = useState<string|null>(null)
  const [errorDeleteAvatar, setErrorDeleteAvatar] = useState<string|null>(null)

  const deleteAvatar = async() =>{
    try {
      const response = await axiosInstance.put("/users/delete-avatar") //integrer l'uri du bon endpoint qd il sera prêt
      setSuccessDeleteAvatar(response.data)
    } catch (err: any) {
      setErrorDeleteAvatar(err.message || "Erreur lors de la suppression de l'avatar")
    }
  }

  return { deleteAvatar, successDeleteAvatar, errorDeleteAvatar}
}

export const useGetPhotoServ = (filename: string) => {
  const [photoService, setPhotoService] = useState<string | null>(null);
  const [errorGetPhotoServ, setErrorGetPhotoServ] = useState<string | null>(null);

  useEffect(() => {
    const getAvatar = async () => {
      try {
        const response = await axiosInstance.get(`/services/display-photos/${filename}`, {
          responseType: 'blob',
        });

        const imgUrl = URL.createObjectURL(response.data);
        setPhotoService(imgUrl);
      } catch (err: any) {
        setErrorGetPhotoServ(err.message || 'Erreur lors de l’affichage de la photo');
      }
    };

    if (filename) getAvatar();
  }, [filename]);

  return { photoService, errorGetPhotoServ };
};