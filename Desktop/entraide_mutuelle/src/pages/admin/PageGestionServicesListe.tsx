import { useEffect, useMemo, useState } from 'react'
import { useDeleteService, useListService } from '../../hooks/useServices'
import MenuAdmin from '../../components/MenuAdmin'
import { Eye, ListFilter, Pencil, Search, Sparkles, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useGetPhotoServ } from '../../hooks/usePhotos'
import { truncate } from '../../components/fonctionsUtilitaires'
import toast from 'react-hot-toast'
import AdminBackButton from '../../components/AdminBackButton'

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
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Tous')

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

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase()

    return servicesState.filter((service) => {
      const statusOk = statusFilter === 'Tous' || service.status === statusFilter
      const textOk =
        query.length === 0 ||
        String(service.libelle || '').toLowerCase().includes(query) ||
        String(service.vendeurUsername || '').toLowerCase().includes(query) ||
        String(service.description || '').toLowerCase().includes(query)

      return statusOk && textOk
    })
  }, [servicesState, search, statusFilter])

  const pendingCount = servicesState.filter((service) => service.status === 'en attente').length
  const validatedCount = servicesState.filter((service) => service.status === 'validé').length
  const rejectedCount = servicesState.length - pendingCount - validatedCount

  const getBadgeClass = (status: string) => {
    if (status === 'en attente') return 'badge-warning'
    if (status === 'validé') return 'badge-success'
    return 'badge-error'
  }

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin />

      <div className="mt-28">
        <AdminBackButton to="/gestion-des-services" />

        <div className='admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-5'>
          <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
            <Sparkles className='size-4' />
            Administration des services
          </div>
          <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>Gestion des services</h1>
          <p className='mt-2 text-sm md:text-base opacity-95'>
            Supervisez les publications, mettez a jour rapidement et gardez le controle des statuts.
          </p>
          <div className='mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2'>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Total</p>
              <p className='text-xl font-bold'>{servicesState.length}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Valides</p>
              <p className='text-xl font-bold'>{validatedCount}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>En attente</p>
              <p className='text-xl font-bold'>{pendingCount}</p>
            </div>
          </div>
        </div>

        <div className='mb-5 grid grid-cols-1 md:grid-cols-3 gap-3 bg-base-100 p-4 rounded-2xl shadow admin-card border border-slate-200/70'>
          <label className='input input-bordered flex items-center gap-2 w-full'>
            <Search className='size-4 opacity-70' />
            <input
              type='text'
              placeholder='Rechercher un service ou vendeur'
              className='grow'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>

          <select
            title='Filtrer les services par statut'
            className='select select-bordered w-full'
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value='Tous'>Tous les statuts</option>
            <option value='validé'>Valide</option>
            <option value='en attente'>En attente</option>
            <option value='Refuser'>Refuse</option>
          </select>

          <div className='rounded-xl border border-slate-200 px-3 py-2 flex items-center gap-2 text-sm text-secondary'>
            <ListFilter className='size-4' />
            {filteredServices.length} resultat(s)
          </div>
        </div>

        {/* Table pour desktop */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 bg-base-100 shadow-sm">
          <table className="w-full border-collapse">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Vendeur</th>
                <th className="p-3 text-left">Montant</th>
                <th className="p-3 text-left">Statut</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.map((service: Service) => (
                <tr key={service.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-semibold">{service.libelle}</td>
                  <td className="p-3">{service.vendeurUsername}</td>
                  <td className="p-3">{service.montant} F.CFA</td>
                  <td className="p-3">
                    <span className={`badge ${getBadgeClass(service.status)}`}>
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
          {filteredServices.length === 0 && (
            <div className='p-8 text-center text-slate-500'>Aucun service ne correspond aux filtres actuels.</div>
          )}
        </div>

        {/* Cards pour mobile */}
        <div className="md:hidden flex flex-col gap-4">
          {filteredServices.length === 0 ? (
            <div className='bg-base-100 rounded-2xl p-5 text-center text-sm text-slate-500 border border-slate-200'>
              Aucun service ne correspond aux filtres actuels.
            </div>
          ) : (
            filteredServices.map((service: Service) => (
              <ServiceMobileCard key={service.id} service={service} onDelete={() => {
                setSelectedService(service)
                setShowDeleteModal(true)
              }} />
            ))
          )}
        </div>

        {rejectedCount > 0 && (
          <p className='text-xs md:text-sm text-slate-500 mt-3'>
            {rejectedCount} service(s) dans la categorie refuse ou autre statut.
          </p>
        )}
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
  const badgeClass = service.status === 'en attente' ? 'badge-warning' : service.status === 'validé' ? 'badge-success' : 'badge-error'

  return (
    <div className="card bg-base-100 shadow-sm border border-slate-200 rounded-2xl">
      <div className="card-body p-4">
        <div className='flex items-center justify-between gap-2'>
          <h2 className="card-title text-base">{service.libelle}</h2>
          <span className={`badge ${badgeClass}`}>{service.status}</span>
        </div>
        
        {photoService && (
          <img src={photoService} alt={service.libelle} className="w-full h-40 object-cover rounded-xl" />
        )}
        
        <p className="text-sm text-gray-600">{truncate(service.description, 100)}</p>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="font-semibold">Vendeur:</span> {service.vendeurUsername}</div>
          <div><span className="font-semibold">Montant:</span> {service.montant} F.CFA</div>
          <div className="col-span-2 text-xs text-slate-500">
            Ref: service #{service.id}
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
