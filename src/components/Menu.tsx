import { Bell, CircleUserRound, Handshake, Home, Menu as MenuIcon, ScrollText, Settings, Wallet, X, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext';
import NotificationIcon from './NotificationIcon';
import { useLanguage } from '../context/LanguageContext';
import QuickPreferences from './QuickPreferences';

const Menu = () => {
  const { t, language } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const username = sessionStorage.getItem("username");

  const solde = sessionStorage.getItem("soldeYennenga");
  const isWalletUnlocked = sessionStorage.getItem("passwordVerifiedYennenga") === "true";
  const localeByLanguage: Record<string, string> = {
    fr: 'fr-FR',
    en: 'en-US',
    es: 'es-ES',
    de: 'de-DE',
    pt: 'pt-PT',
    it: 'it-IT',
  };

  const displayedBalance = isWalletUnlocked
    ? (solde ? `${new Intl.NumberFormat(localeByLanguage[language] || 'fr-FR').format(Number(solde))} Yennenga` : tx('wallet.unavailableBalance', 'Solde indisponible'))
    : tx('wallet.lockedBalance', 'Solde verrouille');

  //context permettant de déconnecter l'utilisateur en supprimant le token
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  // Menu principal deroulant (mobile + desktop)
  const [showMenu, setShowMenu] = useState(false)

  //afficher et masquer le menu compte droit
  const [showMenuCompte, setShowMenuCompte] = useState(false)

  const location = useLocation();

  const position = location.pathname;

  const handleLogout = () => {
    setShowMenu(false);
    setShowMenuCompte(false);
    logout();
    navigate('/');
  };

  const menuItems = [
    { to: '/accueil', label: t('menu.home'), icon: Home, isActive: position === '/accueil' },
    { to: '/transactions', label: t('menu.transactions'), icon: ScrollText, isActive: position === '/transactions' },
    {
      to: '/services',
      label: t('menu.services'),
      icon: Handshake,
      isActive: position === '/services' || position.startsWith('/service'),
    },
    { to: '/portefeuille', label: t('menu.wallet'), icon: Wallet, isActive: position === '/portefeuille' },
    { to: '/messagerie', label: t('messaging'), icon: MessageCircle, isActive: position === '/messagerie' },
    { to: '/parametre', label: t('menu.settings'), icon: Settings, isActive: position === '/parametre' },
  ];

  return (
    <>
      <div className='topbar-shell flex justify-between backdrop-blur-sm h-22 px-5 py-2 rounded-3xl shadow-xl fixed right-6 left-6 md:left-30 z-20'>
        <div className='flex items-center justify-between w-full pr-2 md:pr-7'>
          <button className='btn btn-ghost btn-circle' onClick={() => setShowMenu((prev) => !prev)}>
            {showMenu ? <X className='size-6' /> : <MenuIcon className='size-6' />}
          </button>
          <div className='md:flex md:items-center md:gap-2'>
            <img src="/essitechcourt.png" alt="logo-essitech" className='w-16' />
            <h1 className='hidden md:block text-2xl font-bold text-blue-600'>Essitech Entraide Mutuelle</h1>
          </div>
          <div className='flex items-center gap-3 md:gap-5'>
            <QuickPreferences />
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
          <h2 className='text-sm font-semibold text-secondary mb-3 uppercase tracking-wide'>{t('menu.quickNav')}</h2>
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
          p-4 rounded-3xl shadow-xl bg-base-100 fixed inset-e-5 border-2 border-secondary z-20 max-h-[calc(100vh-2.5rem)] overflow-y-auto'
        >
          <div className='flex justify-between items-center'>
            <button className='btn btn-xs md:btn-sm btn-outline btn-error' onClick={handleLogout}>{t('common.logout')}</button>
            <X className='size-7 md:size-10 cursor-pointer' onClick={() => setShowMenuCompte(false)} />
          </div>

          <div className='flex flex-col gap-2 pb-5 border-b-2 border-secondary pl-4 mt-3'>
            <h3 className='font-bold text-secondary'>{username}</h3>
            <div className='flex items-center gap-2'>
              <h2 className='text-sm md:text-lg font-bold text-base-content'>{displayedBalance}</h2>
            </div>
          </div>
          <Link to="/profil" className='flex items-center gap-2 md:text-xl font-semibold border-b-2 border-secondary py-5'>
            {position === "/profil" ?
              <h2 className='text-secondary'>{t('menu.myProfile')}</h2>
              : <h2>{t('menu.myProfile')}</h2>
            }
          </Link>

          <Link to="/portefeuille" className='flex items-center gap-2 md:text-xl font-semibold border-b-2 border-secondary py-5'>
            {position === "/portefeuille" ?
              <h2 className='text-secondary'>{t('menu.myWallet')}</h2>
              : <h2>{t('menu.myWallet')}</h2>
            }
          </Link>

          <Link to="/abonnement" className='flex items-center gap-2 md:text-xl font-semibold border-b-2 border-secondary py-5'>
            {position === "/abonnement" ?
              <h2 className='text-secondary'>{t('menu.mySubscription')}</h2>
              : <h2>{t('menu.mySubscription')}</h2>
            }
          </Link>
          <div className='flex justify-between items-center py-5'>
            <button className='btn btn-xs md:btn-md btn-ghost font-semibold' onClick={handleLogout}>{t('common.logout')}</button>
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