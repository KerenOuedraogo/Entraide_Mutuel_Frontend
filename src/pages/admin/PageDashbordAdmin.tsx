import { ChartNetworkIcon, CircleDollarSign, FileCog, Percent, Plus, ShieldUser, SquarePen, Trash2, UserCog, UserPlus, UsersRound, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import MenuAdmin from '../../components/MenuAdmin'
import { useListUsers } from '../../hooks/useUtilisateurs'
import { useListService, useListServiceEnAttente } from '../../hooks/useServices'

const PageDashbordAdmin = () => {
  const { listUsers } = useListUsers();
  const { listServ } = useListService();
  const { listServEnAttente } = useListServiceEnAttente();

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

  const operationGroups = [
    {
      title: 'Operations profils admin et utilisateur',
      subtitle: 'Creation de profil Admin ou Utilisateur et suppression logique',
      icon: UsersRound,
      actions: [
        {
          label: 'Ajouter un profil Admin/Utilisateur',
          to: '/creation-profil-utilisateur',
          icon: Plus,
        },
        {
          label: 'Modifier ou desactiver un utilisateur',
          to: '/gestion-des-utilisateurs',
          icon: SquarePen,
        },
        {
          label: 'Suppression utilisateur (desactivation compte)',
          to: '/gestion-des-utilisateurs',
          icon: Trash2,
        },
      ],
    },
    {
      title: 'Operations services par admin',
      subtitle: 'Ajout, modification et suppression des services de la plateforme',
      icon: Wrench,
      actions: [
        {
          label: 'Ajouter un service',
          to: '/admin/creation-service',
          icon: Plus,
        },
        {
          label: 'Modifier un service',
          to: '/gestion-des-services-liste',
          icon: SquarePen,
        },
        {
          label: 'Supprimer un service',
          to: '/gestion-des-services-liste',
          icon: Trash2,
        },
      ],
    },
    {
      title: 'Operations utilisateur (compte personnel)',
      subtitle: 'Actions qu un utilisateur peut realiser sur son compte et ses services',
      icon: UserCog,
      actions: [
        {
          label: 'Modifier son profil utilisateur',
          to: '/profil',
          icon: SquarePen,
        },
        {
          label: 'Ajouter un service en tant qu utilisateur',
          to: '/nouveau-service',
          icon: Plus,
        },
        {
          label: 'Gerer/supprimer ses services proposes',
          to: '/services-proposes',
          icon: Trash2,
        },
      ],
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
          <div className='mt-4 grid grid-cols-1 md:grid-cols-3 gap-2'>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Utilisateurs</p>
              <p className='text-xl font-bold'>{listUsers.length}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Services</p>
              <p className='text-xl font-bold'>{listServ.length}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>En attente</p>
              <p className='text-xl font-bold'>{listServEnAttente.length}</p>
            </div>
          </div>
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

        <div className='mt-8 space-y-5'>
          {operationGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.title} className='admin-card bg-base-100 rounded-2xl p-4 md:p-6'>
                <div className='flex items-start gap-3 mb-4'>
                  <div className='p-2 rounded-xl bg-secondary/10'>
                    <GroupIcon className='size-6 text-secondary' />
                  </div>
                  <div>
                    <h2 className='text-lg md:text-2xl font-bold'>{group.title}</h2>
                    <p className='text-sm text-slate-600'>{group.subtitle}</p>
                  </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
                  {group.actions.map((action) => {
                    const ActionIcon = action.icon;
                    return (
                      <Link key={action.label} to={action.to} className='rounded-xl border border-slate-200 p-3 hover:border-secondary transition-colors'>
                        <div className='flex items-center gap-2 text-secondary font-semibold'>
                          <ActionIcon className='size-4' />
                          Action
                        </div>
                        <p className='mt-2 text-sm md:text-base'>{action.label}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/**========================================================================== */}

    </div>
  )
}

export default PageDashbordAdmin