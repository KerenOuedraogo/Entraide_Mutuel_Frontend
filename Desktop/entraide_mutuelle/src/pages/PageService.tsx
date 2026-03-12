import { ArrowRightCircle, Filter, Search, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useListService, useListServParCateg } from '../hooks/useServices'
import { useListCategorie } from '../hooks/useCategories'
import Menu from '../components/Menu'
import ServiceCardUser from '../components/ServiceCardUser'
import MenuAdmin from '../components/MenuAdmin'
import { formatDate } from '../components/fonctionsUtilitaires'
import AdminBackButton from '../components/AdminBackButton'
import { useLanguage } from '../context/LanguageContext'

const PageService = () => {

  const navigate = useNavigate();
  const { t } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const { listCateg } = useListCategorie();

  const { listServ } = useListService();

  const [filterValue, setFilterValue] = useState("Tous");
  const [search, setSearch] = useState('');

  const { listServCateg } = useListServParCateg(filterValue)

  const deduplicateByLibelle = (services: any[]) => {
    return services.filter((service, index, array) => {
      const current = String(service.libelle || '').trim().toLowerCase();
      return (
        current.length > 0 &&
        index === array.findIndex((item) => String(item.libelle || '').trim().toLowerCase() === current)
      );
    });
  };

  const uniqueListServ = deduplicateByLibelle(listServ as any[]);
  const uniqueListServCateg = deduplicateByLibelle(listServCateg as any[]);
  const pendingServices = uniqueListServ.filter((service) => service.status === 'en attente');
  const baseServices = filterValue === 'Tous' ? uniqueListServ : uniqueListServCateg;

  const availableServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return baseServices.filter((service: any) => {
      if (service.status !== 'validé') return false;

      if (!query) return true;

      return (
        String(service.libelle || '').toLowerCase().includes(query) ||
        String(service.description || '').toLowerCase().includes(query) ||
        String(service.vendeurUsername || '').toLowerCase().includes(query) ||
        String((service.categorieLibelles || []).join(' ')).toLowerCase().includes(query)
      );
    });
  }, [baseServices, search]);

  const filteredPendingServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return pendingServices;

    return pendingServices.filter((service: any) => (
      String(service.libelle || '').toLowerCase().includes(query) ||
      String(service.description || '').toLowerCase().includes(query)
    ));
  }, [pendingServices, search]);

  const availableCount = availableServices.length;
  const pendingCount = pendingServices.length;
  const categoryCount = listCateg.filter((c) => c.active).length;

  const role = sessionStorage.getItem("role")

  const fallbackRoute = role === 'Admin' || role === 'Super admin' ? '/gestion-des-services' : '/accueil';

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.history.length > 1) {
      e.preventDefault();
      navigate(-1);
      return;
    }
  }

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin/>}
        {role==="Utilisateur"&& <Menu/>}
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}
        <div className='mt-32 md:pl-25 md:pr-6'>
          <AdminBackButton to={fallbackRoute} onClick={handleBack} />

          <div className='rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 shadow-xl border border-blue-300/20'>
            <div className='flex flex-col md:flex-row md:items-start md:justify-between gap-4'>
              <div>
                <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
                  <Sparkles className='size-4' />
                  {tx('services.catalogTag', 'Catalogue des services')}
                </div>
                <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>{tx('services.title', 'Trouvez ou proposez un service')}</h1>
                <p className='mt-2 text-sm md:text-base opacity-95'>
                  {tx('services.subtitle', 'Recherchez rapidement les prestations disponibles et suivez les demandes en attente.')}
                </p>
              </div>

              <Link to="/nouveau-service" className='btn btn-sm md:btn-md btn-secondary'>
                {tx('services.create', 'Creer un service')} <ArrowRightCircle className='size-5' />
              </Link>
            </div>

            <div className='mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2'>
              <div className='rounded-xl bg-base-100/15 px-3 py-2'>
                <p className='text-xs uppercase opacity-85'>{tx('services.available', 'Disponibles')}</p>
                <p className='text-xl font-bold'>{availableCount}</p>
              </div>
              <div className='rounded-xl bg-base-100/15 px-3 py-2'>
                <p className='text-xs uppercase opacity-85'>{tx('services.pending', 'En attente')}</p>
                <p className='text-xl font-bold'>{pendingCount}</p>
              </div>
              <div className='rounded-xl bg-base-100/15 px-3 py-2'>
                <p className='text-xs uppercase opacity-85'>{tx('services.activeCategories', 'Categories actives')}</p>
                <p className='text-xl font-bold'>{categoryCount}</p>
              </div>
            </div>
          </div>

          <div className='mt-5 grid grid-cols-1 md:grid-cols-3 gap-3 bg-base-100 p-4 rounded-2xl shadow admin-card border border-slate-200/70'>
            <label className='input input-bordered flex items-center gap-2 w-full md:col-span-2'>
              <Search className='size-4 opacity-70' />
              <input
                type="text"
                placeholder={tx('services.searchPlaceholder', 'Rechercher (service, vendeur, categorie)')}
                className='grow'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <select
              title='Filtrer les services par categorie'
              className='select select-bordered w-full'
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
            >
              <option value="Tous">{tx('services.allCategories', 'Toutes les categories')}</option>
              {listCateg.map((categorie) => (categorie.active && <option key={categorie.id} value={categorie.libelle}>{categorie.libelle}</option>))}
            </select>

            <div className='md:col-span-3 flex items-center gap-2 text-xs md:text-sm text-secondary'>
              <Filter className='size-4' />
              {availableServices.length} {tx('services.resultsAvailable', 'service(s) disponible(s) affiche(s)')}
            </div>
          </div>

          <div className='mt-6'>
            <h2 className='text-xl md:text-3xl font-bold mb-2'>{tx('services.availableTitle', 'Services disponibles')}</h2>
            {availableServices.length === 0 ? (
              <div className='bg-base-100 rounded-2xl p-5 text-sm md:text-base text-slate-600 border border-slate-200'>
                {tx('services.noAvailable', 'Aucun service disponible pour ce filtre.')}
              </div>
            ) : (
              <div className='grid grid-cols-1 xl:grid-cols-2 gap-4'>
                {availableServices.map((service: any) => (
                  <ServiceCardUser key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>

          <div className='mt-10'>
            <div className='flex items-center justify-between'>
              <h2 className='text-xl md:text-2xl font-bold'>{tx('services.pendingTitle', 'Services en attente de validation')}</h2>
              <Link to='/services-proposes' className='btn btn-sm btn-outline btn-secondary'>{tx('services.seeAll', 'Voir tout')}</Link>
            </div>

            {pendingServices.length === 0 ? (
              <div className='bg-base-100 rounded-2xl p-5 mt-3 text-sm md:text-base font-semibold text-secondary'>
                {tx('services.noPending', 'Aucun service en attente pour le moment.')}
              </div>
            ) : filteredPendingServices.length === 0 ? (
              <div className='bg-base-100 rounded-2xl p-5 mt-3 text-sm md:text-base text-slate-600 border border-slate-200'>
                {tx('services.noPendingFiltered', 'Aucun service en attente ne correspond a votre recherche.')}
              </div>
            ) : (
              <div className='mt-3 flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2'>
                {filteredPendingServices.map((service: any) => (
                  <Link
                    key={service.id}
                    to='/services-proposes'
                    className='snap-start shrink-0 min-w-64 md:min-w-80 rounded-2xl p-4 bg-base-100 border border-secondary/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1'
                  >
                    <div className='flex items-center justify-between'>
                      <h3 className='font-semibold text-secondary text-base md:text-lg'>{service.libelle}</h3>
                      <span className='badge badge-accent text-primary-800'>{service.status}</span>
                    </div>
                    <p className='text-xs text-slate-500 mt-1'>{tx('services.by', 'Par')} {service.vendeurUsername || service.username || tx('services.user', 'Utilisateur')}</p>
                    <p className='text-xs md:text-sm text-gray-600 mt-2'>{tx('services.publishedOn', 'Publie le')} {formatDate(service.dateCreation)}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

        </div>
        {/**====================================================================== */}

      </div>
    </>

  )
}

export default PageService