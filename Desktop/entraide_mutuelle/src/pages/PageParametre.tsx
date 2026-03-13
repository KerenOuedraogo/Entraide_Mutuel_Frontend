import { BellRing, Eye, Key, Languages, LogOut, Search, ShieldCheck, UserCog } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import Menu from '../components/Menu'
import MenuAdmin from '../components/MenuAdmin'
import toast from 'react-hot-toast'
import { ThemeMode, useTheme } from '../context/ThemeContext';

type SettingItem = {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  to?: string;
  action?: () => void;
  danger?: boolean;
};

const SettingAction = ({ item }: { item: SettingItem }) => {
  const { t } = useLanguage();
  const baseClass = `group flex items-center justify-between rounded-2xl p-4 md:p-5 border transition-all duration-300 hover:-translate-y-0.5 ${
    item.danger
      ? 'border-error/30 bg-error/5 hover:bg-error/10'
      : 'border-base-300 bg-base-100 hover:border-secondary/50 hover:bg-base-200/70'
  }`;

  const content = (
    <>
      <div className='flex items-center gap-3'>
        <div className={`rounded-xl p-2 ${item.danger ? 'bg-error/15 text-error' : 'bg-secondary/10 text-secondary'}`}>
          <item.icon className='size-5' />
        </div>
        <div>
          <h3 className={`font-semibold ${item.danger ? 'text-error' : 'text-base-content'}`}>{item.title}</h3>
          <p className='text-xs md:text-sm text-base-content/70'>{item.subtitle}</p>
        </div>
      </div>
      <span className='text-base-content/60 group-hover:text-secondary transition-colors'>{t('settings.open')}</span>
    </>
  );

  if (item.to) {
    return (
      <Link to={item.to} className={baseClass}>
        {content}
      </Link>
    );
  }

  return (
    <button type='button' onClick={item.action} className={`${baseClass} w-full text-left`}>
      {content}
    </button>
  );
};

