import { ArrowRight, ArrowRightCircle, Bell, Circle, CircleUserRound, Handshake, Home, ListFilter, ScrollText, Search, Settings, X } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useListService, useListServParCateg } from '../hooks/useServices'
import { listCategorie } from '../api/categories'
import { useListCategorie } from '../hooks/useCategories'
import { useAuthContext } from '../context/AuthContext'
import Menu from '../components/Menu'
import { truncate } from '../components/fonctionsUtilitaires'
import ServiceCardUser from '../components/ServiceCardUser'
import MenuAdmin from '../components/MenuAdmin'
import { formatDate } from '../components/fonctionsUtilitaires'

const PageService = () => {

  const { listCateg } = useListCategorie();

  const { listServ } = useListService();


  const [filterValue, setFilterValue] = useState("Tous");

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

  const role = sessionStorage.getItem("role")

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin/>}
        {role==="Utilisateur"&& <Menu/>}
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}
        <div className='mt-32 md:pl-25'>
          <Link to="/nouveau-service">
            <div className='border border-b-8 border-secondary rounded-3xl flex justify-between items-end h-24 md:h-28 px-4 pb-3 bg-base-100 mb-9'>
              <h1 className='text-lg md:text-2xl font-mono font-semibold pb-2'>Créer un service</h1>
              <ArrowRightCircle className='size-10 md:size-12' />
            </div>
          </Link>

          <div className='mt-7 md:px-32 flex justify-between items-center'>
            <h1 className='text-xl md:text-3xl font-bold'>Liste des services disponibles</h1>
            <select title='Filtrer les services par categorie' className=' text-sm md:text-base font-semibold bg-base-100 py-2 px-4 rounded-xl shadow-lg' onChange={(e) => setFilterValue(e.target.value)}>
              <option value="Tous" >Tous</option>
              {listCateg.map((categorie) => (categorie.active && <option key={categorie.id} value={categorie.libelle} >{categorie.libelle}</option>))}
            </select>
          </div>

          {/**========= Bar de recherche ========= */}
          <div className='flex flex-col items-center mt-5 mb-4 z-0'>
            <div className='flex justify-between items-center rounded-2xl input h-12 md:w-xl z-0'>
              <input type="text" placeholder='Rechercher un service' />
              <Search />
            </div>
          </div>

          <div className='md:flex md:flex-wrap md:justify-around'>
            {filterValue === 'Tous' ? uniqueListServ.map((service) => (
              service.status === 'validé' &&
              <ServiceCardUser key={service.id} service={service}/>
            )) : uniqueListServCateg.length === 0 ? <p className='pt-10 font-serif text-xl'>Aucun service de cette catégorie disponible.</p> :
              uniqueListServCateg.map((serviceParCateg) => (
                serviceParCateg.status === 'validé' &&
                <ServiceCardUser key={serviceParCateg.id} service={serviceParCateg}/>
              ))}

          </div>

          <div className='mt-10'>
            <div className='flex items-center justify-between'>
              <h2 className='text-xl md:text-2xl font-bold'>Services en attente de validation</h2>
              <Link to='/services-proposes' className='btn btn-sm btn-outline btn-secondary'>Voir tout</Link>
            </div>

            {pendingServices.length === 0 ? (
              <div className='bg-base-100 rounded-2xl p-5 mt-3 text-sm md:text-base font-semibold text-secondary'>
                Aucun service en attente pour le moment.
              </div>
            ) : (
              <div className='mt-3 flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2'>
                {pendingServices.map((service) => (
                  <Link
                    key={service.id}
                    to='/services-proposes'
                    className='snap-start shrink-0 min-w-60 md:min-w-75 rounded-2xl p-4 bg-base-100 border border-secondary/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1'
                  >
                    <div className='flex items-center justify-between'>
                      <h3 className='font-semibold text-secondary text-base md:text-lg'>{service.libelle}</h3>
                      <span className='badge badge-accent text-primary-800'>{service.status}</span>
                    </div>
                    <p className='text-xs md:text-sm text-gray-600 mt-2'>Publie le {formatDate(service.dateCreation)}</p>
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