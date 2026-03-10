import { useEffect, useMemo, useState } from 'react';
import MenuAdmin from '../../components/MenuAdmin'
import { useActivateUser, useDesactivateUser, useListUsers } from '../../hooks/useUtilisateurs'
import { Circle, Filter, Search, ShieldUser, UserPlus2, UsersRound } from 'lucide-react';
import toast from 'react-hot-toast';
import avatarFemme from "../../assets/avatar-simple-femme.png";
import avatarHomme from "../../assets/avatar-simple-homme.png"
import { Link } from 'react-router-dom';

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
      const roleOk = selectedRole === 'Tous' || (utilisateur.role || 'Utilisateur') === selectedRole;
      const statusOk =
        selectedStatus === 'Tous' ||
        (selectedStatus === 'Actif' && utilisateur.actif) ||
        (selectedStatus === 'Non Actif' && !utilisateur.actif);

      const textOk =
        query.length === 0 ||
        String(utilisateur.username || '').toLowerCase().includes(query) ||
        String(utilisateur.nom || '').toLowerCase().includes(query) ||
        String(utilisateur.prenom || '').toLowerCase().includes(query) ||
        String(utilisateur.email || '').toLowerCase().includes(query);

      return roleOk && statusOk && textOk;
    });
  }, [usersState, selectedRole, selectedStatus, search]);

  useEffect(()=>{
    if (errorDesactivate) toast.error("Une erreur est survenue lors de la désactivation du compte")
    if (errorActivate) toast.error("Une erreur est survenue lors de l'activation du compte")
    if (successActivate && actionUserId !== null) {
      toast.success("Le compte a été activé avec succès")
      setUsersState((prev) =>
        prev.map((u) => (u.id === actionUserId ? { ...u, actif: true } : u))
      );
      setActionUserId(null);
    }
    if (successDesactivate && actionUserId !== null) {
      toast.success("Le compte a été désactivé avec succès")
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
      <div className='mt-32'>
        <div className='admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-5'>
          <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
            <UsersRound className='size-4' />
            Gestion des comptes
          </div>
          <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>Liste des utilisateurs</h1>
          <p className='mt-2 text-sm md:text-base opacity-95'>
            Recherchez, filtrez et pilotez les acces rapidement depuis une seule page.
          </p>
        </div>

        <div className='flex items-center justify-between mb-5'>
          <Link to='/creation-profil-utilisateur' className='btn btn-sm md:btn-md btn-secondary'>
            <UserPlus2 className='size-4' />
            Nouveau profil
          </Link>
        </div>
        <p className='text-sm md:text-base text-secondary mb-4 font-medium'>
          Ajout: bouton "Nouveau profil". Suppression logique: bouton "Désactiver compte".
        </p>
        <div className='mb-5 grid grid-cols-1 md:grid-cols-3 gap-3 bg-base-100 p-4 rounded-2xl shadow admin-card'>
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
        <div className='flex flex-col md:flex-row flex-wrap gap-6 md:justify-center'>
          {filteredUsers.map((utilisateur)=>(
            <div key={utilisateur.id} className='admin-card bg-base-100 flex justify-between items-center gap-5 p-4 rounded-2xl md:w-lg'>
              <div className='max-w-22 md:max-w-32 rounded-full flex justify-center items-center bg-transparent shadow-lg outline-2 outline-base-200 outline-offset-2'>
                {utilisateur.sexe === "M"|| utilisateur.sexe === "Masculin" || utilisateur.sexe === "masculin" ? <img src={avatarHomme} alt="profil-homme" className='w-full h-full rounded-full object-cover'/> : null}
                {utilisateur.sexe === "F"|| utilisateur.sexe === "Feminin" || utilisateur.sexe === "feminin" ? <img src={avatarFemme} alt="profil-femme" className='w-full h-full rounded-full object-cover'/> : null}
              </div>

              <div className='w-2/3'>
                <div className='text-sm font-semibold'>
                  <span>Utilisateur </span> <span>{utilisateur.id}</span>
                </div>
                <div className='flex justify-between items-center'>
                  {utilisateur.actif ? 
                  <div className='flex justify-between w-full'> 
                    <span className='font-serif text-sm md:text-lg'>Etat du compte: </span> <span className='font-semibold text-success text-xs md:text-base flex items-center gap-2'>Actif <Circle fill='#26a269' size={12}/></span> 
                  </div>
                  :<div className='flex justify-between w-full'>
                    <span className='font-serif text-sm md:text-lg'>Etat du compte: </span> <span className='font-semibold text-error text-xs md:text-base flex items-center gap-2'>Non Actif<Circle fill='#ed333b' size={12}/></span> 
                  </div>
                  }
                </div>
                
                <div className='flex items-center justify-between'>
                  <span className='font-serif text-sm md:text-lg'>Nom d'utilisateur: </span> <span className='font-semibold text-secondary text-xs md:text-base'>{utilisateur.username}</span>
                </div>
                
                <div className='flex items-center justify-between'>
                  <span className='font-serif text-sm md:text-lg'>Nom: </span> <span className='font-semibold text-secondary text-xs md:text-base'>{utilisateur.nom}</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='font-serif text-sm md:text-lg'>Prénom: </span> <span className='font-semibold text-secondary text-xs md:text-base'>{utilisateur.prenom}</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='font-serif text-sm md:text-lg'>Date naissance: </span> <span className='font-semibold text-secondary text-xs md:text-base'>{utilisateur.dateNaissance}</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='font-serif text-sm md:text-lg'>Email: </span> <span className='font-semibold text-secondary text-xs md:text-base'>{utilisateur.email}</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='font-serif text-sm md:text-lg'>Rôle: </span> <span className='font-semibold text-secondary text-xs md:text-base flex items-center gap-1'><ShieldUser className='size-4' /> {utilisateur.role || 'Utilisateur'}</span>
                </div>
                <div className='flex justify-end mt-4'>
                  <div className='flex flex-wrap justify-end gap-2'>
                    <Link to={`/admin/modifier-utilisateur/${utilisateur.id}`} className='btn btn-sm md:btn-md btn-secondary h-8'>
                      Modifier
                    </Link>
                    {utilisateur.actif ? <button className='btn btn-sm md:btn-md btn-accent h-8' onClick={()=> { setActionUserId(utilisateur.id); desactivateUser(utilisateur.id)}}>Désactiver compte</button> 
                    : <button className='btn btn-sm md:btn-md btn-accent h-8' onClick={()=> { setActionUserId(utilisateur.id); activateUser(utilisateur.id)}}>Activer compte</button>}
                  </div>
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
    </>
  )
}

export default PageGestionUsers