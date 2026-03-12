import React, { useEffect } from 'react'
import MenuAdmin from '../../components/MenuAdmin'
import { useListTopServ } from '../../hooks/useServices'
import toast from 'react-hot-toast';
import { truncate } from '../../components/fonctionsUtilitaires';
import AdminBackButton from '../../components/AdminBackButton';

const PageTopServicesAdmin = () => {
  const { topServices, errorTopServices } = useListTopServ();

  useEffect(() => {
    if (errorTopServices) toast.error("Une erreur est survenue lors de l'affichage des services à la une")
  }, [errorTopServices])

    const sortedTopService = [...topServices].sort((a, b) => b.totalAchats - a.totalAchats);
  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        <MenuAdmin />
        <div className='mt-32'>
          <AdminBackButton to='/gestion-des-services' />

          <h1 className='text-xl md:text-3xl font-bold mb-5'>Classement des services à la une</h1>
          <div className='flex flex-col'>
            {
              sortedTopService.length === 0 ? <div className='text-sm md:text-base'>Aucun service dans le classement pour le moment</div>
                : sortedTopService.map((topService) => (
                  <div className='flex gap-5 border-y-2 border-secondary/50 p-3 bg-base-100/45'>
                    <div className='flex flex-col justify-center gap-3'>
                      <span className='text-4xl font-semibold text-center'> {topService.totalAchats}</span>
                      <span className='text-lg md:text-xl font-bold '>demandes</span>
                    </div>
                    <div>
                      <h2 className='text-lg md:text-xl font-semibold '>{topService.service.libelle}</h2>
                      <span className='text-sm text-secondary font-semibold'>{topService.service.categorieLibelles}</span>
                      <p className='wrap-anywhere mt-2 mb-3'>{truncate(topService.service.description, 180)}</p>
                      <span className=' text-lg font-semibold'>{topService.service.montant} Yennenga</span>
                    </div>
                  </div>
                ))
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default PageTopServicesAdmin