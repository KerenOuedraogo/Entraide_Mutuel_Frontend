import { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin"
import { useGetYennenga, useUpdateYennenga } from "../../hooks/useYennenga"
import toast from "react-hot-toast";
import AdminBackButton from "../../components/AdminBackButton";

const PageModifierYennengaValeur = () => {

  const {valeurYennenga} = useGetYennenga();
  const {updateValue, successUpdateYennenga, errorUpdateYennenga} = useUpdateYennenga();

  useEffect(()=>{
    if(successUpdateYennenga){
      toast.success("La mise à jour de la valeur a été effectué avec succès")
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
    if (errorUpdateYennenga) {
      toast.error("Une erreur est survenue, veuillez réessayer plus tard... ")
    }
  },[successUpdateYennenga, errorUpdateYennenga])
  
  const [newValue, setNewValue] = useState("")
  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <MenuAdmin />

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**============================== BODY ============================== */}
        <div className='mt-32 md:pl-46 md:pr-28'>
          <AdminBackButton to='/gestion-du-yennenga' />

          {errorUpdateYennenga&&<div className="text-lg border p-4 mb-3 bg-error/35 text-error font-semibold">Une erreur est survenue, veuillez reéssayer plus tard...</div>}
          <h1 className='text-xl md:text-2xl font-semibold mb-7'>Modifier le coût du Yennenga</h1>

          <div className='flex flex-col gap-1'>
            <div className='flex justify-between items-center font-semibold mb-9 border outline-2 outline-secondary p-3 rounded-xl bg-secondary text-base-100'>
              <span className="text-lg">Valeur actuelle</span>
              <span className="text-xl">{valeurYennenga} FCFA</span>
            </div>

            <span className='text-sm text-secondary font-semibold'>Nouveau coût du Yennenga</span>
            <input type="text" placeholder='Entrer la nouvelle valeur' className='input w-full h-20 input-secondary text-lg font-semibold shadow-lg z-0' onChange={(e)=> setNewValue(e.target.value)}/>

            <div className='flex justify-center md:justify-end  mt-3'>
              <button className='btn btn-sm md:btn-md btn-secondary shadow-lg w-52 mt-2' onClick={() => document.getElementById("confirme_modification").showModal()}>Modifier</button>
            </div>
          </div>

          <dialog id={"confirme_modification"} className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
              <h3 className="font-bold text-lg text-center">Mise à jour du coût du Yennenga</h3>
              <p className="py-4 text-center">Confirmer la modification du coût du Yennenga avec cette nouvelle valeur. </p>
              <div className="modal-action">

                <form method="dialog" className='flex justify-center gap-9 w-full'>
                  <button className='btn btn-sm md:btn-md btn-secondary' onClick={()=>updateValue(Number(newValue))} >Confirmer</button>
                  <button className="btn btn-sm md:btn-md">Annuler</button>
                </form>
              </div>
            </div>
          </dialog>

        </div>
        {/**================================================================== */}

      </div>
    </>
  )
}

export default PageModifierYennengaValeur