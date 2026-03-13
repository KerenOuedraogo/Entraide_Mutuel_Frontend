import { Bell, Circle, CircleUserRound, Edit, Handshake, Home, ScrollText, Settings, Trash2Icon, X } from 'lucide-react'
import React, { useState } from 'react'
import { categorieType } from '../../types/categorieType'
import * as yup from "yup"
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useCreateCategorie, useDeleteCategorie, useListCategorie, useUpdateCategorie } from '../../hooks/useCategories'
import MenuAdmin from '../../components/MenuAdmin'
import toast from 'react-hot-toast'
import AdminBackButton from '../../components/AdminBackButton'

const PageCategorieAdmin = () => {

  const [formDataCreate, setFormDataCreate] = useState({
    "libelle": null,
    "active": true
  })

  const [formDataUpdate, setFormDataUpdate] = useState({
    "libelle": null,
    "active": true
  })

  //schema et useForm pour gérer le formulaire de création
  const schemaCreate = yup
    .object({
      libelle: yup
        .string().required("Ce champs est requis"),
      active: yup
        .boolean().required("Ce champs est requis")
    }).required()
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schemaCreate),
  });


  //schema et useForm pour gérer le formulaire de modification
  const schemaUpdate = yup
    .object({
      libelleMaJ: yup
        .string().required("Ce champs est requis"),
      activeMaJ: yup
        .boolean().required("Ce champs est requis")
    }).required()


  const { submitCateg, successCreationCateg, errorCreationCateg } = useCreateCategorie();
  const { listCateg } = useListCategorie();
  const { deleteCateg, successDeleteCateg, errorDeleteCateg } = useDeleteCategorie();
  const { updateCateg, successUpdateCateg, errorUpdateCateg } = useUpdateCategorie();

  const onsubmit = () => {
    submitCateg(formDataCreate);
    reset();
  }

  const onDelete = (id: number) => {
    deleteCateg(id);
  }

  const onUpdate = (id: number) => {
    updateCateg(id, formDataUpdate)
  }

  React.useEffect(()=>{
    if (successDeleteCateg) {
      toast.success("La catégorie a été supprimée avec succès")
      setTimeout(()=>{
        window.location.reload()
      },3000)
      
    }
    if (successUpdateCateg) {
      toast.success("La catégorie a été modifiée avec succès")
      setTimeout(()=>{
        window.location.reload()
      },3000)
    }
    
    if (errorDeleteCateg) toast.error("La catégorie n'a pas pu être supprimée")
    if (errorUpdateCateg) toast.error("La catégorie n'a pas pu être modifiée ")
  }, [successDeleteCateg, successUpdateCateg, errorDeleteCateg, errorUpdateCateg])

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">

        {/**================================== Menu ===================================== */}
        <MenuAdmin />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}


        {/**============= Formulaire pour enregistrer une nouvelle categorie ================ */}
        <div className='mt-25'>
          <AdminBackButton to='/gestion-des-services' />

          <div className='md:flex md:flex-col md:gap-5 md:justify-center md:space-y-6'>
            {errorCreationCateg && <p className="bg-error border h-15 mb-4 text-sm text-white flex items-center justify-around">{errorCreationCateg}</p>}
            <div className='text-2xl md:text-3xl text-secondary font-bold pt-7 pb-3 md:text-center'>
              <h1 >Nouvelle catégorie</h1>
            </div>
            <div className='flex flex-col h-2/3 gap-4 md:items-center'>
              <form className='flex flex-col space-y-5 md:w-lg md:gap-5' onSubmit={handleSubmit(onsubmit)}>
                <div>
                  <span className='text-sm font-semibold'>Libellé <span className="text-accent">*</span></span>
                  <input type="text" {...register("libelle")} id="" placeholder='Entrez le libellé de la catégorie' className='input input-secondary w-full md:h-14 rounded-xl pl-3 ' onChange={(e) => setFormDataCreate({ ...formDataCreate, libelle: e.target.value })} />
                  {errors.libelle && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.libelle.message}</div>}
                </div>

                <div className='flex flex-col'>
                  <span className='text-sm font-semibold'>Status <span className="text-accent">*</span></span>
                  <select {...register("active")} className='select select-secondary w-full md:h-14 rounded-xl pl-3' onChange={(e) => setFormDataCreate({ ...formDataCreate, active: e.target.value })}>
                    <option value="true">Actif</option>
                    <option value="false">Non actif</option>
                  </select>
                  {errors.active && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border ">{errors.active.message}</div>}
                </div>


                <button className='btn btn-sm md:btn-md btn-secondary' type='submit'>Enregistrer</button>
              </form>

            </div>
          </div>

          {/**======================================================= */}

          {/**============= Liste des categories actuelles ================ */}

          <div className='flex flex-col justify-between gap-4 md:px-56'>
            <h1 className='text-2xl md:text-3xl text-secondary font-bold mt-5 md:mt-10'>Liste des catégories</h1>
            <div className='flex flex-col justify-between gap-4'>
              {listCateg.length === 0 ? <div className='text-sm md:mt-5'>Aucun catégorie disponible.</div> : listCateg.map((categorie) => (
                <div className='flex justify-between items-center h-15 px-3 border-b-2' key={categorie.id}>
                  <div>
                    <h2 className='md:text-lg font-semibold'>{categorie.libelle}</h2>
                    <h2 className='text-xs md:text-sm font-semibold text-secondary'>
                      {categorie.active ?
                        <span className='text-green-500'>Active</span> :
                        <span className='text-red-800'>Non active</span>}
                    </h2>
                  </div>
                  <div className='flex items-center gap-3'>
                    {/* Modal de modification */}
                    <button
                      className='btn btn-sm md:btn-md btn-secondary'
                      title={`Modifier la categorie ${categorie.libelle}`}
                      aria-label={`Modifier la categorie ${categorie.libelle}`}
                      onClick={() => {
                      setFormDataUpdate({
                        libelle: categorie.libelle,
                        active: categorie.active
                      });
                      (document.getElementById(`edit_modal_${categorie.id}`) as HTMLDialogElement).showModal()
                    }}>
                      <Edit color='#fff' />
                    </button>
                    <dialog id={`edit_modal_${categorie.id}`} className="modal modal-bottom sm:modal-middle">
                      <div className="modal-box">
                        <h3 className="font-bold text-lg">Modicatication de la categorie selectionnée</h3>
                        <p className="py-4">Veuillez entrer les nouvelles informations:</p>
                        <div className="modal-action w-full">
                          <form method='dialog' className='border-secondary flex flex-col space-y-5 w-lg md:gap-5'>
                            <input type="text" className='input input-secondary w-full md:h-14' onChange={(e) => setFormDataUpdate({ ...formDataUpdate, libelle: e.target.value })} defaultValue={categorie.libelle} />

                            <select className='w-full md:h-14 select select-secondary' onChange={(e) => setFormDataUpdate({ ...formDataUpdate, active: e.target.value })} defaultValue={categorie.active}>
                              <option value="true">Active</option>
                              <option value="false">Non active</option>
                            </select>

                            <div className='flex justify-end gap-3'>
                              <button className='btn btn-sm md:btn-md btn-secondary' onClick={() => onUpdate(categorie.id)}>Enregistrer</button>
                              <button className='btn btn-sm md:btn-md' >Fermer</button>
                            </div>

                          </form>
                        </div>
                      </div>
                    </dialog>

                    {/*Modal de confirmation avant suppression */}
                    <button
                      className='btn btn-sm md:btn-md btn-error'
                      title={`Supprimer la categorie ${categorie.libelle}`}
                      aria-label={`Supprimer la categorie ${categorie.libelle}`}
                      onClick={() => document.getElementById(`suppression_modal_${categorie.id}`).showModal()}
                    >
                      <Trash2Icon color='#fff' />
                    </button>
                    <dialog id={`suppression_modal_${categorie.id}`} className="modal modal-bottom sm:modal-middle">
                      <div className="modal-box">
                        <h3 className="font-bold text-lg">Etes-vous sûr de vouloir supprimer cette catégorie ?</h3>
                        <p className="py-4">Appuyer sur le bouton annuler pour annuler la suppression</p>
                        <div className="modal-action">

                          <form method="dialog" className='space-x-3'>
                            <button className='btn btn-sm md:btn-md btn-error' onClick={() => { onDelete(categorie.id)}}>Supprimer</button>
                            {/* if there is a button in form, it will close the modal */}
                            <button className="btn btn-sm md:btn-md">Annuler</button>
                          </form>
                        </div>
                      </div>
                    </dialog>
                  </div>
                </div>
              ))}

            </div>
            {/* 
          <button className="btn" onClick={() => document.getElementById('my_modal_5').showModal()}>open modal</button>
          <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
              <h3 className="font-bold text-lg">Hello!</h3>
              <p className="py-4">Press ESC key or click the button below to close</p>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal // <== commentaire
                  <button className="btn">Close</button>
                </form>
              </div>
            </div>
          </dialog> */}


          </div>
          {/**======================================================= */}

          {successCreationCateg && //Alert pour notifier à l'utilisateur que sa publication est en examen
            <div role="alert" className="alert bg-secondary alert-vertical sm:alert-horizontal fixed start-5 end-5 bottom-5 md:start-30">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 shrink-0 stroke-base-100" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className='text-base-100 font-semibold'>
                Nouvelle catégorie crée avec succès!
              </span>
              <div>
                <form method='alert'>
                  <button className="btn btn-sm">Fermer</button>
                </form>

              </div>
            </div>}

        </div>

      </div >

    </>
  )
}

export default PageCategorieAdmin