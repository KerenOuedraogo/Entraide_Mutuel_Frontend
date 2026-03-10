import { useEffect, useState } from 'react'
import { useDeleteService, useListService } from '../../hooks/useServices'
import MenuAdmin from '../../components/MenuAdmin'
import { Pencil, Trash2, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useGetPhotoServ } from '../../hooks/usePhotos'
import { truncate } from '../../components/fonctionsUtilitaires'
import toast from 'react-hot-toast'

interface Service {
  id: number;
  libelle: string;
  description: string;
  montant: number;
  vendeurUsername: string;
  photo: string;
  categorieLibelles: string[];
  status: string;
  contact: string;
}

const PageGestionServicesListe = () => {
  const { listServ } = useListService()
  const { deleteService, loadingDelete, successDelete, errorDelete } = useDeleteService()
  const [servicesState, setServicesState] = useState<Service[]>([])
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null)

  useEffect(() => {
    setServicesState((listServ as Service[]) || [])
  }, [listServ])

  const handleDelete = async () => {
    if (!selectedService) return

    setPendingDeleteId(selectedService.id)
    await deleteService(selectedService.id)
    setShowDeleteModal(false)
    setSelectedService(null)
  }

  useEffect(() => {
    if (successDelete && pendingDeleteId !== null) {
      setServicesState((prev) => prev.filter((service) => service.id !== pendingDeleteId))
      toast.success('Service supprimé avec succès')
      setPendingDeleteId(null)
    }

    if (errorDelete) {
      toast.error('Erreur lors de la suppression du service')
      setPendingDeleteId(null)
    }
  }, [successDelete, errorDelete, pendingDeleteId])

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin />

      <div className="mt-28">
        <div className="mb-8">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">Gestion des Services</h1>
          <p className="text-gray-600">Total: {servicesState.length} services</p>
        </div>

        {/* Table pour desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-secondary text-white">
              <tr>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Vendeur</th>
                <th className="p-3 text-left">Montant</th>
                <th className="p-3 text-left">Statut</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {servicesState.map((service: Service) => (
                <tr key={service.id} className="border-b hover:bg-gray-100">
                  <td className="p-3 font-semibold">{service.libelle}</td>
                  <td className="p-3">{service.vendeurUsername}</td>
                  <td className="p-3">{service.montant} F.CFA</td>
                  <td className="p-3">
                    <span className={`badge ${service.status === 'en attente' ? 'badge-warning' : service.status === 'validé' ? 'badge-success' : 'badge-error'}`}>
                      {service.status}
                    </span>
                  </td>
                  <td className="p-3 flex justify-center gap-2">
                    <Link to={`/services/${service.id}`} className="btn btn-sm btn-info">
                      <Eye size={16} />
                    </Link>
                    <Link to={`/admin/modifier-service/${service.id}`} className="btn btn-sm btn-warning">
                      <Pencil size={16} />
                    </Link>
                    <button 
                      onClick={() => {
                        setSelectedService(service)
                        setShowDeleteModal(true)
                      }}
                      className="btn btn-sm btn-error"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cards pour mobile */}
        <div className="md:hidden flex flex-col gap-4">
          {servicesState.map((service: Service) => (
            <ServiceMobileCard key={service.id} service={service} onDelete={() => {
              setSelectedService(service)
              setShowDeleteModal(true)
            }} />
          ))}
        </div>
      </div>

      {/* Modal de suppression */}
      {showDeleteModal && selectedService && (
        <dialog open className="modal modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Supprimer le service</h3>
            <p className="py-4">
              Êtes-vous sûr de vouloir supprimer le service <strong>{selectedService.libelle}</strong> ? 
              <br />
              <br />
              Cette action est irréversible.
            </p>
            <div className="modal-action">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="btn btn-sm md:btn-md"
              >
                Annuler
              </button>
              <button
                disabled={loadingDelete}
                onClick={handleDelete}
                className="btn btn-sm md:btn-md btn-error"
              >
                {loadingDelete ? 'Suppression...' : 'Supprimer'}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  )
}

// Composant card pour mobile
const ServiceMobileCard = ({ service, onDelete }: { service: Service; onDelete: () => void }) => {
  const { photoService } = useGetPhotoServ(service.photo)

  return (
    <div className="card bg-base-100 shadow-lg">
      <div className="card-body p-4">
        <h2 className="card-title text-base">{service.libelle}</h2>
        
        {photoService && (
          <img src={photoService} alt={service.libelle} className="w-full h-40 object-cover rounded" />
        )}
        
        <p className="text-sm text-gray-600">{truncate(service.description, 100)}</p>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="font-semibold">Vendeur:</span> {service.vendeurUsername}</div>
          <div><span className="font-semibold">Montant:</span> {service.montant} F.CFA</div>
          <div className="col-span-2">
            <span className="font-semibold">Statut:</span>
            <span className={`badge ml-2 ${service.status === 'en attente' ? 'badge-warning' : service.status === 'validé' ? 'badge-success' : 'badge-error'}`}>
              {service.status}
            </span>
          </div>
        </div>

        <div className="card-actions justify-end gap-2 mt-4">
          <Link to={`/services/${service.id}`} className="btn btn-sm btn-info">
            <Eye size={16} /> Voir
          </Link>
          <Link to={`/admin/modifier-service/${service.id}`} className="btn btn-sm btn-warning">
            <Pencil size={16} /> Modifier
          </Link>
          <button onClick={onDelete} className="btn btn-sm btn-error">
            <Trash2 size={16} /> Supprimer
          </button>
        </div>
      </div>
    </div>
  )
}

export default PageGestionServicesListe
