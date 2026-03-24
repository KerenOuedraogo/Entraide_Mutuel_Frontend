import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import * as yup from 'yup'
import { useResetPasswordUser } from '../hooks/useUtilisateurs';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const PageNouveauMotDePasse = () => {
  const emailRecuperation = sessionStorage.getItem("emailRecuperation")
  const schemaPassword = yup.object({
    nouveauComptePassword: yup.string().required("Ce champ est requis").min(8, "Minimum 8 caractères"),
    confirmNouveauPassword: yup.string()
      .oneOf([yup.ref("nouveauComptePassword")], "Les mots de passe ne correspondent pas")
      .required("Ce champ est requis"),
  });
  const [formData, setformData] = useState<{
    mail: string | null,
    nouveauComptePassword: string | null,
    confirmNouveauPassword: string | null
  }>({
    "mail": null,
    "nouveauComptePassword": null,
    "confirmNouveauPassword": null
  })

  console.log(formData)

  useEffect(() => {
    setformData({
      mail: emailRecuperation,
      nouveauComptePassword: "",
      confirmNouveauPassword: ""
    })
  }, [emailRecuperation])
  console.log(formData)

  const navigate = useNavigate();

  const { resetPasswordUser, errorResetPasswordUser, successResetPasswordUser } = useResetPasswordUser()

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schemaPassword) });
  console.log(formData)

  const onSubmit = () => {
    resetPasswordUser(formData)
  }


  useEffect(() => {
    if (successResetPasswordUser) {
      toast.success("Votre compte a été récupéré avec succès avec ces nouvelles informations")
      navigate("/connexion")
    }
    if (errorResetPasswordUser) toast.error("Une erreur est survenue, nous n'avons pas pu récupéré votre compte avec ces nouvelles informations")
  }, [successResetPasswordUser, navigate, errorResetPasswordUser])

  return (
    <div className='h-screen flex justify-center items-center'>
      <div className='outline-2 outline-secondary outline-offset-4 shadow-lg p-7 rounded-2xl bg-base-100'>
        <div className="flex flex-col items-center mb-9">
          <img src="/essitechcourt.png" alt="logo-essitech" className="w-16" />
          <h1 className="text-xl md:text-2xl font-semibold text-secondary">Entraide Mutuelle</h1>
        </div>
        <form className='flex flex-col items-center gap-7 mt-7 md:mt-12 md:space-y-7' onSubmit={handleSubmit(onSubmit)}>
          <div className='flex flex-col gap-1'>
            <span className='text-sm text-secondary font-semibold'>Nouveau mot de passe <span className='text-accent'>*</span></span>
            <input type="text" {...register("nouveauComptePassword")} placeholder='Entrez le mot de passe' onChange={(e) => setformData({ ...formData, nouveauComptePassword: e.target.value })} className='input w-xs md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' />
            {errors.nouveauComptePassword && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.nouveauComptePassword.message}</div>}
          </div>
          <div className='flex flex-col gap-1'>
            <span className='text-sm text-secondary font-semibold'>Confirmer nouveau mot de passe <span className='text-accent'>*</span></span>
            <input type="text" {...register("confirmNouveauPassword")} placeholder='Entrez de nouveau le mot de passe' onChange={(e) => setformData({ ...formData, confirmNouveauPassword: e.target.value })} className='input w-xs md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' />
            {errors.confirmNouveauPassword && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.confirmNouveauPassword.message}</div>}
          </div>
          <button type='submit' className='btn btn-secondary shadow-lg md:mt-2'>Enregistrer</button>
        </form>
      </div>
    </div>
  )
}

export default PageNouveauMotDePasse