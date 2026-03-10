import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { ArrowLeft, ShieldUser } from 'lucide-react';
import MenuAdmin from '../../components/MenuAdmin';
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
    updateUserByAdmin(userId, values);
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
      toast.success('Compte desactive avec succes');
      setIsActive(false);
    }

    if (errorDesactivate) {
      toast.error('Erreur lors de la desactivation du compte');
    }

    if (successActivate) {
      toast.success('Compte active avec succes');
      setIsActive(true);
    }

    if (errorActivate) {
      toast.error('Erreur lors de l activation du compte');
    }
  }, [successDesactivate, errorDesactivate, successActivate, errorActivate]);

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin />

      <div className="mt-28 max-w-4xl mx-auto w-full">
        <Link to="/gestion-des-utilisateurs" className="btn btn-sm gap-2 mb-4">
          <ArrowLeft size={16} /> Retour
        </Link>

        <div className="admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-6">
          <div className="flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90">
            <ShieldUser className="size-4" />
            Edition administrateur
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mt-2">Modifier un utilisateur</h1>
          <p className="mt-2 text-sm md:text-base opacity-95">
            Mettez a jour le profil, le role et l etat du compte depuis une seule interface.
          </p>
        </div>

        {!userData ? (
          <div className="bg-base-100 rounded-2xl p-5 shadow admin-card">
            Utilisateur introuvable.
          </div>
        ) : (
          <div className="card bg-base-100 shadow-lg admin-card">
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-4">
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
                  <span className="text-sm text-secondary">Email</span>
                  <input type="email" {...register('email')} className="input input-secondary w-full" />
                  {errors.email && <div className="text-error text-xs mt-1">{errors.email.message}</div>}
                </div>

                <div>
                  <span className="text-sm text-secondary">Telephone</span>
                  <input {...register('telephone')} className="input input-secondary w-full" />
                  {errors.telephone && <div className="text-error text-xs mt-1">{errors.telephone.message}</div>}
                </div>

                <div>
                  <span className="text-sm text-secondary">Adresse</span>
                  <input {...register('adresse')} className="input input-secondary w-full" />
                  {errors.adresse && <div className="text-error text-xs mt-1">{errors.adresse.message}</div>}
                </div>

                <div>
                  <span className="text-sm text-secondary">Date de naissance</span>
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

                <div className="md:col-span-2">
                  <span className="text-sm text-secondary">Role</span>
                  <select {...register('role')} className="select select-secondary w-full">
                    <option value="Utilisateur">Utilisateur</option>
                    <option value="Admin">Admin</option>
                    <option value="Super admin">Super admin</option>
                  </select>
                  {errors.role && <div className="text-error text-xs mt-1">{errors.role.message}</div>}
                </div>

                <div className="md:col-span-2 flex flex-wrap justify-between items-center gap-3 mt-2">
                  <div className="flex gap-2">
                    {isActive ? (
                      <button type="button" className="btn btn-accent btn-outline" onClick={() => desactivateUser(userId)}>
                        Desactiver le compte
                      </button>
                    ) : (
                      <button type="button" className="btn btn-success btn-outline" onClick={() => activateUser(userId)}>
                        Activer le compte
                      </button>
                    )}
                  </div>

                  <button type="submit" className="btn btn-secondary" disabled={loadingAdminUpdateUser}>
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
