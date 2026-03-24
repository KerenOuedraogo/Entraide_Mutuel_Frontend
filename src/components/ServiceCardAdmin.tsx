import { CircleCheckBig, X } from 'lucide-react';
import { formatServiceCategories, formatServiceDescription, truncate } from './fonctionsUtilitaires';
import { useGetPhotoServ } from '../hooks/usePhotos';
import { Link, useNavigate } from 'react-router-dom';
import { useDenyServ, useValidateServ } from '../hooks/useServices';
import toast from 'react-hot-toast';
import React, { useState } from 'react';
import { number } from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

interface Props {
  service: {
    id: number;
    libelle: string;
    description: string;
    vendeurUsername: string;
    photo: string;
    categorieLibelles: string[];
    status: string;
  };
}

const ServiceCardAdmin = ({ service }: Props) => {
  const formulaireSignalSchema = yup.object({
    motif: yup.string().required("Vous devez entrer un motif pour rejeter ce service")
  })
  const {
    register: registerRefu,
    handleSubmit: handleSubmitRefu,
    formState: { errors: errorRefu },
  } = useForm({
    resolver: yupResolver(formulaireSignalSchema)
  })

  const { photoService } = useGetPhotoServ(service.photo);
  const categories = formatServiceCategories(service.categorieLibelles);
  const description = formatServiceDescription(service.description, service.libelle, service.categorieLibelles);

  const navigate = useNavigate();

  const { denyService, successDeny, errorDeny } = useDenyServ();
  const { validateService, successValidate, errorValidate } = useValidateServ();

  React.useEffect(() => {
    if (errorDeny) toast.error("Une erreur est survenue lors du rejet du service")
    if (errorValidate) toast.error("Une erreur est survenue lors de la validation du service")
    if (successDeny) {
      (document.getElementById(`rejection_modal_${service.id}`) as HTMLDialogElement).close()
      toast.success("Le refus du service a été effectué avec succès", { duration: 7000 })
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    }
    if (successValidate) {
      (document.getElementById(`validation_modal_${service.id}`) as HTMLDialogElement).close()
      toast.success("Le service a été validé avec succès", { duration: 7000 })
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    }
  }, [errorDeny, errorValidate, successDeny, successValidate, service.id])


  const onSubmitRefu = (data) => {
    denyService(service.id, { ...data });
    (document.getElementById(`rejection_modal_${service.id}`) as HTMLDialogElement).close()
  }

  return (
    <div className='flex justify-between gap-5 p-5 border-b-4 border-secondary rounded-field bg-base-100 shadow-lg w-96'>
      <div>
        <h1 className='text-lg md:text-xl font-bold'>{service.libelle}</h1>

        <div className='my-2'>
          {photoService ? (
            <img src={photoService} alt={service.libelle} className='w-full h-32 object-cover rounded-field' />
          ) : (
            <div className='w-full h-32 bg-gray-200 flex items-center justify-center text-gray-500'>
              Chargement...
            </div>
          )}
        </div>

        <div className='flex flex-wrap gap-2 text-sm text-secondary font-bold'>
          {categories.map((cat) => <span key={cat} className='badge badge-sm'>{cat}</span>)}
        </div>
        <div>
          <p className='wrap-anywhere pt-2'>{truncate(description, 150)} <Link to={`/services/${service.id}`} className='btn-link text-secondary'>Détails</Link></p>

        </div>

        <div className='flex flex-row justify-between items-center mt-3'>
          <button className='btn btn-sm md:btn-md btn-secondary flex items-center lg:w-auto' onClick={() => document.getElementById(`validation_modal_${service.id}`).showModal()}>
            <span>Valider</span>
            <CircleCheckBig className='size-4 md:size-7' />
          </button>

          <button className='btn btn-sm md:btn-md btn-error flex items-center lg:w-auto' onClick={() => document.getElementById(`rejection_modal_${service.id}`).showModal()}>
            <span>Rejeter</span>
            <X className='size-4 md:size-7' />
          </button>
        </div>
      </div>

      {/* Modals */}
      <dialog id={`validation_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Etes-vous sûr de vouloir valider ce service ?</h3>
          <p className="py-4">Si vous le faites, ce service sera maintenant <br /> disponible pour tous les utilisateurs de l'application. <br /> L'utilisateur ayant publié le service <br /> recevra une notification de le validation de son service.</p>
          <div className="modal-action">
            <form method="dialog" className='space-x-3'>
              <button className='btn btn-sm md:btn-md btn-secondary' onClick={() => { validateService(service.id) }}>Valider</button>
              <button className="btn btn-sm md:btn-md">Annuler</button>
            </form>
          </div>
        </div>
      </dialog>

      <dialog id={`rejection_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Etes-vous sûr de vouloir rejeter ce service ?</h3>
          <p className="mt-4">Si vous le faites, la publication de ce service sera annulé. <br /> Veuillez indiquer le motif du refus ci-dessous.</p>
          <div className="modal-action flex flex-col">
            <form method="dialog" className='space-x-5' onSubmit={handleSubmitRefu(onSubmitRefu)}>
              <div className='w-full mb-4'>
                <span className='text-sm'>Motif <span className='text-error'>*</span></span>
                <input type="text" {...registerRefu("motif")} id="motifRefu" className='input input-secondary w-full md:h-12' placeholder='Donner le motif du rejet' />
                {errorRefu.motif && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errorRefu.motif.message}</div>}
              </div>
              <button type='submit' className='btn btn-sm md:btn-md btn-error'>Rejeter</button>

              <button className="btn btn-sm md:btn-md" onClick={() => (document.getElementById(`rejection_modal_${service.id}`) as HTMLDialogElement).close()}>Annuler</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ServiceCardAdmin;
