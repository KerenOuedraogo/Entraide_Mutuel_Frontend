import { useMemo, useState } from 'react'
import { ArrowRightCircle, BriefcaseBusiness, FolderKanban, Layers, Search, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useListServiceEnAttente } from '../../hooks/useServices'
import MenuAdmin from '../../components/MenuAdmin'
import ServiceCardAdmin from '../../components/ServiceCardAdmin'
import AdminBackButton from '../../components/AdminBackButton'

const PageGestionServiceAdmin = () => {
  

  const { listServEnAttente } = useListServiceEnAttente();
  const pendingServices = listServEnAttente as any[];
  const [pendingSearch, setPendingSearch] = useState('');

  const onlyPendingServices = useMemo(
    () => pendingServices.filter((service) => service.status === 'en attente'),
    [pendingServices]
  );

  const filteredPendingServices = useMemo(() => {
    const query = pendingSearch.trim().toLowerCase();
    if (!query) return onlyPendingServices;

    return onlyPendingServices.filter((service) =>
      String(service.libelle || '').toLowerCase().includes(query) ||
      String(service.description || '').toLowerCase().includes(query) ||
      String(service.vendeurUsername || service.username || '').toLowerCase().includes(query)
    );
  }, [onlyPendingServices, pendingSearch]);

  const cards = [
    {
      to: '/admin/creation-service',
      title: 'Ajouter un service (admin)',
      icon: BriefcaseBusiness,
      style: 'from-emerald-700 via-teal-500 to-cyan-500',
    },
    {
      to: '/gestion-des-services-liste',
      title: 'Gerer tous les services',
      icon: BriefcaseBusiness,
      style: 'from-blue-700 via-blue-500 to-cyan-500',
    },
    {
      to: '/top-services',
      title: 'Consulter les services a la une',
      icon: Sparkles,
      style: 'from-indigo-700 via-blue-500 to-sky-500',
    },
    {
      to: '/services',
      title: 'Consulter la liste des services',
      icon: Layers,
      style: 'from-slate-700 via-slate-500 to-blue-500',
    },
    {
      to: '/nouvelle-categorie',
      title: 'Gerer les categories',
      icon: FolderKanban,
      style: 'from-cyan-700 via-teal-500 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      {/**================================== Menu ===================================== */}
      <MenuAdmin />
      {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}


      {/**=================================== BODY =================================== */}
      <div className='mt-28'>
        <AdminBackButton to='/tableau-de-bord-admin' />

        <div className='mb-7 rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-800 via-blue-700 to-cyan-600 text-base-100 shadow-xl border border-blue-300/20'>
          <p className='uppercase tracking-wide text-xs md:text-sm opacity-90'>Pilotage des services</p>
          <h1 className='text-2xl md:text-4xl font-extrabold mt-1'>Espace de gestion admin</h1>
          <p className='mt-2 text-sm md:text-base opacity-95'>
            Validez, organisez et mettez en avant les services avec des actions rapides.
          </p>
          <div className='mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2'>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Actions rapides</p>
              <p className='text-xl font-bold'>{cards.length}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>En attente</p>
              <p className='text-xl font-bold'>{onlyPendingServices.length}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Affiches</p>
              <p className='text-xl font-bold'>{filteredPendingServices.length}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className='text-xl md:text-3xl pb-3 font-bold'>Que voulez vous faire ?</h2>
          <div className='flex flex-col gap-4 md:grid md:grid-cols-2 lg:grid-cols-4'>
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.to} to={card.to}>
                  <div className={`rounded-3xl h-32 md:h-40 p-4 md:p-5 bg-linear-to-br ${card.style} text-base-100 shadow-lg border border-base-100/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}>
                    <div className='flex justify-between items-start h-full'>
                      <div>
                        <Icon className='size-8 md:size-9 mb-3 opacity-95' />
                        <h3 className='text-base md:text-lg font-semibold leading-snug'>{card.title}</h3>
                      </div>
                      <ArrowRightCircle className='size-6 md:size-7 opacity-90' />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className='mt-7'>
          <h1 className='text-xl md:text-3xl pb-3 font-bold flex items-center gap-2'>
            <Sparkles className='size-6 text-secondary' />
            Services recents en attente de validation
          </h1>

          <div className='mb-4 mt-1'>
            <label className='input input-bordered flex items-center gap-2 w-full md:w-96 bg-base-100'>
              <Search className='size-4 opacity-70' />
              <input
                type='text'
                className='grow'
                placeholder='Rechercher un service en attente'
                value={pendingSearch}
                onChange={(e) => setPendingSearch(e.target.value)}
              />
            </label>
          </div>

          {onlyPendingServices.length === 0 ? (
            <div className='bg-base-100 border border-slate-200 rounded-2xl p-5 md:text-lg font-semibold mt-3'>
              Aucun service en attente.
            </div>
          ) : filteredPendingServices.length === 0 ? (
            <div className='bg-base-100 border border-slate-200 rounded-2xl p-5 mt-3 text-slate-600'>
              Aucun resultat pour cette recherche.
            </div>
          ) : (
            <div className='flex flex-wrap gap-5'>
              {filteredPendingServices.map((service) => (
                <ServiceCardAdmin key={service.id} service={service} />
              ))}
            </div>
          )}

        </div>
      </div>
      {/**============================================================================ */}
    </div>
  )
}

export default PageGestionServiceAdmin