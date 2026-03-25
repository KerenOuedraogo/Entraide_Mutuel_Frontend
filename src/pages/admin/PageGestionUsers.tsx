import { useEffect, useMemo, useState } from 'react';
import MenuAdmin from '../../components/MenuAdmin'
import { useActivateUser, useDesactivateUser, useListUsers } from '../../hooks/useUtilisateurs'
import { CalendarDays, Filter, Mail, Search, ShieldUser, UserPlus2, UsersRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import AdminBackButton from '../../components/AdminBackButton';
import { getRealisticProfilePhoto } from '../../utils/profilePhoto';

const PageGestionUsers = () => {

  const {listUsers} = useListUsers();
  const [usersState, setUsersState] = useState<any[]>([]);
  const [selectedRole, setSelectedRole] = useState('Tous');
  const [selectedStatus, setSelectedStatus] = useState('Tous');
  const [search, setSearch] = useState('');
  const [actionUserId, setActionUserId] = useState<number | null>(null);
  
  const {desactivateUser, successDesactivate, errorDesactivate} = useDesactivateUser();
  const {activateUser, successActivate, errorActivate} = useActivateUser();

  useEffect(() => {
    setUsersState(listUsers);
  }, [listUsers]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return usersState.filter((utilisateur) => {
      const currentRole = utilisateur.role || utilisateur.roleName || 'Utilisateur';
      const roleOk = selectedRole === 'Tous' || currentRole === selectedRole;
      const statusOk =
        selectedStatus === 'Tous' ||
        (selectedStatus === 'Actif' && utilisateur.actif) ||
        (selectedStatus === 'Non Actif' && !utilisateur.actif);

      const textOk =
        query.length === 0 ||
        String(utilisateur.username || '').toLowerCase().includes(query) ||
        String(utilisateur.nom || '').toLowerCase().includes(query) ||
        String(utilisateur.prenom || '').toLowerCase().includes(query) ||
        String(utilisateur.email || '').toLowerCase().includes(query) ||
        String(currentRole || '').toLowerCase().includes(query);

      return roleOk && statusOk && textOk;
    });
  }, [usersState, selectedRole, selectedStatus, search]);

  const totalUsers = filteredUsers.length;
  const activeUsers = filteredUsers.filter((u) => u.actif).length;
  const inactiveUsers = totalUsers - activeUsers;

  useEffect(()=>{
    if (errorDesactivate) toast.error("Une erreur est survenue lors de la désactivation du compte", { id: 'deactivate-error' })
    if (errorActivate) toast.error("Une erreur est survenue lors de l'activation du compte", { id: 'activate-error' })
    if (successActivate && actionUserId !== null) {
      toast.success("Le compte a été activé avec succès", { id: 'activate-success' })
      setUsersState((prev) =>
        prev.map((u) => (u.id === actionUserId ? { ...u, actif: true } : u))
      );
      setActionUserId(null);
    }
    if (successDesactivate && actionUserId !== null) {
      toast.success("Le compte a été désactivé avec succès", { id: 'deactivate-success' })
      setUsersState((prev) =>
        prev.map((u) => (u.id === actionUserId ? { ...u, actif: false } : u))
      );
      setActionUserId(null);
    }
  },[errorActivate, errorDesactivate, successActivate, successDesactivate, actionUserId])

  return (
    <>
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin/>

      {/* ======== BODY ======== */}
      <div className='mt-32 space-y-5'>
        <AdminBackButton to='/tableau-de-bord-admin' />

        <div className='admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-5'>
          <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
            <UsersRound className='size-4' />
            Gestion des comptes
          </div>
          <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>Liste des utilisateurs</h1>
          <p className='mt-2 text-sm md:text-base opacity-95'>
            Recherchez, filtrez et pilotez les acces rapidement depuis une seule page.
          </p>
          <div className='mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2'>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Total affiché</p>
              <p className='text-xl font-bold'>{totalUsers}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Comptes actifs</p>
              <p className='text-xl font-bold'>{activeUsers}</p>
            </div>
            <div className='rounded-xl bg-base-100/15 px-3 py-2'>
              <p className='text-xs uppercase opacity-85'>Comptes inactifs</p>
              <p className='text-xl font-bold'>{inactiveUsers}</p>
            </div>
          </div>
        </div>

        <div className='flex items-center justify-end'>
          <Link to='/creation-profil-utilisateur' className='btn btn-sm md:btn-md btn-secondary'>
            <UserPlus2 className='size-4' />
            Nouveau profil
          </Link>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-3 bg-base-100 p-4 rounded-2xl shadow admin-card border border-slate-200/70'>
          <label className='input input-bordered flex items-center gap-2 w-full'>
            <Search className='size-4 opacity-70' />
            <input
              type='text'
              placeholder="Rechercher (nom, username, email)"
              className='grow'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <select title='Filtrer par role' className='select select-bordered w-full' value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
            <option value='Tous'>Tous les roles</option>
            <option value='Utilisateur'>Utilisateur</option>
            <option value='Admin'>Admin</option>
            <option value='Super admin'>Super admin</option>
          </select>
          <select title='Filtrer par statut' className='select select-bordered w-full' value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
            <option value='Tous'>Tous les statuts</option>
            <option value='Actif'>Actif</option>
            <option value='Non Actif'>Non Actif</option>
          </select>
          <div className='md:col-span-3 flex items-center gap-2 text-xs md:text-sm text-secondary'>
            <Filter className='size-4' />
            {filteredUsers.length} resultat(s) affiche(s)
          </div>
        </div>

        <div className='grid grid-cols-1 xl:grid-cols-2 gap-5'>
          {filteredUsers.length === 0 ? (
            <div className='xl:col-span-2 bg-base-100 rounded-2xl p-8 shadow admin-card border border-slate-200/70 text-center'>
              <h3 className='text-xl font-bold'>Aucun utilisateur trouvé</h3>
              <p className='text-slate-500 mt-2'>Modifiez les filtres ou la recherche pour afficher des profils.</p>
            </div>
          ) : filteredUsers.map((utilisateur) => {
            const userRole = utilisateur.role || utilisateur.roleName || 'Utilisateur';
            const photoSeed =
              `${utilisateur.prenom || ''} ${utilisateur.nom || ''}`.trim() ||
              utilisateur.username ||
              String(utilisateur.id || 'user');
            const avatar = getRealisticProfilePhoto(photoSeed);

            return (
              <div key={utilisateur.id} className='admin-card bg-base-100 rounded-3xl p-5 border border-slate-200/70 shadow-sm hover:shadow-xl transition-shadow duration-300'>
                <div className='flex items-start gap-4'>
                  <div className='size-24 md:size-28 rounded-full overflow-hidden ring-4 ring-slate-100 shrink-0'>
                    <img src={avatar} alt='avatar utilisateur' className='w-full h-full object-cover' />
                  </div>

                  <div className='flex-1 min-w-0'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <h3 className='text-lg md:text-xl font-bold'>
                        {utilisateur.prenom || '-'} {utilisateur.nom || ''}
                      </h3>
                      <span className='badge badge-outline'>ID {utilisateur.id}</span>
                    </div>

                    <div className='mt-2 flex flex-wrap items-center gap-2'>
                      <span className={`badge ${utilisateur.actif ? 'badge-success' : 'badge-error'} gap-1`}>
                        <span className={`inline-block size-2 rounded-full ${utilisateur.actif ? 'bg-success' : 'bg-error'}`} />
                        {utilisateur.actif ? 'Actif' : 'Non actif'}
                      </span>
                      <span className='badge badge-secondary badge-outline gap-1'>
                        <ShieldUser className='size-3.5' /> {userRole}
                      </span>
                    </div>
                  </div>
                </div>

                <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm'>
                  <div className='rounded-xl bg-slate-50 p-3'>
                    <p className='text-xs uppercase tracking-wide text-slate-500'>Nom d utilisateur</p>
                    <p className='font-semibold text-secondary break-all'>{utilisateur.username || '-'}</p>
                  </div>
                  <div className='rounded-xl bg-slate-50 p-3'>
                    <p className='text-xs uppercase tracking-wide text-slate-500 flex items-center gap-1'>
                      <CalendarDays className='size-3.5' /> Date de naissance
                    </p>
                    <p className='font-semibold'>{utilisateur.dateNaissance || '-'}</p>
                  </div>
                  <div className='rounded-xl bg-slate-50 p-3 md:col-span-2'>
                    <p className='text-xs uppercase tracking-wide text-slate-500 flex items-center gap-1'>
                      <Mail className='size-3.5' /> Email
                    </p>
                    <p className='font-semibold text-secondary break-all'>{utilisateur.email || '-'}</p>
                  </div>
                </div>

                <div className='mt-4 flex flex-wrap justify-end gap-2'>
                  <Link to={`/admin/modifier-utilisateur/${utilisateur.id}`} className='btn btn-sm md:btn-md btn-secondary'>
                    Modifier
                  </Link>
                  {utilisateur.actif ? (
                    <button className='btn btn-sm md:btn-md btn-accent' onClick={() => { setActionUserId(utilisateur.id); desactivateUser(utilisateur.id)}}>
                      Désactiver compte
                    </button>
                  ) : (
                    <button className='btn btn-sm md:btn-md btn-accent' onClick={() => { setActionUserId(utilisateur.id); activateUser(utilisateur.id)}}>
                      Activer compte
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
    </>
  )
}

export default PageGestionUsers