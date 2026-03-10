import {  BellRing, Eye, Key, Languages, LogOut, Search, UserCog } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext'
import Menu from '../components/Menu'
import MenuAdmin from '../components/MenuAdmin'


const PageParametre = () => {

  const { logout } = useAuthContext();

  const role = sessionStorage.getItem("role");

  return (
    <div className='h-screen overflow-scroll p-5 flex flex-col  gap-4 relative top-0 bottom-0'>
      {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin/>}
        {role==="Utilisateur"&& <Menu/>}
      {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

      {/**===================================== BODY ================================== */}
      <div className='mt-32 md:pl-46 md:pr-28'>
        {/**========= Bar de recherche ========= */}
        <div className='flex flex-col items-center'>
          <div className='flex justify-between items-center rounded-2xl input h-12 md:w-xl z-0'>
            <input type="text" placeholder='Rechercher dans paramètre' />
            <Search />
          </div>
        </div>

        <div className='mt-5 space-y-5'>
          <div className='space-y-1'>
            <h1 className='text-xl md:text-2xl font-bold'>Paramètre du compte</h1>

            <div className='border-b-8 border-secondary px-5 py-7 space-y-7 bg-base-100 rounded-2xl shadow-lg'>
              <Link className='flex items-center gap-4'>
                <UserCog />
                <span className='text-secondary md:text-lg font-semibold'>Informations personnelles</span>
              </Link>
              <Link className='flex items-center gap-4'>
                <Languages />
                <span className='text-secondary md:text-lg font-semibold'>Langue</span>
              </Link>
            </div>
          </div>

          <div className='space-y-1'>
            <h1 className='text-xl md:text-2xl font-bold'>Préferences</h1>

            <div className='border-b-8 border-secondary px-5 py-7 space-y-7 bg-base-100 rounded-2xl shadow-lg'>
              <Link className='flex items-center gap-4'>
                <Eye />
                <span className='text-secondary md:text-lg font-semibold'>Affichage</span>
              </Link>
              <Link className='flex items-center gap-4'>
                <BellRing />
                <span className='text-secondary md:text-lg font-semibold'>Notifications</span>
              </Link>
            </div>

          </div>

          <div className='space-y-1'>
            <h1 className='text-xl md:text-2xl font-bold'>Sécurité</h1>

            <div className='border-b-8 border-secondary px-5 py-7 space-y-7 bg-base-100 rounded-2xl shadow-lg'>
              <Link to="/modifier-mot-de-passe" className='flex items-center gap-4'>
                <Key />
                <span className='text-secondary md:text-lg font-semibold'>Modifier le mot de passe</span>
              </Link>
              <div className='flex items-center gap-4 cursor-pointer' onClick={() => logout()}>
                <LogOut />
                <span className='text-secondary md:text-lg font-semibold'>Se déconnecter</span>
              </div>
            </div>

          </div>
        </div>
      </div>
      {/**========================================================================= */}
    </div>
  )


}

export default PageParametre