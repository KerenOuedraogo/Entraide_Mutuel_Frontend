import { useEffect, useState } from "react";
import { useCreateUser } from "../hooks/useUtilisateurs";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useListCategorie } from "../hooks/useCategories";
import QuickPreferences from "../components/QuickPreferences";




const PageInscription = () => {

  /*
    ============================== NOTE ============================
    Utilisation de 'react-hook-form' avec 'yup' pour gérer les formulaires
    Création de schéma d'object avec yup pour la validation des champs
  */

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    sexe: "",
    dateNaissance: "",
    telephone: "",
    adresse: "",
    competences: "",
    email: "",
    username: "",
    password: "",
  });

  const schema = yup
    .object({
      nom: yup.string().required("Le champ 'nom' est obligatoire"),
      prenom: yup.string().required("Le champ 'prenom' est obligatoire"),
      sexe: yup.string().required("Le champ 'genre' est obligatoire"),
      competences: yup
        .array()
        .of(yup.string())
        .min(1, "Veuillez sélectionner au moins une compétence")
        .required("Le champ 'compétence' est obligatoire"),
      adresse: yup.string().required("Le champ 'adresse' est obligatoire"),
      telephone: yup
        .string()
        .transform((value) => value.replace(/\s+/g, '')) // supprime tous les espaces
        .matches(/^\+226\d{8}$/, "Le numéro doit commencer par +226 suivi de 8 chiffres")
        .required("Le champ 'telephone' est obligatoire"),
      dateNaissance: yup.date().nullable(),
      email: yup
        .string()
        .email("Format d'email invalide")
        .required("Le champ 'email' est obligatoire"),
      username: yup
        .string()
        .min(6, "Nom d'utilisateur trop court")
        .required("Le champ 'nom d'utilisateur' est obligatoire"),
      password: yup
        .string()
        .min(8, "Minimum 8 caractères")
        .required("Le champ 'mot de passe' est obligatoire"),

    })
    .required();


  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { competences: [] },
  });

  // Conversion manuelle du format "YYYY-MM-DD" en "DD-MM-YYYY"
  const parseDateToDMY = (date: string) => {
    const [day, month, year] = date.split("-");
    return `${day}-${month}-${year}`;
  };

  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [selectedCategorie, setSelectedCategorie] = useState<string[]>([]);

  const { listCateg } = useListCategorie();

  const { submitUser, loading, error, success } = useCreateUser();
  const navigate = useNavigate();

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAccepted(e.target.checked);
  };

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
      ...formData,
      competences: selectedCategorie,
      telephone: data.telephone,
    };
    submitUser(payload);
  };

  useEffect(() => {
    if (success) {
      navigate("/activation-du-compte-par-email");
    }
  }, [success, navigate]);





  return (
    <div className="lg:h-screen">
      <div className="fixed top-5 right-5 z-20">
        <QuickPreferences showLabels />
      </div>
      <div className="py-5 lg:py-0 lg:min-h-screen lg:grid lg:grid-cols-[260px_minmax(0,1fr)] flex flex-col lg:flex-row justify-center items-start lg:items-stretch gap-4 lg:gap-8">

        {/*==================== Bloc logo, nom e/se, nom appli =================*/}
        {/*================================ DEBUT ==============================*/}
        <div className="auth-brand-slide w-full max-w-xs lg:max-w-none lg:w-65 lg:h-full rounded-xl flex flex-col justify-start items-center lg:items-start shadow-lg bg-base-100 lg:ml-0 py-3 lg:py-8 lg:px-6">
          <img src="/essitechcourt.png" alt="logo-essitech" className="w-10 lg:w-12" />
          <h1 className="text-sm lg:text-xl font-extrabold text-secondary mt-1 text-center lg:text-left">Entraide Mutuelle</h1>
        </div>

        {/*================================= FIN ===============================*/}

        {/*======================= Formulaire d'inscription ====================*/}
        {/*================================ DEBUT ==============================*/}
        <form onSubmit={handleSubmit(onSubmit)} className="lg:block lg:px-12 lg:py-12 flex flex-col items-center justify-start gap-5 pt-4 w-full">
          <div >
            <h2 className="text-3xl lg:text-5xl text-center lg:text-left font-extrabold">Inscription</h2>

            {error && (
              <div className="alert alert-error shadow-lg my-4 max-w-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div className="lg:grid lg:grid-cols-2 lg:pt-10 flex flex-col items-center gap-4">

              <div>
                <h3 className=" text-sm text-secondary">Nom <span className="text-accent">*</span></h3>
                <input type="text" id="nom" {...register("nom")} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} placeholder="Veuillez entrer votre nom" className="input input-secondary w-xs" />
                {errors.nom && <div className="w-xs h-10 -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.nom.message}</div>}
              </div>

              <div>
                <h3 className=" text-sm text-secondary">Prénom <span className="text-accent">*</span></h3>
                <input type="text" id="prenom" {...register("prenom")} onChange={(e) => setFormData({ ...formData, prenom: e.target.value })} placeholder="Veuillez entrer votre prénom" className="input input-secondary w-xs" />
                {errors.prenom && <div className="w-xs h-10 -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.prenom.message}</div>}
              </div>

              <div>
                <h3 className="text-sm text-secondary">Genre <span className="text-accent">*</span></h3>
                <select id="sexe" {...register("sexe")} onChange={(e) => setFormData({ ...formData, sexe: e.target.value })} className="select select-secondary w-xs">
                  <option value="" disabled selected>-- Sélectionner votre genre --</option>
                  <option value="Feminin">Feminin</option>
                  <option value="Masculin">Masculin</option>
                </select>
                {errors.sexe && <div className="w-xs h-10 -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.sexe.message}</div>}
              </div>

              <div>
                <h3 className="text-sm text-secondary">Date de naissance</h3>
                <input type="date" id="dateNaissance" {...register("dateNaissance")} onChange={(e) => setFormData({ ...formData, dateNaissance: parseDateToDMY(e.target.value) })} placeholder="Veuillez entrer votre age" className="input input-secondary w-xs" />
                {errors.dateNaissance && <div className="w-xs -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.dateNaissance.message}</div>}
              </div>

              <div>
                <h3 className="text-sm text-secondary">Adresse</h3>
                <input type="text" id="adresse" {...register("adresse")} onChange={(e) => setFormData({ ...formData, adresse: e.target.value })} placeholder="Veuillez entrer votre adresse" className="input input-secondary w-xs" />
                {errors.adresse && <div className="w-xs h-10 -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.adresse.message}</div>}
              </div>

              <div>
                <h3 className="text-sm text-secondary">Numéro de téléphone</h3>
                <input
                  type="tel"
                  placeholder="+226 75000000"
                  defaultValue="+226 "
                  {...register("telephone")}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  className="input input-secondary w-xs"
                />
                {errors.telephone && <div className="w-xs -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.telephone.message}</div>}
              </div>

              <div>
                <h3 className="text-sm text-secondary lg:col-end-2">Nom d'utilisateur <span className="text-accent">*</span></h3>
                <input type="text" id="username" {...register("username")} onChange={(e) => setFormData({ ...formData, username: e.target.value })} placeholder="Veuillez définir un nom d'utilisateur" className="input input-secondary w-xs" />
                {errors.username && <div className="w-xs h-10 -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.username.message}</div>}
              </div>

              <div>
                <h3 className="text-sm text-secondary">Compétences <span className="text-accent">*</span></h3>
                <div className="flex flex-wrap gap-2 max-w-xs">
                  {selectedCategorie.map((cat) => (
                    <div key={cat} className="badge badge-secondary mb-2">
                      {cat}
                      <button type="button" onClick={() => removeCategorie(cat)} className="ml-1 hover:text-error">&times;</button>
                    </div>
                  ))}
                </div>
                <select id="competences" title="Choisissez une compétence" onChange={selectHandleChange} className="select select-secondary w-xs">
                  <option value="" disabled selected>
                    -- Choisissez une compétence --
                  </option>
                  {listCateg
                    .filter((c) => !selectedCategorie.includes(c.libelle))
                    .map((c) => (
                      c.active && <option key={c.id} value={c.libelle}>{c.libelle}</option>
                    ))}
                </select>
                <input type="hidden" {...register("competences")} />
                {errors.competences && (
                  <div className="w-xs -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.competences.message}</div>
                )}
              </div>

              <div>
                <h3 className="text-sm text-secondary col-end-1">Email <span className="text-accent">*</span></h3>
                <input type="email" id="email" {...register("email")} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Veuillez entrer votre email" className="input input-secondary w-xs" />
                {errors.email && <div className="w-xs h-10 -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.email.message}</div>}
              </div>

              <div>
                <h3 className="text-sm text-secondary">Mot de passe <span className="text-accent">*</span> </h3>
                <div className="input input-secondary w-xs ">
                  <input type={showPassword ? "text" : "password"} id="password" {...register("password")} onChange={(e) => setFormData({ ...formData, password: e.target.value })} placeholder="Veuillez définir un mot de passe" className="" />
                  {showPassword ? <Eye onClick={() => setShowPassword((prev) => !prev)} className="size-5 cursor-default" /> : <EyeOff onClick={() => setShowPassword((prev) => !prev)} className=" size-5 cursor-default" />}
                </div>
                {errors.password && <div className="w-xs h-10 -mt-3 bg-error px-2 pt-4 text-xs font-semibold rounded-sm border">{errors.password.message}</div>}
              </div>

              <div className="lg:col-start-1 lg:col-end-1 flex flex-col justify-center gap-2 w-sm mt-1 px-4 lg:px-0">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="terms_policy"
                    title="Accepter les termes et politique de confidentialité"
                    checked={accepted}
                    onChange={handleCheckboxChange}
                    className="checkbox checkbox-xs rounded-none outline-1 outline-offset-1 outline-secondary"
                  />
                  <label htmlFor="terms_policy" className="text-xs">
                    Je confirme avoir lu les <Link to="/politique-de-confidentialite" className="font-semibold">Termes et Politique de Confidentialité</Link>.
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="terms_marketing" title="Accepter les communications marketing" name="agree_terme" className="checkbox checkbox-xs rounded-none outline-1 outline-offset-1 outline-secondary" />
                  <label htmlFor="terms_marketing" className="text-xs">J'accepte de recevoir des mails concernant nos nouveaux produits et services.</label>
                </div>

                <p className="text-xs mt-2"><span className="text-accent">*</span> Indique que le champs est obligatoire.</p>

                <p className="text-sm mt-2">Vous avez déjà un compte? <Link to="/connexion" className="text-secondary underline">Connectez-vous</Link></p>
              </div>
              <div className="w-xs flex justify-end lg:col-start-2 lg:col-end-3 lg:mt-20">
                <button type="submit"
                  id="submit_inscription_button"
                  disabled={!accepted || loading} className="btn btn-lg rounded-2xl btn-secondary ">
                  <span className="text-lg font-semibold">S'incrire</span>
                </button>

              </div>
            </div>
          </div>
        </form>

        {/*================================= FIN ===============================*/}
      </div >

      {/* TODO: Consommer les endpoints quand ils seront disponibles!!!!!*/}

      {/* {success && navigate("/connection")}
      {error && navigate("/error", { state: { error } })} */}

    </div >


  );
};

export default PageInscription;
