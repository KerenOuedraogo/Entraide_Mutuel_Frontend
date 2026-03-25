import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { BadgeCheck, CalendarDays, Mail, Phone, ShieldUser, UserCircle2 } from 'lucide-react';
import MenuAdmin from '../../components/MenuAdmin';
import AdminBackButton from '../../components/AdminBackButton';
import {
  useActivateUser,
  useAdminUpdateUser,
  useDesactivateUser,
  useListUsers,
} from '../../hooks/useUtilisateurs';

const schema = yup
  .object({
    nom: yup.string().required("Le champ 'nom' est obligatoire"),
    prenom: yup.string().required("Le champ 'prenom' est obligatoire"),
    username: yup.string().min(6, 'Nom utilisateur trop court').required('Le username est obligatoire'),
    email: yup.string().email('Format email invalide').required('Le champ email est obligatoire'),
    telephone: yup
      .string()
      .transform((value) => value.replace(/\s+/g, ''))
      .matches(/^\+226\d{8}$/, 'Le numero doit commencer par +226 suivi de 8 chiffres')
      .required('Le telephone est obligatoire'),
    adresse: yup.string().required('L adresse est obligatoire'),
    dateNaissance: yup.string().nullable(),
    sexe: yup.string().required('Le genre est obligatoire'),
    role: yup
      .string()
      .oneOf(['Utilisateur', 'Admin', 'Super admin'], 'Role invalide')
      .required('Le role est obligatoire'),
  })
  .required();

