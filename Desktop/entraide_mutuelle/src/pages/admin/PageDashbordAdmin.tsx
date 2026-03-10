import { ChartNetworkIcon, CircleDollarSign, FileCog, Percent, ShieldUser, UserCog, UserPlus, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import MenuAdmin from '../../components/MenuAdmin'

const PageDashbordAdmin = () => {

  const adminActions = [
    {
      to: '/statistiques-admin',
      title: 'Statistiques',
      subtitle: 'Visualiser les tendances et indicateurs',
      icon: ChartNetworkIcon,
      gradient: 'from-blue-700 via-blue-500 to-cyan-500',
    },
    {
      to: '/gestion-des-utilisateurs',
      title: 'Gestion utilisateurs',
      subtitle: 'Filtrer, activer et organiser les comptes',
      icon: UserCog,
      gradient: 'from-indigo-700 via-blue-600 to-sky-500',
    },
    {
      to: '/creation-profil-utilisateur',
      title: 'Creer profil',
      subtitle: 'Ajouter admin ou utilisateur rapidement',
      icon: UserPlus,
      gradient: 'from-cyan-700 via-teal-500 to-emerald-500',
    },
    {
      to: '/gestion-des-services',
      title: 'Gestion services',
      subtitle: 'Piloter les publications et validations',
      icon: Wrench,
      gradient: 'from-slate-700 via-slate-600 to-blue-500',
    },
    {
      to: '/gestion-du-yennenga',
      title: 'Gestion Yennenga',
      subtitle: 'Ajuster les valeurs et la monnaie',
      icon: CircleDollarSign,
      gradient: 'from-blue-700 via-cyan-600 to-teal-500',
    },
    {
      to: '/gestion-des-commissions',
      title: 'Commissions',
      subtitle: 'Modifier les taux et impacts prix',
      icon: Percent,
      gradient: 'from-violet-700 via-indigo-600 to-blue-500',
    },
    {
      to: '/historique-des-transactions',
      title: 'Transactions',
      subtitle: 'Suivre les flux financiers',
      icon: FileCog,
      gradient: 'from-emerald-700 via-teal-600 to-cyan-500',
    },
  ];

  //afficher et masquer le menu principale gauche sur affichage mobile
  // const [showMenu, setShowMenu] = useState(false)


  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      {/**================================== Menu ===================================== */}
      <MenuAdmin/>
      {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

      {/**================================== CORPS ================================= */}
      <div className='mt-25'>
        <div className='admin-hero rounded-3xl p-5 md:p-8 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-5'>
          <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
            <ShieldUser className='size-4' />
            Zone Administration
          </div>
          <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>Pilotage global de la plateforme</h1>
          <p className='mt-2 md:mt-3 text-sm md:text-base opacity-95'>
            Accedez rapidement a tous les modules critiques: utilisateurs, services, finances et supervision.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'>
          {adminActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.to} to={action.to}>
                <div className={`admin-card rounded-2xl h-44 md:h-48 p-5 text-base-100 bg-linear-to-br ${action.gradient}`}>
                  <Icon className='size-9 md:size-10 mb-4' />
                  <h2 className='text-xl md:text-2xl font-bold'>{action.title}</h2>
                  <p className='text-sm mt-2 opacity-90'>{action.subtitle}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/**========================================================================== */}

    </div>
  )
}

export default PageDashbordAdmin