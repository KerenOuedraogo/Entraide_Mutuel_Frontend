import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { ArrowLeft, PlusCircle } from 'lucide-react';
import MenuAdmin from '../../components/MenuAdmin';
import { useListCategorie } from '../../hooks/useCategories';
import { useCreateServiceAdmin } from '../../hooks/useServices';
import { useGetYennenga } from '../../hooks/useYennenga';
import { useListUsers } from '../../hooks/useUtilisateurs';

const schema = yup
  .object({
    libelle: yup.string().required('Le titre est obligatoire'),
    description: yup.string().required('La description est obligatoire'),
    montant: yup.number().required('Le montant est obligatoire').positive('Le montant doit etre positif'),
    contact: yup
      .string()
      .transform((value) => value.replace(/\s+/g, ''))
      .matches(/^\+226\d{8}$/, 'Le numero doit commencer par +226 suivi de 8 chiffres')
      .required('Le contact est obligatoire'),
    username: yup.string().required('Le proprietaire est obligatoire'),
  })
  .required();

const PageCreationServiceAdmin = () => {
  const navigate = useNavigate();
  const [selectedCategorie, setSelectedCategorie] = useState<string[]>([]);
  const [photo, setPhoto] = useState<File | null>(null);

  const { listCateg } = useListCategorie();
  const { listUsers } = useListUsers();
  const { valeurYennenga } = useGetYennenga();
  const { createServiceAdmin, loadingCreateServiceAdmin, successCreationAdmin, errorCreationAdmin } = useCreateServiceAdmin();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const montant = watch('montant');

  const onSubmit = (values: any) => {
    const form = new FormData();
    form.append('libelle', values.libelle);
    form.append('description', values.description);
    form.append('montant', String(values.montant));
    form.append('contact', values.contact);
    form.append('username', values.username);

    selectedCategorie.forEach((cat) => {
      form.append('categorieLibelles', cat);
    });

    if (photo) {
      form.append('photo', photo);
    }

    createServiceAdmin(form);
  };

  useEffect(() => {
    if (successCreationAdmin) {
      toast.success('Service cree avec succes');
      setTimeout(() => {
        navigate('/gestion-des-services-liste');
      }, 800);
    }

    if (errorCreationAdmin) {
      toast.error('Erreur lors de la creation du service');
    }
  }, [successCreationAdmin, errorCreationAdmin, navigate]);

  const selectHandleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedCategorie.includes(value)) {
      setSelectedCategorie((prev) => [...prev, value]);
    }
    e.target.selectedIndex = 0;
  };

  const removeCategorie = (categorie: string) => {
    setSelectedCategorie((prev) => prev.filter((cat) => cat !== categorie));
  };

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin />

      <div className="mt-28 max-w-4xl mx-auto w-full">
        <Link to="/gestion-des-services" className="btn btn-sm gap-2 mb-4">
          <ArrowLeft size={16} /> Retour
        </Link>

        <div className="admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-6">
          <div className="flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90">
            <PlusCircle className="size-4" />
            Creation admin
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mt-2">Ajouter un service (admin)</h1>
          <p className="mt-2 text-sm md:text-base opacity-95">
            Creez un service pour un utilisateur de la plateforme et attribuez les categories directement.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 bg-base-100 rounded-2xl p-5 md:p-7 shadow admin-card">
          <div>
            <span className="text-sm text-secondary">Titre</span>
            <input {...register('libelle')} className="input input-secondary w-full" placeholder="Titre du service" />
            {errors.libelle && <div className="text-error text-xs mt-1">{String(errors.libelle.message)}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Description</span>
            <textarea {...register('description')} className="textarea textarea-secondary w-full" rows={4} placeholder="Description du service" />
            {errors.description && <div className="text-error text-xs mt-1">{String(errors.description.message)}</div>}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-secondary">Montant (Yennenga)</span>
              <input type="number" {...register('montant')} className="input input-secondary w-full" placeholder="Ex: 30" />
              {errors.montant && <div className="text-error text-xs mt-1">{String(errors.montant.message)}</div>}
              {montant ? <p className="text-xs text-secondary mt-1">Equivalent: {Number(montant) * valeurYennenga} FCFA</p> : null}
            </div>

            <div>
              <span className="text-sm text-secondary">Contact</span>
              <input {...register('contact')} className="input input-secondary w-full" placeholder="+226XXXXXXXX" defaultValue={'+226'} />
              {errors.contact && <div className="text-error text-xs mt-1">{String(errors.contact.message)}</div>}
            </div>
          </div>

          <div>
            <span className="text-sm text-secondary">Proprietaire (utilisateur)</span>
            <select {...register('username')} className="select select-secondary w-full">
              <option value="">-- Choisissez un utilisateur --</option>
              {(listUsers as any[])
                .filter((u) => u.actif && (u.role === 'Utilisateur' || u.roleName === 'Utilisateur'))
                .map((utilisateur) => (
                  <option key={utilisateur.id} value={utilisateur.username}>
                    {utilisateur.username}
                  </option>
                ))}
            </select>
            {errors.username && <div className="text-error text-xs mt-1">{String(errors.username.message)}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Categories</span>
            <div className="flex flex-wrap gap-2 my-2">
              {selectedCategorie.map((categorie) => (
                <div key={categorie} className="badge badge-secondary">
                  {categorie}
                  <button type="button" className="ml-1" onClick={() => removeCategorie(categorie)}>
                    &times;
                  </button>
                </div>
              ))}
            </div>
            <select title="Choisir une categorie" onChange={selectHandleChange} className="select select-secondary w-full">
              <option value="">-- Choisissez des categories --</option>
              {(listCateg as any[])
                .filter((c) => c.active && !selectedCategorie.includes(c.libelle))
                .map((categorie) => (
                  <option key={categorie.id} value={categorie.libelle}>
                    {categorie.libelle}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <span className="text-sm text-secondary">Photo</span>
            <input
              type="file"
              title="Ajouter une photo du service"
              className="file-input file-input-secondary w-full"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files?.[0] || null)}
            />
            {photo ? <img src={URL.createObjectURL(photo)} alt="Apercu" className="w-28 h-28 object-cover rounded-xl mt-3" /> : null}
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn btn-secondary" disabled={loadingCreateServiceAdmin}>
              {loadingCreateServiceAdmin ? 'Publication...' : 'Publier le service'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PageCreationServiceAdmin;
