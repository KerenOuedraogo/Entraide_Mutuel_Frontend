import { Bell, ChartNoAxesCombined, LayoutDashboard, Menu, Settings, UserCog, UserPlus, WalletCards, Wrench, X } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuthContext } from "../context/AuthContext";

const MenuAdmin = () => {
  //afficher et masquer le menu compte droit
  const [showMenuCompte, setShowMenuCompte] = useState(false);

  //context permettant de déconnecter l'utilisateur en supprimant le token
  const { logout } = useAuthContext();

  const role = sessionStorage.getItem("role");
  const username = sessionStorage.getItem("username");

  return (
    <>
      <div className='flex justify-between bg-base-100 h-22 px-5 py-2 rounded-3xl shadow-xl fixed right-6 left-6 z-10'>
        <div className='flex items-center justify-between md:justify-start w-2/3 pr-7 md:pr-0 gap-2'>
          <img src="/essitechcourt.png" alt="logo-essitech" className='w-14 md:w-20' />
          <h1 className='hidden md:block text-2xl font-bold text-secondary'>Essitech Entraide Mutuelle</h1>
        </div>
        <div className='flex items-center gap-3 md:gap-5 '>
          <Link to="/creation-profil-utilisateur" className="btn btn-xs md:btn-sm btn-secondary">
            Creer profil
          </Link>
          <span className="flex items-center space-x-3 p-2 cursor-pointer" onClick={() => setShowMenuCompte(true)}><span className="font-semibold text-xl hidden md:block">Menu</span><Menu className="size-7"/></span>
        </div>
      </div>

      {showMenuCompte &&
        <div
          className='z-10 flex flex-col justify-between md:w-xs 
          p-4 rounded-3xl shadow-xl bg-base-100 fixed inset-e-5 border-2 border-secondary'
        >
          <div className='flex justify-end'>
            <X className='size-8 md:size-10' onClick={() => setShowMenuCompte(false)} />
          </div>

          <div className='flex justify-between items-center pb-5 mt-4'>
            <h3 className='font-bold text-secondary md:text-xl'>{username}</h3>
            <span className="p-2 text-xs md:text-sm text-base-100 font-bold bg-accent rounded-lg">{role}</span>
          </div>
          <Link to="/tableau-de-bord-admin" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary pb-5 hover:text-secondary transition-colors'>
            <LayoutDashboard className='size-5' />
            <h2>Tableau de bord</h2>
          </Link>

          <Link to="/statistiques-admin" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <ChartNoAxesCombined className='size-5' />
            <h2>Statistiques</h2>
          </Link>

          <Link to="/gestion-des-utilisateurs" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <UserCog className='size-5' />
            <h2>Gestion des utilisateurs</h2>
          </Link>

          <Link to="/creation-profil-utilisateur" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <UserPlus className='size-5' />
            <h2>Création de profil</h2>
          </Link>

          <Link to="/gestion-des-services" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <Wrench className='size-5' />
            <h2>Gestion des services</h2>
          </Link>

          <Link to="/admin/creation-service" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <Wrench className='size-5' />
            <h2>Ajouter service admin</h2>
          </Link>

          <Link to="/gestion-du-yennenga" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <WalletCards className='size-5' />
            <h2>Gestion du Yennenga</h2>
          </Link>

          <Link to="/historique-des-transactions" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <ChartNoAxesCombined className='size-5' />
            <h2>Historique des transactions</h2>
          </Link>

          <Link to="/profil" className='flex items-center md:text-lg font-semibold border-b-2 border-secondary py-5'>
            <h2>Profil</h2>
          </Link>

          <Link to="/notifications" className='flex items-center gap-2 md:text-lg font-semibold border-b-2 border-secondary py-5 hover:text-secondary transition-colors'>
            <Bell className='size-5' />
            <h2>Notifications</h2>
          </Link>
          
          <div className='flex justify-between py-5'>
            <button className='btn btn-sm md:btn-md btn-ghost font-semibold' onClick={() => logout()}>Déconnexion</button>
            <Link to="/parametre">
              <Settings className='size-8 md:size-10' color='#3F83F8' />
            </Link>
          </div>
        </div>
      }
    </>
  )
}

export default MenuAdmin