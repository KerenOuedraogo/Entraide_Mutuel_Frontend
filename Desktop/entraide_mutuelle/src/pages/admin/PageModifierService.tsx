import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import MenuAdmin from '../../components/MenuAdmin'
import { useFindServById, useUpdateService, useDeleteService } from '../../hooks/useServices'
import { useListCategorie } from '../../hooks/useCategories'
import { ImagePlus, Loader, Phone, Shapes, Sparkles } from 'lucide-react'
import { useGetPhotoServ } from '../../hooks/usePhotos'
import AdminBackButton from '../../components/AdminBackButton'

interface Service {
  id: number;
  libelle: string;
  description: string;
  montant: number;
  contact: string;
  photo: string;
  categorieLibelles: string[];
  vendeurUsername: string;
  status: string;
}

const PageModifierService = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const serviceId = parseInt(id || '0')

  const { servById, loadingServById } = useFindServById(serviceId)
  const { updateService, successUpdateServ, errorUpdateServ } = useUpdateService()
  const { deleteService, successDelete, errorDelete } = useDeleteService()
  const { listCateg } = useListCategorie()
  
  const serviceData = servById as Service | null
  const photoService = useGetPhotoServ(serviceData?.photo || '').photoService

  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string>('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const schema = yup.object({
    libelle: yup.string().required("Le libellé est obligatoire"),
    description: yup.string().required("La description est obligatoire"),
    montant: yup.number().required("Le montant est obligatoire").positive("Le montant doit être positif"),
    contact: yup
      .string()
      .transform((value) => value.replace(/\s+/g, ''))
      .matches(/^\+226\d{8}$/, "Le numéro doit commencer par +226 suivi de 8 chiffres")
      .required("Le contact est obligatoire"),
  })

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm({
    resolver: yupResolver(schema),
  })

  useEffect(() => {
    if (serviceData && serviceData.id) {
      reset({
        libelle: serviceData.libelle,
        description: serviceData.description,
        montant: serviceData.montant,
        contact: serviceData.contact,
      })
      setSelectedCategories(serviceData.categorieLibelles || [])
      setPhotoPreview(photoService || '')
    }
  }, [serviceData, photoService, reset])

  // Watch pour les changements
  const formValues = watch()

  const onPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPhotoFile(file)
      const reader = new FileReader()
      reader.onload = (event) => {
        setPhotoPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  const onSubmit = () => {
    const formData = new FormData()
    formData.append('libelle', formValues.libelle)
    formData.append('description', formValues.description)
    formData.append('montant', formValues.montant.toString())
    formData.append('contact', formValues.contact.toString())
    
    selectedCategories.forEach(cat => {
      formData.append('categorieLibelles', cat)
    })

    if (photoFile) {
      formData.append('photo', photoFile)
    }

    updateService(formData, serviceId)
  }

  const handleDelete = () => {
    deleteService(serviceId)
    setShowDeleteModal(false)
  }

  useEffect(() => {
    if (successUpdateServ) {
      toast.success("Service modifié avec succès!")
      setTimeout(() => {
        navigate('/gestion-des-services-liste')
      }, 2000)
    }
    if (errorUpdateServ) {
      toast.error(errorUpdateServ)
    }
  }, [successUpdateServ, errorUpdateServ, navigate])

  useEffect(() => {
    if (successDelete) {
      toast.success("Service supprimé avec succès!")
      setTimeout(() => {
        navigate('/gestion-des-services-liste')
      }, 2000)
    }
    if (errorDelete) {
      toast.error(errorDelete)
    }
  }, [successDelete, errorDelete, navigate])

  if (loadingServById) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="animate-spin" size={40} />
      </div>
    )
  }

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4">
      <MenuAdmin />

      <div className="mt-28 max-w-5xl mx-auto w-full space-y-5">
        {/* En-tête */}
        <div>
          <AdminBackButton to='/gestion-des-services-liste' />

          <div className='rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100'>
            <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
              <Sparkles className='size-4' />
              Edition service
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold mt-2">Modifier le service</h1>
            <p className="mt-2 text-sm md:text-base opacity-95">{serviceData?.libelle || 'Service'}</p>
            <div className='mt-3 inline-flex items-center gap-2 rounded-full bg-base-100/15 px-3 py-1 text-xs md:text-sm'>
              Statut actuel: <span className='font-semibold'>{serviceData?.status || '-'}</span>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="card bg-base-100 shadow-lg border border-slate-200/70 admin-card rounded-3xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              <div className='rounded-2xl border border-slate-200 p-4 md:p-5'>
                <h2 className='text-lg md:text-xl font-bold mb-3'>Informations principales</h2>
                <div className='space-y-4'>
                  {/* Libellé */}
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">
                        Libellé <span className="text-error">*</span>
                      </span>
                    </label>
                    <input
                      type="text"
                      {...register('libelle')}
                      className="input input-bordered w-full"
                      placeholder="Nom du service"
                    />
                    {errors.libelle && (
                      <p className="text-error text-sm mt-1">{errors.libelle.message}</p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">
                        Description <span className="text-error">*</span>
                      </span>
                    </label>
                    <textarea
                      {...register('description')}
                      className="textarea textarea-bordered w-full"
                      rows={4}
                      placeholder="Description détaillée du service"
                    />
                    {errors.description && (
                      <p className="text-error text-sm mt-1">{errors.description.message}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className='rounded-2xl border border-slate-200 p-4 md:p-5'>
                <h2 className='text-lg md:text-xl font-bold mb-3'>Tarification et contact</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">
                      <span className="label-text font-semibold">
                        Montant (F.CFA) <span className="text-error">*</span>
                      </span>
                    </label>
                    <input
                      type="number"
                      {...register('montant', { valueAsNumber: true })}
                      className="input input-bordered w-full"
                      placeholder="Ex: 5000"
                    />
                    {errors.montant && (
                      <p className="text-error text-sm mt-1">{errors.montant.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="label">
                      <span className="label-text font-semibold flex items-center gap-2">
                        <Phone className='size-4 text-secondary' /> Contact <span className="text-error">*</span>
                      </span>
                    </label>
                    <input
                      type="text"
                      {...register('contact')}
                      className="input input-bordered w-full"
                      placeholder="+226 XX XX XX XX"
                    />
                    {errors.contact && (
                      <p className="text-error text-sm mt-1">{errors.contact.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Catégories */}
              <div className='rounded-2xl border border-slate-200 p-4 md:p-5'>
                <label className="label">
                  <span className="label-text font-semibold flex items-center gap-2">
                    <Shapes className='size-4 text-secondary' /> Catégories
                  </span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {listCateg.map((cat: any) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.libelle)}
                      className={`badge badge-lg p-3 cursor-pointer font-semibold ${
                        selectedCategories.includes(cat.libelle)
                          ? 'badge-secondary'
                          : 'badge-outline'
                      }`}
                    >
                      {cat.libelle}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo */}
              <div className='rounded-2xl border border-slate-200 p-4 md:p-5'>
                <label className="label">
                  <span className="label-text font-semibold flex items-center gap-2">
                    <ImagePlus className='size-4 text-secondary' /> Photo du service
                  </span>
                </label>
                
                {/* Aperçu */}
                {(photoPreview || photoService) && (
                  <div className="mb-4 rounded-xl border border-slate-200 p-2 w-fit bg-slate-50">
                    <img
                      src={photoPreview || photoService || ''}
                      alt="Aperçu"
                      className="w-full max-w-sm h-40 object-cover rounded-lg"
                    />
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={onPhotoChange}
                  className="file-input file-input-bordered w-full"
                />
                <p className="text-gray-500 text-sm mt-2">
                  Laissez vide pour garder l'image actuelle
                </p>
              </div>

              {/* Boutons */}
              <div className="flex flex-col-reverse md:flex-row gap-3 md:justify-end pt-6 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  className="btn btn-error btn-outline md:min-w-52"
                >
                  Supprimer ce service
                </button>
                <button
                  type="submit"
                  className="btn btn-secondary md:min-w-60"
                >
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal de suppression */}
      {showDeleteModal && (
        <dialog open className="modal modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Supprimer le service</h3>
            <p className="py-4">
              Êtes-vous sûr de vouloir supprimer définitivement ce service?
              <br />
              <strong>Action irréversible</strong>
            </p>
            <div className="modal-action">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="btn btn-sm md:btn-md"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="btn btn-sm md:btn-md btn-error"
              >
                Supprimer
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  )
}

export default PageModifierService
