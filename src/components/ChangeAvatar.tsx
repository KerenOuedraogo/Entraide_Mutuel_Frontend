import React, { useRef } from "react";
import { CameraIcon, Trash2 } from "lucide-react";
import { useDeleteAvatar, useGetAvatar, useSetAvatar } from "../hooks/usePhotos";
import toast from "react-hot-toast";
import { getRealisticProfilePhoto } from "../utils/profilePhoto";

export default function ChangeAvatar() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setAvatar, successSetAvatar, errorSetAvatar } = useSetAvatar();
  const { avatar } = useGetAvatar();
  const { deleteAvatar , successDeleteAvatar, errorDeleteAvatar} = useDeleteAvatar();
  const fallbackAvatar = getRealisticProfilePhoto(sessionStorage.getItem("username") || sessionStorage.getItem("userId") || "profile");

  const openDialog = () => {
    const dialog = document.getElementById("photo_modal") as HTMLDialogElement;
    if (dialog) dialog.showModal();
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await setAvatar(file);
    }
  };

  const handleDelete = () => {
    // Logique pour supprimer la photo ici
    deleteAvatar()
    console.log("Suppression de la photo");
  };

  React.useEffect(()=>{
    if (successDeleteAvatar) {
      toast.success("Votre photo de profil a été supprimé avec succès.")
      window.location.reload()
    }
    if (successSetAvatar) {
      toast.success("Votre photo de profil a été mise à jour avec succès!")
      window.location.reload()
    }
    if (errorDeleteAvatar) toast.error("Votre photo de profil n'a pas pu être supprimé, veuillez réessayer plus tard.")
    if (errorSetAvatar) toast.error("Nous n'avons pas pu mettre à jour votre photo de profil, veuillez réessayer plus tard...")
  }, [successDeleteAvatar, successSetAvatar, errorSetAvatar, errorDeleteAvatar])

  return (
    <div>
      <div
        className="relative w-32 h-32 rounded-full overflow-hidden group shadow-md border border-blue-200 cursor-pointer"
        onClick={avatar? openDialog :handleFileSelect}
      >
        <img
          src={avatar || fallbackAvatar}
          alt="avatar"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <CameraIcon className="text-white w-6 h-6" />
        </div>
      </div>

      <label htmlFor="avatar-file-input" className="sr-only">Choisir une photo de profil</label>
      <input
        id="avatar-file-input"
        type="file"
        accept="image/*"
        title="Choisir une photo de profil"
        aria-label="Choisir une photo de profil"
        onChange={handleChange}
        ref={fileInputRef}
        className="hidden"
      />

      <dialog id="photo_modal" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <div className="flex items-center gap-3 p-4 border-b cursor-pointer hover:bg-base-200"
            onClick={handleFileSelect}>
            <CameraIcon />
            <span className="font-semibold">Modifier la photo</span>
          </div>
          <div className="flex items-center gap-3 p-4 cursor-pointer hover:bg-base-200"
            onClick={handleDelete}>
            <Trash2 />
            <span className="font-semibold">Supprimer la photo</span>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>Fermer</button>
        </form>
      </dialog>
    </div>
  );
}