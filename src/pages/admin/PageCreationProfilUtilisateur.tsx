import { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin";
import { useCreateUserByAdmin } from "../../hooks/useUtilisateurs";
import { useListCategorie } from "../../hooks/useCategories";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { ShieldUser, UserPlus2 } from "lucide-react";
import AdminBackButton from "../../components/AdminBackButton";

const schema = yup
  .object({
    nom: yup.string().required("Le champ 'nom' est obligatoire"),
    prenom: yup.string().required("Le champ 'prenom' est obligatoire"),
    sexe: yup.string().required("Le champ 'genre' est obligatoire"),
    role: yup
      .string()
      .oneOf(["Utilisateur", "Admin"], "Role invalide")
      .required("Le role est obligatoire"),
    competences: yup.array().of(yup.string()).default([]),
    adresse: yup.string().required("Le champ 'adresse' est obligatoire"),
    telephone: yup
      .string()
      .transform((value) => value.replace(/\s+/g, ""))
      .matches(/^\+226\d{8}$/, "Le numéro doit commencer par +226 suivi de 8 chiffres")
      .required("Le champ 'telephone' est obligatoire"),
    dateNaissance: yup.string().nullable(),
    email: yup.string().email("Format d'email invalide").required("Le champ 'email' est obligatoire"),
    username: yup.string().min(6, "Nom d'utilisateur trop court").required("Le champ 'nom d'utilisateur' est obligatoire"),
    password: yup.string().min(8, "Minimum 8 caractères").required("Le champ 'mot de passe' est obligatoire"),
  })
  .required();

const PageCreationProfilUtilisateur = () => {
  const navigate = useNavigate();
  const { listCateg } = useListCategorie();

  const [selectedCategorie, setSelectedCategorie] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    sexe: "",
    role: "Utilisateur",
    dateNaissance: "",
    telephone: "",
    adresse: "",
    competences: [] as string[],
    email: "",
    username: "",
    password: "",
  });

  const {
    createUserByAdmin,
    successCreateUserByAdmin,
    errorCreateUserByAdmin,
    loadingCreateUserByAdmin,
  } = useCreateUserByAdmin();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { role: "Utilisateur", competences: [] },
  });

  const selectHandleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedCategorie.includes(value)) {
      const updated = [...selectedCategorie, value];
      setSelectedCategorie(updated);
      setValue("competences", updated);
    }
    e.target.selectedIndex = 0;
  };

  const removeCategorie = (categorie: string) => {
    const updated = selectedCategorie.filter((cat) => cat !== categorie);
    setSelectedCategorie(updated);
    setValue("competences", updated);
  };

  const onSubmit = (data: any) => {
    const payload = {
      nom: data.nom,
      prenom: data.prenom,
      sexe: data.sexe,
      roleName: data.role,
      dateNaissance: data.dateNaissance || null,
      telephone: String(data.telephone || '').replace(/\s+/g, ''),
      adresse: data.adresse,
      competences: selectedCategorie,
      email: data.email,
      username: data.username,
      password: data.password,
    };
    createUserByAdmin(payload);
  };

  useEffect(() => {
    if (successCreateUserByAdmin) {
      toast.success("Profil créé avec succès");
      setTimeout(() => {
        navigate("/gestion-des-utilisateurs");
      }, 1200);
    }
    if (errorCreateUserByAdmin) {
      toast.error(errorCreateUserByAdmin);
    }
  }, [successCreateUserByAdmin, errorCreateUserByAdmin, navigate]);

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin />

      <div className="mt-30 md:mt-32 md:px-10">
        <div className="admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-6">
          <div className="flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90">
            <ShieldUser className="size-4" />
            Administration des profils
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold mt-2">Créer un profil utilisateur</h1>
          <p className="mt-2 text-sm md:text-base opacity-95">
            Ajoutez rapidement un compte avec le type de role approprie et les informations essentielles.
          </p>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl md:text-2xl font-semibold">Nouveau compte</h1>
          <AdminBackButton to="/gestion-des-utilisateurs" className="mb-0" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-4 bg-base-100 shadow-lg rounded-2xl p-5 md:p-8 admin-card">
          <div>
            <span className="text-sm text-secondary">Nom</span>
            <input {...register("nom")} className="input input-secondary w-full" onChange={(e) => setFormData({ ...formData, nom: e.target.value })} />
            {errors.nom && <div className="text-xs text-error mt-1">{errors.nom.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Prénom</span>
            <input {...register("prenom")} className="input input-secondary w-full" onChange={(e) => setFormData({ ...formData, prenom: e.target.value })} />
            {errors.prenom && <div className="text-xs text-error mt-1">{errors.prenom.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Genre</span>
            <select {...register("sexe")} className="select select-secondary w-full" onChange={(e) => setFormData({ ...formData, sexe: e.target.value })}>
              <option value="">-- Sélectionner --</option>
              <option value="Feminin">Feminin</option>
              <option value="Masculin">Masculin</option>
            </select>
            {errors.sexe && <div className="text-xs text-error mt-1">{errors.sexe.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Rôle</span>
            <select {...register("role")} className="select select-secondary w-full" onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
              <option value="Utilisateur">Utilisateur</option>
              <option value="Admin">Administrateur</option>
            </select>
            {errors.role && <div className="text-xs text-error mt-1">{errors.role.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Date de naissance</span>
            <input type="date" {...register("dateNaissance")} className="input input-secondary w-full" onChange={(e) => setFormData({ ...formData, dateNaissance: e.target.value })} />
          </div>

          <div>
            <span className="text-sm text-secondary">Téléphone</span>
            <input {...register("telephone")} className="input input-secondary w-full" placeholder="+226XXXXXXXX" onChange={(e) => setFormData({ ...formData, telephone: e.target.value })} />
            {errors.telephone && <div className="text-xs text-error mt-1">{errors.telephone.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Adresse</span>
            <input {...register("adresse")} className="input input-secondary w-full" onChange={(e) => setFormData({ ...formData, adresse: e.target.value })} />
            {errors.adresse && <div className="text-xs text-error mt-1">{errors.adresse.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Email</span>
            <input type="email" {...register("email")} className="input input-secondary w-full" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            {errors.email && <div className="text-xs text-error mt-1">{errors.email.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Nom d'utilisateur</span>
            <input {...register("username")} className="input input-secondary w-full" onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
            {errors.username && <div className="text-xs text-error mt-1">{errors.username.message}</div>}
          </div>

          <div>
            <span className="text-sm text-secondary">Mot de passe</span>
            <input type="password" {...register("password")} className="input input-secondary w-full" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
            {errors.password && <div className="text-xs text-error mt-1">{errors.password.message}</div>}
          </div>

          <div className="md:col-span-2">
            <span className="text-sm text-secondary">Compétences (optionnel)</span>
            <div className="flex flex-wrap gap-2 mb-2">
              {selectedCategorie.map((cat) => (
                <div key={cat} className="badge badge-secondary">
                  {cat}
                  <button type="button" className="ml-1" onClick={() => removeCategorie(cat)}>
                    &times;
                  </button>
                </div>
              ))}
            </div>
            <select onChange={selectHandleChange} className="select select-secondary w-full" title="Choisissez une compétence">
              <option value="">-- Choisissez une compétence --</option>
              {listCateg
                .filter((c: any) => !selectedCategorie.includes(c.libelle))
                .map((c: any) => (
                  c.active && <option key={c.id} value={c.libelle}>{c.libelle}</option>
                ))}
            </select>
            <input type="hidden" {...register("competences")} />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button type="submit" className="btn btn-secondary" disabled={loadingCreateUserByAdmin}>
              <UserPlus2 className="size-4" />
              {loadingCreateUserByAdmin ? "Création..." : "Créer le profil"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PageCreationProfilUtilisateur;
