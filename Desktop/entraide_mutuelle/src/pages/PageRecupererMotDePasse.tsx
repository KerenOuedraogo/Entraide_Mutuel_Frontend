import React, { useState } from 'react'
import { useAskResetPasswordUser } from '../hooks/useUtilisateurs'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const PageRecupererMotDePasse = () => {
  const [formDataEmail, setFormDataEmail] = useState<{email:string|null}>({
    "email": null
  })

  const {askResetPasswordUser, successAskResetPasswordUser, errorAskResetPasswordUser, errorMessAskResetPasswordUser} = useAskResetPasswordUser();
  
  const navigate = useNavigate();

  React.useEffect(()=>{
    if(successAskResetPasswordUser) {
      toast.success("Votre demande a été pris en compte");
      navigate("/succes-demande-de-recuperation")
    }
    if(errorAskResetPasswordUser) toast.error("Une erreur est survenue, veuillez réessayer plus tard...")
  },[successAskResetPasswordUser, errorAskResetPasswordUser, navigate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askResetPasswordUser(formDataEmail)
    //Ici appeler le endpoint qui envoie le mail avec le code pin après avoir verifier le mail
  }



  return (
    <>
      <div className="h-screen p-7 flex flex-col justify-start items-center">
        {errorMessAskResetPasswordUser && <div className='border rounded-2xl bg-error/35 text-error text-sm font-semibold w-sm p-4 mb-4'>{errorMessAskResetPasswordUser}</div>}
        <div className="flex flex-col items-center justify-center p-7 bg-base-100 rounded-2xl shadow  md:mt-5">
          <div className="flex flex-col items-center mb-9">
            <img src="/essitechcourt.png" alt="logo-essitech" className="w-16" />
            <h1 className="text-xl md:text-2xl font-semibold text-secondary">Entraide Mutuelle</h1>
          </div>
          <span className="w-full border md:text-lg text-accent text-center font-semibold p-3 bg-accent/20 mb-3">
            Entrez l'email de votre compte
          </span>
          <p className='text-center text-sm'>Pour récupérer votre compte, nous aurions besoin de votre l'email.</p>
          <p className='text-center text-sm'>Un mail sera envoyé à votre adresse avec un code de récupération.</p>

          <form className='w-full space-y-2 mt-4' onSubmit={handleSubmit}>
            <input type="email" placeholder="Entrez l'email de votre compte" onChange={(e) => setFormDataEmail({...formDataEmail, email: e.target.value})} className='input w-full h-12 input-secondary text-sm md:text-lg text-center shadow-lg' />
            <button type='submit' className='btn btn-sm md:btn-md btn-secondary shadow-lg w-full md:mt-2'>Envoyer</button>
          </form>

        </div>
      </div>
    </>
  )
}

export default PageRecupererMotDePasse