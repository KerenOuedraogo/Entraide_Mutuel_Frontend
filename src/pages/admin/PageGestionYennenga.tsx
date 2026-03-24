import { ArrowRightCircle, Coins, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import MenuAdmin from '../../components/MenuAdmin'
import CourbeYennenga from '../../components/CourbeYennenga'
import AdminBackButton from '../../components/AdminBackButton'

const PageGestionYennenga = () => {
  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">

        <MenuAdmin />

        {/* ================== BODY =============== */}
        <div className='mt-28'>
          <AdminBackButton to='/tableau-de-bord-admin' />

          <div className='admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-6'>
            <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
              <Coins className='size-4' />
              Monnaie interne
            </div>
            <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>Gestion Yennenga</h1>
            <p className='mt-2 text-sm md:text-base opacity-95'>
              Mettez a jour la valeur, suivez son evolution et pilotez les impacts sur les services.
            </p>
          </div>

          <Link to="/modifier-valeur-du-yennenga">
            <div className='admin-card rounded-3xl flex justify-between items-end h-24 md:h-30 px-4 pb-4 bg-linear-to-r from-blue-700 via-blue-500 to-cyan-500 text-base-100'>
              <div>
                <h1 className='md:text-2xl text-lg font-semibold md:pb-2'>Modifier la valeur</h1>
                <p className='text-xs md:text-sm opacity-90 flex items-center gap-2'><TrendingUp className='size-4' />Ajustement instantane du cours</p>
              </div>
              <ArrowRightCircle color='#fff' className='md:size-12 size-8' />
            </div>
          </Link>

          <div className='mt-5 admin-card rounded-2xl bg-base-100 p-3'>
            {/* Genérer la courbe du cours du Yennenga ici */}
            
            <CourbeYennenga/>
          </div>
        </div>
      </div>

    </>
  )
}

export default PageGestionYennenga