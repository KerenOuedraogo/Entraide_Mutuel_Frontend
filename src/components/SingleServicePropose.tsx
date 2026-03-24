import { formatServiceCategories, formatServiceDescription, truncate } from './fonctionsUtilitaires'
import { useGetPhotoServ } from '../hooks/usePhotos';
import { Edit, Trash, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDeleteService, useUpdateService } from '../hooks/useServices';
import { useListCategorie } from '../hooks/useCategories';
import toast from 'react-hot-toast';


interface Props {
  service: {
    id: number;
    libelle: string;
    description: string;
    photo: string;
    categorieLibelles: [];
    montant: number;
    status: string;
  };
}

const SingleServicePropose = ({ service }: Props) => {
  const { photoService } = useGetPhotoServ(service.photo)
  const categories = formatServiceCategories(service.categorieLibelles)
  const description = formatServiceDescription(service.description, service.libelle, service.categorieLibelles)

  const [selectedCategorie, setSelectedCategorie] = useState<string[]>([])

  const [formData, setFormData] = useState<{
    libelle: string | null,
    description: string | null,
    montant: number,
    categorieLibelles: string[],
    photo: FileList | null
  }>({
    "libelle": null,
    "description": null,
    "montant": 0,
    "categorieLibelles": [],
    "photo": null
  })

  const { listCateg } = useListCategorie();

  const { deleteService, successDelete, errorDelete } = useDeleteService();

  const { updateService, successUpdateServ, errorUpdateServ } = useUpdateService();

  const onDelete = (id) => {
    deleteService(id);
  }

  const onUpdate = (id) => {
    const form = new FormData()
    form.append("libelle", formData.libelle)
    form.append("description", formData.description)
    form.append("montant", formData.montant.toString())
    formData.categorieLibelles.forEach(cat => {
      form.append("categorieLibelles", cat)
    });
    if (formData.photo && formData.photo[0]) {
      form.append("photo", formData.photo[0])
    }
    updateService(form, id);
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

  useEffect(() => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      categorieLibelles: selectedCategorie
    }))
  }, [selectedCategorie])

  useEffect(() => {
    if (errorDelete) toast.error("La suppression de votre service n'a pas pu être effectué")
    if (errorUpdateServ) toast.error("La modification de votre service n'a pas pu être effectué")
    if (successDelete) {
      toast.success("La suppression de votre service a été effectué avec succès");
      window.location.reload()
    }
    if (successUpdateServ) {
      toast.success("La modification de votre service a été effectué avec succès");
      window.location.reload()
    }
  }, [errorDelete, errorUpdateServ, successDelete, successUpdateServ])

  return (
    <div>
      <div className='max-w-96 flex flex-col md:justify-between gap-3 p-5 border-b-4 border-secondary rounded-2xl bg-base-100 shadow-lg'>

        <h1 className='text-lg font-bold'>{service.libelle}</h1>

        <div>
          {photoService ? (
            <img src={photoService} alt={service.libelle} className='w-full h-32 object-cover rounded-field' />
          ) : (
            <div className='w-full h-32 bg-gray-200 flex items-center justify-center text-gray-500'>
              Chargement...
            </div>
          )}
        </div>

        <div className='flex gap-1'>
          {categories.map((cat) => (<span key={cat} className='badge badge-sm badge-secondary font-semibold'>{cat}</span>))}
        </div>

        <p className='wrap-anywhere'>{truncate(description, 150)}</p>

        <span className='font-semibold'>{service.montant} Yennenga</span>
        {service.status === 'validé' && <span className='badge badge-success text-base-100'>Service Validé</span>}
        {service.status === 'en attente' && <span className='badge'>Service en attente de validation</span>}
        {(service.status === 'refusé' || service.status === 'Refuser') && <span className='badge badge-error text-base-100'>Service Refusé</span>}

        <div className='flex flex-row justify-between items-center mt-3'>
          <button className='btn btn-sm md:btn-md btn-secondary flex w-auto' onClick={() => {
            setFormData({
              libelle: service.libelle,
              description: service.description,
              montant: service.montant,
              categorieLibelles: service.categorieLibelles,
              photo: null
            });
            setSelectedCategorie(service.categorieLibelles);
            (document.getElementById(`edit_modal_${service.id}`) as HTMLDialogElement).showModal()
          }}>
            <Edit />
            <span>Modifier</span>
          </button>

          <button className='btn btn-sm md:btn-md btn-error flex justify-between w-auto text-base-100' onClick={() => (document.getElementById(`suppression_modal_${service.id}`) as HTMLDialogElement).showModal()}>
            <Trash2 />
            <span>Supprimer</span>
          </button>
        </div>

        {/**====================================== */}
        <dialog id={`edit_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Modicatication du service selectionnée</h3>
            <p className="pt-3">Veuillez entrer les nouvelles informations:</p>
            <div className="modal-action w-full">
              <form method='dialog' className='w-full space-y-4 text-sm md:text-base'>
                <div className='flex flex-col justify-center'>
                  <span>Titre <span className="text-accent">*</span></span>
                  <input type="text" id="libelle" onChange={(e) => setFormData({ ...formData, libelle: e.target.value })} className="w-full md:h-14 input z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary " placeholder="Titre du service" defaultValue={service.libelle} />
                </div>
                <div className='flex flex-col'>
                  <span>Description <span className="text-accent">*</span></span>
                  <textarea id="description" onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full textarea z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary" placeholder="Description du service" defaultValue={service.description} />
                </div>
                <div>
                  <span>Photo <span className="text-accent">*</span></span>
                  <input type="file" accept='image/*' className="file-input file-input-secondary w-full md:h-14 border-2" onChange={(e) => setFormData({ ...formData, photo: e.target.files })} />
                </div>
                {formData.photo && formData.photo.length > 0 ? (
                  <img
                    src={URL.createObjectURL(formData.photo[0])}
                    alt="Aperçu"
                    className="w-24 md:w-32 h-24 md:h-32 object-cover rounded-xl border-2 border-secondary mt-3"
                  />
                ) : (
                  photoService && (
                    <img
                      src={photoService}
                      alt="Image actuelle"
                      className="w-24 md:w-32 h-24 md:h-32 object-cover rounded-xl border-2 border-secondary mt-3"
                    />
                  )
                )}
                <div className='flex flex-col'>
                  <span>Montant <span className="text-accent">*</span></span>
                  <input type="text" id="montant" onChange={(e) => setFormData({ ...formData, montant: Number(e.target.value) })} className="w-full md:h-14 input z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary" placeholder="Montant du service en Yennenga" defaultValue={service.montant} />
                </div>
                <div className='flex flex-col'>
                  <span>Categorie <span className="text-accent">*</span></span>
                  <div className='flex flex-wrap gap-2 my-2'>
                    {selectedCategorie.map((categorie) => (
                      <div key={categorie} className='badge badge-secondary badge-sm md:badge-md text-base-100'>
                        <span>{categorie}</span>
                        <button className='hover:text-error font-bold' title='Retirer' onClick={() => removeCategorie(categorie)}>&times;</button>
                      </div>
                    ))}
                  </div>
                  <select id='categorieLibelle' onChange={selectHandleChange} className='w-full md:h-14 select z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary'>
                    <option value="" disabled>-- Choisissez une catégorie ---</option>
                    {listCateg
                      .filter(categorie => !selectedCategorie.includes(categorie))
                      .map((categorie) => (
                        categorie.active && <option key={categorie.id} value={categorie.libelle}>{categorie.libelle}</option>
                      ))}
                  </select>
                </div>
                <div className='flex flex-col md:flex-row md:justify-end gap-4 mt-5'>
                  <button className='btn btn-sm md:btn-md btn-secondary' onClick={() => onUpdate(service.id)}> Modifier </button>
                  <button className='btn btn-sm md:btn-md'> Annuler </button>
                </div>
              </form>
            </div>
          </div>
        </dialog>

        {/*Modal de confirmation avant suppression */}
        <dialog id={`suppression_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Etes-vous sûr de vouloir supprimer ce service ?</h3>
            <p className="py-4">Appuyer sur le bouton supprimer pour confirmer la suppression.</p>
            <div className="modal-action">

              <form method="dialog" className='space-x-3'>
                <button className='btn btn-sm md:btn-md btn-error' onClick={() => onDelete(service.id)}>Supprimer</button>
                {/* if there is a button in form, it will close the modal */}
                <button className="btn btn-sm md:btn-md">Annuler</button>
              </form>
            </div>
          </div>
        </dialog>

      </div>
    </div >
  )
}

export default SingleServicePropose