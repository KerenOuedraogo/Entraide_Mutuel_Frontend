import React, { useState } from 'react'
import Menu from '../components/Menu';
import { useChangePasswordUser } from '../hooks/useUtilisateurs';
import toast from 'react-hot-toast';

const PageModifierMotDePasse = () => {
  const [formDataUpdate, setFormDataUpdate] = useState(
    {
      ancienComptePassword: "",
      nouveauComptePassword: "",
      confirmNouveauPassword: ""
    }
  )

  const { changePasswordUser, errorChangePasswordUser, successChangePasswordUser } = useChangePasswordUser();

  React.useEffect(() => {
    if (errorChangePasswordUser) toast.error("Une erreur est survenue lors de votre demande à changer votre mot de passe, veuillez réessayer plus tard...")

  }, [errorChangePasswordUser])

  const handleSubmit = (e:React.FormEvent)=>{
    e.preventDefault();
    changePasswordUser(formDataUpdate)
  }

  return (
    <div className='h-screen overflow-scroll p-5 flex flex-col gap-4 relative top-0 bottom-0'>
      {/**================================== Menu ===================================== */}
      <Menu />

      {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

      {/**===================================== BODY ================================== */}
      <div className='mt-30 md:pl-46 md:pr-28'>
        {successChangePasswordUser && <div className='border p-3 rounded-2xl bg-success/20 text-success text-sm font-semibold mb-4'>Votre demande de modification de mot de passe a bien été prise en compte, <br className='hidden md:block' /> veuillez vérifier votre boite mail pour finaliser la procédure.</div>}
        <h1 className='text-xl md:text-3xl text-center jus font-bold md:mt-5'>Modifier mon mot de passe</h1>
        <form className='flex flex-col md:items-center gap-7 mt-7 md:mt-12 md:space-y-7' onSubmit={handleSubmit}>
          <div className='flex flex-col jus gap-1'>
            <span className='text-xs md:text-sm text-secondary font-semibold'>Ancien mot de passe</span>
            <input type="password" placeholder='Entrez votre ancien mot de passe' className='input w-full md:w-md h-12 input-secondary shadow-lg md:text-lg font-semibold' onChange={(e)=>{setFormDataUpdate({...formDataUpdate, ancienComptePassword:e.target.value})}}/>
          </div>
          <div className='flex flex-col gap-1'>
            <span className='text-xs md:text-sm text-secondary font-semibold'>Nouveau mot de passe</span>
            <input type="password" placeholder='Entrez le nouveau mot de passe' className='input w-full md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' onChange={(e)=>{setFormDataUpdate({...formDataUpdate, nouveauComptePassword:e.target.value })}}/>
          </div>

          <div className='flex flex-col gap-1'>
            <span className='text-xs md:text-sm text-secondary font-semibold'>Confirmer mot de passe</span>
            <input type="password" placeholder='Confirmer le nouveau mot de passe' className='input w-full md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' onChange={(e)=>{setFormDataUpdate({...formDataUpdate, confirmNouveauPassword:e.target.value})}}/>
          </div>

          <button type='submit' className='btn btn-sm md:btn-md btn-secondary shadow-lg md:mt-2'>Enregistrer</button>
        </form>

      </div>
      {/**============================================================================= */}

    </div>
  )
}

export default PageModifierMotDePasse