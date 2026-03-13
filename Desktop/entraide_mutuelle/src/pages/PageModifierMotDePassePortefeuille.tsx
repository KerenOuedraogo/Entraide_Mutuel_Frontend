import React, { useState } from 'react'
import Menu from '../components/Menu'
import { useChangePassword } from '../hooks/usePortefeuille'
import { useForm } from 'react-hook-form';

type WalletPasswordForm = {
  ancienComptePassword: string;
  nouveauComptePassword: string;
  confirmNouveauPassword: string;
}

const PageModifierMotDePassePortefeuille = () => {

  const [formData, setformData]= useState({
    "ancienComptePassword": '',
    "nouveauComptePassword": '',
    "confirmNouveauPassword": ''
  })
  const [isFirstSetup, setIsFirstSetup] = useState(false);

  const {changePassword, successChangePassword, errorChangePassword} = useChangePassword();

  const {register, handleSubmit, formState:{errors}} = useForm<WalletPasswordForm>();

  const onSubmit=() =>{
    if (!isFirstSetup && !formData.ancienComptePassword) {
      return;
    }

    if (formData.nouveauComptePassword.length < 4) {
      return;
    }

    if (formData.nouveauComptePassword !== formData.confirmNouveauPassword) {
      return;
    }

    changePassword({
      ancienComptePassword: isFirstSetup ? '' : formData.ancienComptePassword,
      nouveauComptePassword: formData.nouveauComptePassword,
      confirmNouveauPassword: formData.confirmNouveauPassword,
    });
  }

  return (
    <>
      <div className='h-screen overflow-scroll p-5 flex flex-col  gap-4 relative top-0 bottom-0'>
        {/**================================== Menu ===================================== */}
        <Menu />

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**===================================== BODY ================================== */}
        <div className='mt-28 md:pl-46 md:pr-28'>
          {successChangePassword && <div className='border p-3 rounded-2xl bg-success/20 text-success text-sm font-semibold mb-4'>{successChangePassword}</div>}
          {errorChangePassword && <div className='border p-3 rounded-2xl bg-error/20 text-error text-sm font-semibold mb-4'>Une erreur est survenue lors de la modification du mot de passe de votre portefeuille Yennenga, veuillez réessayer plus tard.</div>}

          <h1 className='text-2xl md:text-3xl text-center jus font-bold md:mt-5'>Modifier le mot de passe <br />de mon portefeuille</h1>
          <div className='mt-4 flex justify-center'>
            <label className='label cursor-pointer gap-3'>
              <span className='label-text text-sm font-semibold'>Premiere configuration du mot de passe portefeuille</span>
              <input type='checkbox' className='checkbox checkbox-secondary checkbox-sm' checked={isFirstSetup} onChange={(e) => setIsFirstSetup(e.target.checked)} />
            </label>
          </div>
          <form className='flex flex-col items-center gap-7 mt-7 md:mt-12 md:space-y-7' onSubmit={handleSubmit(onSubmit)}>
            {!isFirstSetup && (
            <div className='flex flex-col jus gap-1'>
              <span className='text-sm text-secondary font-semibold'>Ancien mot de passe <span className='text-accent'>*</span></span>
              <input type="password" {...register("ancienComptePassword",{required:!isFirstSetup ? "Ce champs est requis" : false, minLength:{value:4, message:"Mot de passe de 4 caracteres"}})} maxLength={6} placeholder='Entrez votre ancien mot de passe' onChange={(e)=> setformData({...formData, ancienComptePassword: e.target.value})} className='input w-xs md:w-md h-12 input-secondary shadow-lg md:text-lg font-semibold' />
              {errors.ancienComptePassword&& <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.ancienComptePassword.message}</div>}
            </div>
            )}
            <div className='flex flex-col gap-1'>
              <span className='text-sm text-secondary font-semibold'>Nouveau mot de passe <span className='text-accent'>*</span></span>
              <input type="password" {...register("nouveauComptePassword",{required:"Ce champs est requis", minLength:{value:4, message:"Mot de passe de 4 caracteres"}})} maxLength={6} placeholder='Entrez le nouveau mot de passe' onChange={(e)=>setformData({...formData, nouveauComptePassword: e.target.value})} className='input w-xs md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' />
              {errors.nouveauComptePassword && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.nouveauComptePassword.message}</div>}
            </div>
            <div className='flex flex-col gap-1'>
              <span className='text-sm text-secondary font-semibold'>Confirmer nouveau mot de passe <span className='text-accent'>*</span></span>
              <input type="password" {...register("confirmNouveauPassword",{required:"Ce champs est requis", minLength:{value:4, message:"Mot de passe de 4 caracteres"}})} maxLength={6} placeholder='Entrez de nouveau le nouveau mot de passe' onChange={(e)=>setformData({...formData, confirmNouveauPassword: e.target.value})} className='input w-xs md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' />
              {errors.confirmNouveauPassword && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.confirmNouveauPassword.message}</div>}
            </div>
            {formData.nouveauComptePassword !== formData.confirmNouveauPassword && formData.confirmNouveauPassword.length > 0 && (
              <div className='h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border'>Les deux mots de passe ne correspondent pas.</div>
            )}
            <button type='submit' className='btn btn-secondary shadow-lg md:mt-2'>Enregistrer</button>
          </form>
        </div>
        {/**============================================================================= */}

      </div>
    </>
  )
}

export default PageModifierMotDePassePortefeuille