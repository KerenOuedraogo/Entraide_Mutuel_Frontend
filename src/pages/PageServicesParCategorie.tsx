import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useListServParCateg } from '../hooks/useServices';
import { Bell, Circle, CircleUserRound, Handshake, Home, ScrollText, Search, Settings, X } from 'lucide-react';
import { useAuthContext } from '../context/AuthContext';
import Menu from '../components/Menu';
import ServiceCardUser from '../components/ServiceCardUser';

const PageServicesParCategorie = () => {

  const { categorie } = useParams();

  const { listServCateg } = useListServParCateg(categorie);

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <Menu />

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        <div className='mt-32 md:pl-25'>
          {/**========= Bar de recherche ========= */}
          <div className='flex flex-col items-center'>
            <div className='flex justify-between items-center rounded-2xl input h-12 md:w-xl z-0'>
              <input type="text" placeholder='Rechercher un service' />
              <Search />
            </div>
          </div>

          <div className='mt-7 md:px-32 flex justify-between items-center'>
            <h1 className='text-3xl md:text-4xl font-bold'>Services de catégorie {categorie}</h1>
          </div>

          <div className='md:flex md:flex-wrap md:justify-around'>
            {listServCateg.length === 0 ? <p className='pt-10 font-serif text-xl'>Aucun service de cette catégorie disponible.</p> :
              listServCateg.map((serviceParCateg) => (
                serviceParCateg.status === 'validé' &&
                <ServiceCardUser key={serviceParCateg.id} service={serviceParCateg} />
              ))}

          </div>

        </div>

      </div>
    </>

  )
}

export default PageServicesParCategorie