const PageParametre = () => {

  const { logout } = useAuthContext();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showDisplayModal, setShowDisplayModal] = useState(false);
  const { t, language, setLanguage, supportedLanguages } = useLanguage();
  const { mode, setMode } = useTheme();

  const role = sessionStorage.getItem("role");

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleChangeLanguage = (selectedLanguage: typeof language) => {
    setLanguage(selectedLanguage);
    toast.success(`${t('settings.languageApplied')}: ${supportedLanguages.find((lang) => lang.code === selectedLanguage)?.label || selectedLanguage}`);
    setShowLanguageModal(false);
  };

  const handleChangeDisplay = (selectedMode: ThemeMode) => {
    setMode(selectedMode);
    toast.success(`${t('settings.displayApplied')}: ${t(`settings.theme.${selectedMode}`)}`);
    setShowDisplayModal(false);
  };

  const accountItems: SettingItem[] = [
    {
      title: t('settings.personalInfo'),
      subtitle: t('settings.personalInfoDesc'),
      icon: UserCog,
      to: '/profil',
    },
    {
      title: t('settings.language'),
      subtitle: t('settings.languageDesc'),
      icon: Languages,
      action: () => setShowLanguageModal(true),
    },
  ];

  const preferenceItems: SettingItem[] = [
    {
      title: t('settings.display'),
      subtitle: t('settings.displayDesc'),
      icon: Eye,
      action: () => setShowDisplayModal(true),
    },
    {
      title: t('settings.notifications'),
      subtitle: t('settings.notificationsDesc'),
      icon: BellRing,
      to: '/notifications',
    },
  ];

  const securityItems: SettingItem[] = [
    {
      title: t('settings.changePassword'),
      subtitle: t('settings.changePasswordDesc'),
      icon: Key,
      to: '/modifier-mot-de-passe',
    },
    {
      title: t('settings.logout'),
      subtitle: t('settings.logoutDesc'),
      icon: LogOut,
      action: handleLogout,
      danger: true,
    },
  ];

  const filteredAccountItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return accountItems;

    return accountItems.filter((item) =>
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query)
    );
  }, [accountItems, searchTerm]);

  const filteredPreferenceItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return preferenceItems;

    return preferenceItems.filter((item) =>
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query)
    );
  }, [preferenceItems, searchTerm]);

  const filteredSecurityItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return securityItems;

    return securityItems.filter((item) =>
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query)
    );
  }, [securityItems, searchTerm]);

  const totalMatches =
    filteredAccountItems.length +
    filteredPreferenceItems.length +
    filteredSecurityItems.length;

  return (
    <div className='min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth'>
      {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin/>}
        {role==="Utilisateur"&& <Menu/>}
      {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

      {/**===================================== BODY ================================== */}
      <div className='mt-32 md:pl-40 md:pr-24'>
        <div className='rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-white shadow-xl border border-blue-300/20 mb-5'>
          <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
            <ShieldCheck className='size-4' />
            {t('settings.headerTag')}
          </div>
          <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>{t('settings.title')}</h1>
          <p className='mt-2 text-sm md:text-base opacity-95'>
            {t('settings.subtitle')}
          </p>
        </div>

        {/**========= Bar de recherche ========= */}
        <div className='bg-base-100 p-4 rounded-2xl shadow border border-base-300'>
          <label className='input input-bordered flex items-center gap-2 w-full'>
            <Search className='size-4 opacity-70' />
            <input
              type="text"
              placeholder={t('settings.searchPlaceholder')}
              className='grow'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
          <p className='text-xs md:text-sm text-base-content/70 mt-2'>
            {totalMatches} {t('settings.optionsFound')}
          </p>
        </div>

        <div className='mt-5 space-y-6'>
          {filteredAccountItems.length > 0 && (
          <div className='space-y-2'>
            <h2 className='text-xl md:text-2xl font-bold'>{t('settings.accountSection')}</h2>
            <div className='grid grid-cols-1 gap-3'>
              {filteredAccountItems.map((item) => (
                <SettingAction key={item.title} item={item} />
              ))}
            </div>
          </div>
          )}

          {filteredPreferenceItems.length > 0 && (
          <div className='space-y-2'>
            <h2 className='text-xl md:text-2xl font-bold'>{t('settings.preferenceSection')}</h2>
            <div className='grid grid-cols-1 gap-3'>
              {filteredPreferenceItems.map((item) => (
                <SettingAction key={item.title} item={item} />
              ))}
            </div>
          </div>
          )}

          {filteredSecurityItems.length > 0 && (
          <div className='space-y-2'>
            <h2 className='text-xl md:text-2xl font-bold'>{t('settings.securitySection')}</h2>
            <div className='grid grid-cols-1 gap-3'>
              {filteredSecurityItems.map((item) => (
                <SettingAction key={item.title} item={item} />
              ))}
            </div>
          </div>
          )}

          {totalMatches === 0 && (
            <div className='bg-base-100 rounded-2xl p-5 border border-base-300 text-base-content/80'>
              {t('settings.noResult')}
            </div>
          )}
        </div>
      </div>

      {showLanguageModal && (
        <dialog open className='modal modal-bottom sm:modal-middle'>
          <div className='modal-box'>
            <h3 className='font-bold text-lg'>{t('settings.languageModalTitle')}</h3>
            <p className='py-3 text-sm text-base-content/70'>{t('settings.languageModalDesc')}</p>

            <div className='grid grid-cols-1 gap-2'>
              {supportedLanguages.map((lang) => (
                <button
                  key={lang.code}
                  type='button'
                  onClick={() => handleChangeLanguage(lang.code)}
                  className={`btn justify-between ${language === lang.code ? 'btn-secondary' : 'btn-outline'}`}
                >
                  <span>{lang.label}</span>
                  <span className='text-xs uppercase'>{lang.code}</span>
                </button>
              ))}
            </div>

            <div className='modal-action'>
              <button type='button' className='btn' onClick={() => setShowLanguageModal(false)}>
                {t('settings.close')}
              </button>
            </div>
          </div>
        </dialog>
      )}

      {showDisplayModal && (
        <dialog open className='modal modal-bottom sm:modal-middle'>
          <div className='modal-box'>
            <h3 className='font-bold text-lg'>{t('settings.displayModalTitle')}</h3>
            <p className='py-3 text-sm text-base-content/70'>{t('settings.displayModalDesc')}</p>

            <div className='grid grid-cols-1 gap-2'>
              {(['light', 'dark', 'system'] as ThemeMode[]).map((themeMode) => (
                <button
                  key={themeMode}
                  type='button'
                  onClick={() => handleChangeDisplay(themeMode)}
                  className={`btn justify-between ${mode === themeMode ? 'btn-secondary' : 'btn-outline'}`}
                >
                  <span>{t(`settings.theme.${themeMode}`)}</span>
                  <span className='text-xs uppercase'>{themeMode}</span>
                </button>
              ))}
            </div>

            <div className='modal-action'>
              <button type='button' className='btn' onClick={() => setShowDisplayModal(false)}>
                {t('settings.close')}
              </button>
            </div>
          </div>
        </dialog>
      )}
      {/**========================================================================= */}
    </div>
  )


}

export default PageParametre