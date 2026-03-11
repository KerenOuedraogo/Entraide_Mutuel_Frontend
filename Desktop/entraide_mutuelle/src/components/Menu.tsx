import { Bell, CircleUserRound, Handshake, Home, Menu as MenuIcon, ScrollText, Settings, Wallet, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext';
import NotificationIcon from './NotificationIcon';

const Menu = () => {

  const username = sessionStorage.getItem("username");

  const solde = sessionStorage.getItem("soldeYennenga");
  const isWalletUnlocked = sessionStorage.getItem("passwordVerifiedYennenga") === "true";

  const displayedBalance = isWalletUnlocked
    ? (solde ? `${new Intl.NumberFormat('fr-FR').format(Number(solde))} Yennenga` : "Solde indisponible")
    : "Solde verrouillé";

  //context permettant de déconnecter l'utilisateur en supprimant le token
  const { logout } = useAuthContext();

  // Menu principal deroulant (mobile + desktop)
  const [showMenu, setShowMenu] = useState(false)

  //afficher et masquer le menu compte droit
  const [showMenuCompte, setShowMenuCompte] = useState(false)

  const location = useLocation();

  const position = location.pathname;

  const menuItems = [
    { to: '/accueil', label: 'Accueil', icon: Home, isActive: position === '/accueil' },
    { to: '/transactions', label: 'Transactions', icon: ScrollText, isActive: position === '/transactions' },
    {
      to: '/services',
      label: 'Services',
      icon: Handshake,
      isActive: position === '/services' || position.startsWith('/service'),
    },
    { to: '/portefeuille', label: 'Portefeuille', icon: Wallet, isActive: position === '/portefeuille' },
    { to: '/parametre', label: 'Paramètre', icon: Settings, isActive: position === '/parametre' },
  ];

  return (
    <>
      <div className='flex justify-between bg-base-100 h-22 px-5 py-2 rounded-3xl shadow-xl fixed right-6 left-6 md:left-30 z-20'>
        <div className='flex items-center justify-between w-full pr-7'>
          <button className='btn btn-ghost btn-circle' onClick={() => setShowMenu((prev) => !prev)}>
            {showMenu ? <X className='size-6' /> : <MenuIcon className='size-6' />}
          </button>
          <div className='md:flex md:items-center md:gap-2'>
            <img src="/essitechcourt.png" alt="logo-essitech" className='w-16' />
            <h1 className='hidden md:block text-2xl font-bold text-secondary'>Essitech Entraide Mutuelle</h1>
          </div>
          <div className='flex items-center gap-3 md:gap-5'>
            {position === "/notifications" ?
              <Link to="/notifications"><Bell className='size-6' color='#3F83F8' fill='#3F83F8' /></Link>
              : <NotificationIcon />
            }

            {position == "/profil" ?
              <CircleUserRound color='#3F83F8' className='size-8' onClick={() => setShowMenuCompte(true)} />
              : <CircleUserRound className='size-8' onClick={() => setShowMenuCompte(true)} />
            }

          </div>
        </div>
      </div>

      {showMenu &&
        <div className='fixed z-20 top-24 left-6 right-6 md:left-30 md:right-auto md:w-90 rounded-3xl border-2 border-secondary bg-base-100 shadow-2xl p-4'>
          <h2 className='text-sm font-semibold text-secondary mb-3 uppercase tracking-wide'>Navigation rapide</h2>
          <div className='grid grid-cols-2 gap-3'>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setShowMenu(false)}
                  className={`rounded-2xl p-3 border transition-all duration-200 hover:-translate-y-0.5 ${item.isActive ? 'bg-secondary/10 border-secondary text-secondary' : 'bg-base-100 border-base-300 hover:border-secondary/50'}`}
                >
                  <div className='flex items-center gap-2 font-semibold'>
                    <Icon className='size-5' />
                    <span className='text-sm md:text-base'>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      }

      {showMenuCompte &&
        <div
          className='flex flex-col justify-between min-w-56 md:w-xs
          p-4 rounded-3xl shadow-xl bg-base-100 fixed inset-e-5 border-2 border-secondary z-20'
        >
          <div className='flex justify-end'>
            <X className='size-7 md:size-10' onClick={() => setShowMenuCompte(false)} />
          </div>

          <div className='flex flex-col gap-2 pb-5 border-b-2 border-secondary pl-4'>
            <h3 className='font-bold text-secondary'>{username}</h3>
            <div className='flex items-center gap-2'>
              <h2 className='text-sm md:text-lg font-bold text-slate-700'>{displayedBalance}</h2>
            </div>
          </div>
          <Link to="/profil" className='flex items-center gap-2 md:text-xl font-semibold border-b-2 border-secondary py-5'>
            {position === "/profil" ?
              <h2 className='text-secondary'>Mon Profil</h2>
              : <h2>Mon Profil</h2>
            }
          </Link>

          <Link to="/portefeuille" className='flex items-center gap-2 md:text-xl font-semibold border-b-2 border-secondary py-5'>
            {position === "/portefeuille" ?
              <h2 className='text-secondary'>Mon Portefeuille</h2>
              : <h2>Mon Portefeuille</h2>
            }
          </Link>

          <Link to="/abonnement" className='flex items-center gap-2 md:text-xl font-semibold border-b-2 border-secondary py-5'>
            {position === "/abonnement" ?
              <h2 className='text-secondary'>Mon Abonnement</h2>
              : <h2>Mon Abonnement</h2>
            }
          </Link>
          <div className='flex justify-between py-5'>
            <button className='btn btn-xs md:btn-md btn-ghost font-semibold' onClick={() => logout()}>Déconnexion</button>
            <Link to="/parametre">
              <Settings className='md:size-10' color='#3F83F8' />
            </Link>
          </div>
        </div>
      }
    </>
  )
}

export default Menu