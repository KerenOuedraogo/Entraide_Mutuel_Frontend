import { yupResolver } from '@hookform/resolvers/yup'
import { Bell, Circle, CircleUserRound, EqualApproximately, Handshake, Home, ScrollText, Settings, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import * as yup from 'yup'
import { useListCategorie } from '../hooks/useCategories'
import { useCreateService, useCreateServiceAdmin } from '../hooks/useServices'
import { useAuthContext } from '../context/AuthContext'
import Menu from '../components/Menu'
import MenuAdmin from '../components/MenuAdmin'
import toast from 'react-hot-toast'
import { useListUsers } from '../hooks/useUtilisateurs'
import { useGetYennenga } from '../hooks/useYennenga'

const PageCreationService = () => {
  const role = sessionStorage.getItem("role");

  const [selectedCategorie, setSelectedCategorie] = useState<string[]>([])

  const [formData, setFormData] = useState({
    "libelle": null,
    "description": null,
    "montant": null,
    "contact": null,
    "categorieLibelle": [],
    "photo": null
  })

  const [formDataAdmin, setFormDataAdmin] = useState({
    "libelle": null,
    "description": null,
    "montant": null,
    "contact": null,
    "username": null,
    "categorieLibelle": [],
    "photo": null
  })

  const schema = yup
    .object({
      libelle: yup
        .string().required("Ce champ est obligatoire"),
      description: yup
        .string().required("Ce champs est obligatoire"),
      contact: yup
        .string()
        .transform((value) => value.replace(/\s+/g, '')) // supprime tous les espaces
        .matches(/^\+226\d{8}$/, "Le numéro doit commencer par +226 suivi de 8 chiffres")
        .required("Le champ 'telephone' est obligatoire"),
      montant: yup
        .number().required("Ce champ est obligatoire")
    }).required()
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  })

  const { listCateg } = useListCategorie();
  const { createService, loadingCreateService, successCreation, errorCreation } = useCreateService();
  const { listUsers } = useListUsers();
  const { createServiceAdmin, loadingCreateServiceAdmin, successCreationAdmin, errorCreationAdmin } = useCreateServiceAdmin();

  const { valeurYennenga } = useGetYennenga();

  const onSubmit = () => {
    if (role === "Admin" || role === "Super admin") {
      const formAdmin = new FormData()
      formAdmin.append("libelle", formDataAdmin.libelle)
      formAdmin.append("description", formDataAdmin.description)
      formAdmin.append("username", formDataAdmin.username)
      formAdmin.append("montant", formDataAdmin.montant.toString())
      formAdmin.append("contact", formDataAdmin.contact.toString())
      formDataAdmin.categorieLibelle.forEach(cat => {
        formAdmin.append("categorieLibelles", cat)
      });
      if (formDataAdmin.photo && formDataAdmin.photo[0]) {
        formAdmin.append("photo", formDataAdmin.photo[0])
      }
      createServiceAdmin(formAdmin)
    }
    else {
      const form = new FormData()
      form.append("libelle", formData.libelle)
      form.append("description", formData.description)
      form.append("montant", formData.montant.toString())
      form.append("contact", formData.contact.toString())
      formData.categorieLibelle.forEach(cat => {
        form.append("categorieLibelles", cat)
      });
      if (formData.photo && formData.photo[0]) {
        form.append("photo", formData.photo[0])
      }
      createService(form)
    }

  }


  //fonction permettant de selectionner plusieurs categories et les stocker dans le tableau "selectedCategorie"
  const selectHandleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedCategorie.includes(value)) {
      setSelectedCategorie([...selectedCategorie, value])
    }
    e.target.selectedIndex = 0; //permet de réinitialiser le select
  }

  //fonction permettant de retirer une categorie du tableau "selectedCategorie"
  const removeCategorie = (categorie: string) => {
    setSelectedCategorie(selectedCategorie.filter(cat => cat !== categorie))
  }

  React.useEffect(() => {
    if (role === "Admin" || role === "Super admin") {
      setFormDataAdmin((prevFormData) => ({
        ...prevFormData,
        categorieLibelle: selectedCategorie,
      }))
    } else {
      setFormData((prevFormData) => ({
        ...prevFormData,
        categorieLibelle: selectedCategorie,
      }))
    }

  }, [selectedCategorie, role])

  React.useEffect(() => {
    if (successCreation) toast.success("Votre création de service a été bien pris en compte")
    if (successCreationAdmin) {
      toast.success("Le service a été créé avec succès pour cet utilisateur");
      window.location.reload();
    }
    if (errorCreation) toast.error("Votre création de service n'a pas pu être prise en compte, veuillez réessayer...")
    if (errorCreationAdmin) toast.error("Le service n'a pas pu être créé pour cet utilisateur, veuillez réessayer...")
  }, [successCreation, successCreationAdmin, errorCreation, errorCreationAdmin])

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin />}
        {role === "Utilisateur" && <Menu />}

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}


        {/**================================== BODY ================================= */}
        <div className='pt-18 md:pt-25 md:pl-25'>
          <div className='md:flex md:flex-col md:items-center pt-7'>
            <h1 className='text-2xl md:text-4xl text-secondary font-bold mt-3 mb-4 pb-3'>Création de service</h1>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-8'>
              <div className='md:flex md:flex-col'>
                <span className='text-sm md:text-base'>Titre <span className="text-accent">*</span></span>
                <input type="text" id="libelle" {...register("libelle")}
                  onChange={
                    (e) => {
                      if (role === "Admin" || role === "Super admin")
                        setFormDataAdmin({ ...formDataAdmin, libelle: e.target.value });
                      else {
                        setFormData({ ...formData, libelle: e.target.value });
                      }
                    }
                  } className="mt-2 w-full md:w-xl md:h-14 input z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary " placeholder="Titre du service" />
                {errors.libelle && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.libelle.message}</div>}
              </div>
              <div>
                <span className='text-sm md:text-base'>Description <span className="text-accent">*</span></span>
                <textarea id="description" {...register("description")}
                  onChange={
                    (e) => {
                      if (role === "Admin" || role === "Super admin")
                        setFormDataAdmin({ ...formDataAdmin, description: e.target.value });
                      else {
                        setFormData({ ...formData, description: e.target.value });
                      }
                    }
                  } className="mt-2 w-full textarea z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary" placeholder="Description du service" />
                {errors.description && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.description.message}</div>}
              </div>
              <div className='fieldset'>
                <span className='text-sm md:text-base'>Photo <span className="text-accent">*</span></span>
                <input type="file" accept='image/*' className="file-input file-input-secondary w-full md:h-14 border-2"
                  onChange={
                    (e) => {
                      if (role === "Admin" || role === "Super admin")
                        setFormDataAdmin({ ...formDataAdmin, photo: e.target.files });
                      else {
                        setFormData({ ...formData, photo: e.target.files });
                      }
                    }
                  } />
                {(role === "Admin" || role === "Super admin") ?
                  formDataAdmin.photo && formDataAdmin.photo[0] && (
                    <img
                      src={URL.createObjectURL(formDataAdmin.photo[0])}
                      alt="Aperçu"
                      className="w-28 md:w-32 h-28 md:h-32 object-cover rounded-xl border-2 border-secondary mt-3"
                    />
                  )
                  : formData.photo && formData.photo[0] && (
                    <img
                      src={URL.createObjectURL(formData.photo[0])}
                      alt="Aperçu"
                      className="w-28 md:w-32 h-28 md:h-32 object-cover rounded-xl border-2 border-secondary mt-3"
                    />
                  )}
              </div>
              <div>
                <div className="flex space-x-0.5">
                  <span className='text-sm md:text-base'>Montant <span className="text-accent">*</span></span>
                  {
                    formData.montant ? <span className='text-sm md:text-base font-semibold flex items-center'>( <EqualApproximately /> {formData.montant * valeurYennenga + " Fcfa"} )</span>
                      : formDataAdmin.montant ? <span className='text-sm md:text-base font-semibold flex items-center'>(<EqualApproximately /> {formDataAdmin.montant * valeurYennenga + " Fcfa"} )</span>
                        : null
                  }
                </div>
                <input type="text" id="montant" {...register("montant")}
                  onChange={
                    (e) => {
                      if (role === "Admin" || role === "Super admin")
                        setFormDataAdmin({ ...formDataAdmin, montant: Number(e.target.value) });
                      else {
                        setFormData({ ...formData, montant: Number(e.target.value) });
                      }
                    }
                  } className="mt-2 w-full md:h-14 input z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary" placeholder="Montant du service en Yennenga" />
                {errors.montant && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.montant.message}</div>}
              </div>
              <div>
                <span className='text-sm md:text-base'>Numéro à contacter pour bénéficier du service <span className="text-accent">*</span></span>
                <input type="tel"
                  id="contact"
                  {...register("contact")}
                  onChange={
                    (e) => {
                      if (role === "Admin" || role === "Super admin")
                        setFormDataAdmin({ ...formDataAdmin, contact: e.target.value });
                      else {
                        setFormData({ ...formData, contact: e.target.value });
                      }
                    }
                  }
                  className="mt-2 w-full md:h-14 input z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary"
                  placeholder="+226 75000000"
                  defaultValue="+226 "
                />
                {errors.contact && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.contact.message}</div>}
              </div>
              <div className='flex flex-col'>
                <span className='text-sm md:text-base'>Catégorie <span className="text-accent">*</span></span>
                <div className='flex flex-wrap gap-2 my-2'>
                  {selectedCategorie.map((categorie) => (
                    <div key={categorie} className='badge badge-secondary badge-sm md:badge-md text-base-100'>
                      <span>{categorie}</span>
                      <button className='hover:text-error font-bold' title='Retirer' onClick={() => removeCategorie(categorie)}>&times;</button>
                    </div>
                  ))}
                </div>
                <select id='categorieLibelle' onChange={selectHandleChange} className='w-full md:h-14 select z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary'>
                  <option value="" disabled selected>-- Choisissez des catégories ---</option>
                  {listCateg
                    .filter(categorie => !selectedCategorie.includes(categorie))
                    .map((categorie) => (
                      categorie.active && <option key={categorie.id} value={categorie.libelle}>{categorie.libelle}</option>
                    ))}
                </select>
              </div>
              {(role === "Admin" || role === "Super admin") &&
                <div className='flex flex-col'>
                  <span className='text-sm md:text-base'>Propriétaire <span className="text-accent">*</span></span>
                  <select id="user"
                    onChange={
                      (e) => {
                        setFormDataAdmin({ ...formDataAdmin, username: e.target.value });
                      }
                    } className='w-full md:h-14 select z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary'>
                    <option value="" disabled>-- Choisissez un utilisateur ---</option>
                    {listUsers.map((utilisateur) => (
                      utilisateur.actif && utilisateur.roleName ==='Utilisateur' && <option key={utilisateur.id} value={utilisateur.username}>{utilisateur.username}</option>
                    ))}
                  </select>
                </div>
              }
              <button className='btn btn-sm md:btn-md btn-secondary' type='submit' disabled={loadingCreateService || loadingCreateServiceAdmin}>Publier</button>
            </form>
          </div>
          {successCreation &&
            //Alert pour notifier à l'utilisateur que sa publication est en évaluation
            <div role="alert" className="alert alert-vertical sm:alert-horizontal mt-7">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className='text-xs md:text-sm'>
                Vous y êtes presque! <br className='md:hidden' />
                Votre service est en cours d'évaluation <br className='md:hidden' /> et sera bientôt disponible.
              </span>
              <div>
                <form method='alert'>
                  <button className="btn btn-xs md:btn-sm btn-primary">D'accord</button>
                </form>
              </div>
            </div>
          }

        </div>
        {/**========================================================================= */}
      </div>



    </>

  )
}

export default PageCreationService