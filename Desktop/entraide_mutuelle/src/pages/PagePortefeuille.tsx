import { EqualApproximately } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from '../components/Menu';
import { useGetSolde } from '../hooks/usePortefeuille';
import { useGetYennenga } from '../hooks/useYennenga';
import CourbeYennenga from '../components/CourbeYennenga';
import toast from "react-hot-toast";

const PagePortefeuille = () => {
  const [password, setPassword] = useState("");
  const [submittedPassword, setSubmittedPassword] = useState<string | null>(
    sessionStorage.getItem("passwordVerifiedYennenga") === "true"
      ? sessionStorage.getItem("realPasswordYennenga")
      : null
  );

  const { solde, errorGetSolde, errorMessageGetSolde } = useGetSolde(submittedPassword);
  const { valeurYennenga } = useGetYennenga();

  const username = sessionStorage.getItem("username");
  const id = sessionStorage.getItem("userId");

  const isPasswordVerified = sessionStorage.getItem("passwordVerifiedYennenga") === "true";

  // Sauvegarder le solde si valide
  useEffect(() => {
    if (solde !== null && solde !== undefined) {
      sessionStorage.setItem("soldeYennenga", String(solde));
    }
  }, [solde]);

  // Gérer le succès ou l’échec après soumission du mot de passe
  useEffect(() => {
    if (submittedPassword) {
      if (!errorGetSolde && solde !== null && solde !== undefined) {
        sessionStorage.setItem("realPasswordYennenga", submittedPassword);
        sessionStorage.setItem("passwordVerifiedYennenga", "true");
      }

      if (errorGetSolde) {
        toast.error("Mot de passe incorrect ou erreur réseau", { duration: 3000 });
        sessionStorage.setItem("passwordVerifiedYennenga", "false");
        sessionStorage.removeItem("realPasswordYennenga");
        setSubmittedPassword(null);
      }
    }
  }, [submittedPassword, solde, errorGetSolde]);

  const handleSubmitPassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error("Mot de passe invalide");
      return;
    }

    setSubmittedPassword(password);
    (document.getElementById("modal_input_password") as HTMLDialogElement)?.close();
  };

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <Menu />

      <div className='md:pl-30 mt-28'>
        <h1 className='text-3xl font-bold mb-7'>Portefeuille</h1>

        {errorMessageGetSolde && (
          <div className='rounded-field bg-error/40 p-3 mb-3 text-sm font-semibold text-error'>
            {errorMessageGetSolde}
          </div>
        )}

        <div className='space-y-7 py-7 px-5 bg-base-100 rounded-2xl shadow-xl h-2/3'>
          <div className='md:flex md:justify-between md:px-5 text-sm md:text-base'>
            <div>
              <span>Identifiant de compte : </span>
              <span className='font-bold text-secondary'>{id}</span>
            </div>
            <div>
              <span>Nom d'utilisateur : </span>
              <span className='font-bold text-secondary'>{username}</span>
            </div>
          </div>

          <div className='space-y-5 md:space-y-9 md:px-5 flex flex-col'>
            <h2 className='text-2xl md:text-4xl font-mono'>Solde</h2>
            <div>
              <span className='text-7xl md:text-9xl font-bold'>
                {isPasswordVerified && solde !== null ? solde : "****"}
              </span>
              <span className='text-3xl md:text-5xl'> Yennenga</span>
            </div>

            {!isPasswordVerified && (
              <button
                className='btn btn-sm md:btn-md btn-secondary'
                onClick={() =>
                  (document.getElementById("modal_input_password") as HTMLDialogElement).showModal()
                }>
                Obtenir mon solde
              </button>
            )}

            <div className='w-full flex flex-col md:flex-row justify-between md:items-center gap-2'>
              <Link to="/recharge-yennenga" className='btn btn-sm md:btn-md btn-secondary'>
                Recharger mon compte
              </Link>
              <Link to="/modifier-mot-de-passe-compte-yennenga" className='btn btn-sm md:btn-md btn-secondary'>
                Modifier mot de passe
              </Link>
            </div>
          </div>
        </div>

        <div className='flex justify-between items-center mt-7 py-3 px-5 bg-base-100 rounded-2xl shadow-xl'>
          <div className='flex items-center md:px-5'>
            <span className='md:text-2xl'>1 Yennenga</span>
            <EqualApproximately className='md:size-7' />
            <span className='md:text-2xl'>{valeurYennenga} Fcfa</span>
          </div>
          <button
            className='btn btn-sm md:btn-md btn-link text-secondary'
            onClick={() => (document.getElementById("courbe-yennenga") as HTMLDialogElement).showModal()}>
            Voir le cours
          </button>
        </div>
      </div>

      {/* Modal mot de passe */}
      <dialog id="modal_input_password" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Obtenir mon solde</h3>
          <p className="pt-4">Veuillez entrer le mot de passe de votre compte Yennenga</p>
          <div className="modal-action flex flex-col">
            <form onSubmit={handleSubmitPassword} className='space-y-3'>
              <input
                type="password"
                placeholder='Mot de passe'
                maxLength={6}
                inputMode='numeric'
                className='input input-lg input-secondary w-full'
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className='space-x-3 flex justify-end'>
                <button type='submit' className="btn btn-secondary">Ok</button>
                <button type="button" className="btn" onClick={() => (document.getElementById("modal_input_password") as HTMLDialogElement).close()}>Annuler</button>
              </div>
            </form>
          </div>
        </div>
      </dialog>

      {/* Modal cours Yennenga */}
      <dialog id="courbe-yennenga" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <div className="modal-action flex flex-col">
            <h1 className='text-2xl font-semibold'>Cours du Yennenga</h1>
            <CourbeYennenga />
            <form method="dialog" className='flex justify-end gap-9 w-full'>
              <button className="btn">Fermer</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default PagePortefeuille;
