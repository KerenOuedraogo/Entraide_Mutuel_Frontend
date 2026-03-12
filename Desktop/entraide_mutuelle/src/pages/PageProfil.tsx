import { useEffect, useState } from 'react'
import Menu from '../components/Menu';
import MenuAdmin from '../components/MenuAdmin';
import { useGetInfoUser, useUpdateUser } from '../hooks/useUtilisateurs';
import ChangeAvatar from '../components/ChangeAvatar';
import { useSetAvatar } from '../hooks/usePhotos';
import toast from 'react-hot-toast';
import { useListCategorie } from '../hooks/useCategories';
import { useLanguage } from '../context/LanguageContext';

const PageProfil = () => {

  const { t } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const { user } = useGetInfoUser()

  //formData pour la modification de l'utilisateur
  const [formDataUpdate, setFormDataUpdate] = useState({
    nom: '',
    prenom: '',
    dateNaissance: null,
    telephone: '',
    adresse: '',
    competences: [],
    email: '',
    username: '',
    sexe: ''
  });

  useEffect(() => {
    if (user) {
      setFormDataUpdate({
        nom: user.nom || '',
        prenom: user.prenom || '',
        dateNaissance: user.dateNaissance || null,
        telephone: user.telephone || '',
        adresse: user.adresse || '',
        competences: user.competences || [],
        email: user.email || '',
        username: user.username || '',
        sexe: user.sexe || ''
      });
      setSelectedCategorie(user.competences || []);
    }
  }, [user]);

  //activer/desactiver le bouton modifier
  const [buttonActive, setButtonActive] = useState(true)

  const role = sessionStorage.getItem("role");

  const { listCateg } = useListCategorie();

  const { successSetAvatar, errorSetAvatar } = useSetAvatar();

  const { updateUser, successUpdateUser, errorUpdateUser } = useUpdateUser();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateUser({ ...formDataUpdate, competences: selectedCategorie });
  }

  const [selectedCategorie, setSelectedCategorie] = useState<string[]>([]);

  const selectHandleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && !selectedCategorie.includes(value)) {
      const updated = [...selectedCategorie, value];
      setSelectedCategorie(updated);
      // setValue("competences", updated);
    }
    e.target.selectedIndex = 0;
    setButtonActive(false);
  };

  const removeCategorie = (categorie: string) => {
    const updated = selectedCategorie.filter((cat) => cat !== categorie);
    setSelectedCategorie(updated);
    // setValue("competences", updated);
    setButtonActive(false);
  };

  console.log(user)

  useEffect(() => {
    if (successUpdateUser) {
      toast.success(tx('profile.updatedSuccess', 'Vos informations ont ete mises a jour avec succes!'))
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    }
    if (errorUpdateUser) {
      toast.error(tx('profile.updatedError', "Nous n'avons pas pu mettre a jour les informations de votre profil, veuillez reessayer plus tard..."))
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    }
  }, [successSetAvatar, errorSetAvatar, successUpdateUser, errorUpdateUser])

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin />}
        {role === "Utilisateur" && <Menu />}
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}

        <div className='mt-28 md:pl-25'>
          <h1 className='text-xl md:text-3xl font-semibold'>{tx('profile.title', 'Mon Profil')}</h1>
          <div className='flex justify-center'>
            <ChangeAvatar />
          </div>

          <form className='flex flex-col items-center gap-5 mt-4 lg:mt-7 lg:space-y-7' onSubmit={handleSubmit}>
            <div className='flex flex-col gap-5 lg:flex-row md:items-center lg:space-x-28'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.lastName', 'Nom')}</span>
                <input type="text" placeholder={tx('profile.lastName', 'Nom')} className='input w-xs h-12 input-secondary shadow-lg md:text-lg font-semibold' defaultValue={user.nom} onChange={(e) => { setFormDataUpdate({ ...formDataUpdate, nom: e.target.value }); setButtonActive(false); }} />
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.firstName', 'Prenom')}</span>
                <input type="text" placeholder={tx('profile.firstName', 'Prenom')} className='input w-xs h-12 input-secondary md:text-lg font-semibold shadow-lg' defaultValue={user.prenom} onChange={(e) => { setFormDataUpdate({ ...formDataUpdate, prenom: e.target.value }); setButtonActive(false); }} />
              </div>
            </div>

            <div className='flex flex-col gap-5 lg:flex-row lg:items-center lg:space-x-28'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.email', 'Email')}</span>
                <input type="text" placeholder={tx('profile.email', 'Email')} className='input w-xs h-12 input-secondary md:text-lg font-semibold shadow-lg' defaultValue={user.email} onChange={(e) => { setFormDataUpdate({ ...formDataUpdate, email: e.target.value }); setButtonActive(false); }} />
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.username', "Nom d'utilisateur")}</span>
                <input type="text" placeholder={tx('profile.username', "Nom d'utilisateur")} className='input w-xs h-12 input-secondary shadow-lg md:text-lg font-semibold' defaultValue={user.username} onChange={(e) => { setFormDataUpdate({ ...formDataUpdate, username: e.target.value }); setButtonActive(false) }} />
              </div>
            </div>

            <div className='flex flex-col gap-5 lg:flex-row lg:items-center lg:space-x-28'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.phone', 'Telephone')}</span>
                <input type="text" placeholder={tx('profile.phone', 'Telephone')} className='input w-xs h-12 input-secondary md:text-lg font-semibold shadow-lg' defaultValue={user.telephone} onChange={(e) => { setFormDataUpdate({ ...formDataUpdate, telephone: e.target.value }); setButtonActive(false); }} />
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.address', 'Adresse')}</span>
                <input type="text" placeholder={tx('profile.address', 'Adresse')} className='input w-xs h-12 input-secondary shadow-lg md:text-lg font-semibold' defaultValue={user.adresse} onChange={(e) => { setFormDataUpdate({ ...formDataUpdate, adresse: e.target.value }); setButtonActive(false) }} />
              </div>
            </div>

            <div className='flex flex-col gap-5 lg:flex-row lg:items-center lg:space-x-28'>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.birthDate', 'Date de naissance')}</span>
                <input type="date" placeholder={tx('profile.birthDate', 'Date de naissance')} className='input w-xs h-12 input-secondary shadow-lg md:text-lg font-semibold' defaultValue={user.dateNaissance} onChange={(e) => { setFormDataUpdate({ ...formDataUpdate, dateNaissance: e.target.value }); setButtonActive(false) }} />
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-sm text-secondary font-semibold'>{tx('profile.skills', 'Competences')}</span>
                <div className="flex flex-wrap gap-2 max-w-xs">
                  {selectedCategorie.map((competence) => (
                    <div key={competence} className="badge badge-secondary mb-2">
                      {competence}
                      <button
                        type="button"
                        onClick={() => removeCategorie(competence)}
                        className="ml-1 hover:text-error"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
                <select title={tx('profile.skills', 'Competences')} onChange={selectHandleChange} className="select select-secondary w-xs">
                  <option value="" disabled selected>
                    {tx('profile.addSkill', '-- Ajouter une competence --')}
                  </option>
                  {listCateg
                    .filter((c) => !selectedCategorie.includes(c.libelle))
                    .map((c) => (
                      c.active && <option key={c.id} value={c.libelle}>{c.libelle}</option>
                    ))}
                </select>
              </div>
            </div>



            <button disabled={buttonActive} type='submit' className='btn btn-secondary shadow-lg md:mt-2'>{tx('profile.saveChanges', 'Enregistrer les modifications')}</button>
          </form>

        </div>

        {/**========================================================================= */}
      </div>
    </>
  )
}

export default PageProfil