const PageModifierUtilisateurAdmin = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const userId = Number(id);

  const { listUsers } = useListUsers();
  const { updateUserByAdmin, loadingAdminUpdateUser, successAdminUpdateUser, errorAdminUpdateUser } =
    useAdminUpdateUser();
  const { desactivateUser, successDesactivate, errorDesactivate } = useDesactivateUser();
  const { activateUser, successActivate, errorActivate } = useActivateUser();

  const [isActive, setIsActive] = useState(true);

  const userData = useMemo(() => {
    return (listUsers as any[]).find((u) => u.id === userId);
  }, [listUsers, userId]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (!userData) return;

    reset({
      nom: userData.nom || '',
      prenom: userData.prenom || '',
      username: userData.username || '',
      email: userData.email || '',
      telephone: userData.telephone || '+226',
      adresse: userData.adresse || '',
      dateNaissance: userData.dateNaissance || '',
      sexe: userData.sexe || 'Masculin',
      role: userData.role || userData.roleName || 'Utilisateur',
    });

    setIsActive(Boolean(userData.actif));
  }, [userData, reset]);

  const onSubmit = (values: any) => {
    const { role, ...rest } = values;
    updateUserByAdmin(userId, { ...rest, roleName: role });
  };

  useEffect(() => {
    if (successAdminUpdateUser) {
      toast.success('Profil utilisateur mis a jour avec succes');
      setTimeout(() => {
        navigate('/gestion-des-utilisateurs');
      }, 900);
    }

    if (errorAdminUpdateUser) {
      toast.error(errorAdminUpdateUser);
    }
  }, [successAdminUpdateUser, errorAdminUpdateUser, navigate]);

  useEffect(() => {
    if (successDesactivate) {
      toast.success('Compte desactive avec succes', { id: 'deactivate-success' });
      setIsActive(false);
    }

    if (errorDesactivate) {
      toast.error('Erreur lors de la desactivation du compte', { id: 'deactivate-error' });
    }

    if (successActivate) {
      toast.success('Compte active avec succes', { id: 'activate-success' });
      setIsActive(true);
    }

    if (errorActivate) {
      toast.error('Erreur lors de l activation du compte', { id: 'activate-error' });
    }
  }, [successDesactivate, errorDesactivate, successActivate, errorActivate]);

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin />

      <div className="mt-28 max-w-5xl mx-auto w-full space-y-5">
        <AdminBackButton to="/gestion-des-utilisateurs" />

        <div className="admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-6">
          <div className="flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90">
            <ShieldUser className="size-4" />
            Edition administrateur
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mt-2">Modifier un utilisateur</h1>
          <p className="mt-2 text-sm md:text-base opacity-95">
            Mettez a jour le profil, le role et l etat du compte depuis une seule interface.
          </p>
          <div className='mt-3 inline-flex items-center gap-2 rounded-full bg-base-100/15 px-3 py-1 text-xs md:text-sm'>
            <BadgeCheck className='size-4' />
            Etat du compte: <span className='font-semibold'>{isActive ? 'Actif' : 'Non actif'}</span>
          </div>
        </div>

        {!userData ? (
          <div className="bg-base-100 rounded-2xl p-5 shadow admin-card">
            Utilisateur introuvable.
          </div>
        ) : (
          <div className="card bg-base-100 shadow-lg admin-card rounded-3xl border border-slate-200/70">
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className='rounded-2xl border border-slate-200 p-4 md:p-5'>
                  <h2 className='text-lg md:text-xl font-bold mb-3 flex items-center gap-2'>
                    <UserCircle2 className='size-5 text-secondary' /> Informations personnelles
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-secondary">Nom</span>
                      <input {...register('nom')} className="input input-secondary w-full" />
                      {errors.nom && <div className="text-error text-xs mt-1">{errors.nom.message}</div>}
                    </div>

                    <div>
                      <span className="text-sm text-secondary">Prenom</span>
                      <input {...register('prenom')} className="input input-secondary w-full" />
                      {errors.prenom && <div className="text-error text-xs mt-1">{errors.prenom.message}</div>}
                    </div>

                    <div>
                      <span className="text-sm text-secondary">Username</span>
                      <input {...register('username')} className="input input-secondary w-full" />
                      {errors.username && <div className="text-error text-xs mt-1">{errors.username.message}</div>}
                    </div>

                    <div>
                      <span className="text-sm text-secondary flex items-center gap-1"><Mail className='size-4' /> Email</span>
                      <input type="email" {...register('email')} className="input input-secondary w-full" />
                      {errors.email && <div className="text-error text-xs mt-1">{errors.email.message}</div>}
                    </div>

                    <div>
                      <span className="text-sm text-secondary flex items-center gap-1"><Phone className='size-4' /> Telephone</span>
                      <input {...register('telephone')} className="input input-secondary w-full" />
                      {errors.telephone && <div className="text-error text-xs mt-1">{errors.telephone.message}</div>}
                    </div>

                    <div>
                      <span className="text-sm text-secondary">Adresse</span>
                      <input {...register('adresse')} className="input input-secondary w-full" />
                      {errors.adresse && <div className="text-error text-xs mt-1">{errors.adresse.message}</div>}
                    </div>

                    <div>
                      <span className="text-sm text-secondary flex items-center gap-1"><CalendarDays className='size-4' /> Date de naissance</span>
                      <input type="date" {...register('dateNaissance')} className="input input-secondary w-full" />
                    </div>

                    <div>
                      <span className="text-sm text-secondary">Genre</span>
                      <select {...register('sexe')} className="select select-secondary w-full">
                        <option value="Masculin">Masculin</option>
                        <option value="Feminin">Feminin</option>
                        <option value="M">M</option>
                        <option value="F">F</option>
                      </select>
                      {errors.sexe && <div className="text-error text-xs mt-1">{errors.sexe.message}</div>}
                    </div>
                  </div>
                </div>

                <div className='rounded-2xl border border-slate-200 p-4 md:p-5'>
                  <h2 className='text-lg md:text-xl font-bold mb-3'>Permissions et statut</h2>
                  <div className="grid md:grid-cols-2 gap-4 items-end">
                    <div>
                      <span className="text-sm text-secondary">Role</span>
                      <select {...register('role')} className="select select-secondary w-full">
                        <option value="Utilisateur">Utilisateur</option>
                        <option value="Admin">Admin</option>
                        <option value="Super admin">Super admin</option>
                      </select>
                      {errors.role && <div className="text-error text-xs mt-1">{errors.role.message}</div>}
                    </div>

                    <div className='flex items-center md:justify-end'>
                      {isActive ? (
                        <button type="button" className="btn btn-accent btn-outline w-full md:w-auto" onClick={() => desactivateUser(userId)}>
                          Desactiver le compte
                        </button>
                      ) : (
                        <button type="button" className="btn btn-success btn-outline w-full md:w-auto" onClick={() => activateUser(userId)}>
                          Activer le compte
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="submit" className="btn btn-secondary md:min-w-64" disabled={loadingAdminUpdateUser}>
                    {loadingAdminUpdateUser ? 'Enregistrement...' : 'Enregistrer les modifications'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageModifierUtilisateurAdmin;
