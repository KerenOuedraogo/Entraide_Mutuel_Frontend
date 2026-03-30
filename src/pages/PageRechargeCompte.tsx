import { EqualApproximately } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext';
import Menu from '../components/Menu';
import { useRechargeCompte, useVerifyWalletPassword } from '../hooks/usePortefeuille';
import { useGetYennenga } from '../hooks/useYennenga';
import React, { useState } from 'react';
import CourbeYennenga from '../components/CourbeYennenga';
import toast from 'react-hot-toast';

const PageRechargeCompte = () => {

  const [formDataMontant, setFormDataMontant] = useState({
    "montant" : 0
  });
  const [walletPassword, setWalletPassword] = useState('');

  const { valeurYennenga } = useGetYennenga();

  const { rechargeCompte, successRecharge, errorRecharge, loadingRecharge } = useRechargeCompte();
  const {
    verifyWalletPassword,
    loadingVerifyWalletPassword,
    errorVerifyWalletPassword,
  } = useVerifyWalletPassword();

  const navigate = useNavigate();

  React.useEffect(()=>{
    if (successRecharge){
      toast.success("Votre recharge a été effectuée avec succès")
      navigate("/portefeuille")
    }
    if (errorRecharge){
      toast.error("Votre recharge n'a pas pu être effectuée")
    }
  },[successRecharge, errorRecharge, navigate])

  const handleRechargeWithPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formDataMontant.montant <= 0) {
      toast.error('Veuillez entrer un montant valide');
      return;
    }

    if (walletPassword.length < 4 || walletPassword.length > 6) {
      toast.error('Le mot de passe portefeuille doit contenir entre 4 et 6 chiffres');
      return;
    }

    const isValidPassword = await verifyWalletPassword(walletPassword);

    if (!isValidPassword) {
      toast.error(errorVerifyWalletPassword || 'Mot de passe portefeuille incorrect');
      return;
    }

    rechargeCompte(formDataMontant.montant);
    setWalletPassword('');
    (document.getElementById('validation_password_recharge') as HTMLDialogElement).close();
  };

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <Menu />

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**============================== BODY ============================== */}
        <div className='mt-30 md:pl-46 md:pr-28'>
          {successRecharge &&
            <div role="alert" className="alert alert-success alert-soft mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Votre recharge a bien été prise en compte!</span>
            </div>
          }
          <div className='flex items-center gap-1 mb-5'>
          <h1 className='text-2xl md:text-3xl font-semibold'>Recharge Yennenga</h1>
          <span className='flex items-center text-lg'>(1 Yennenga <EqualApproximately/> {valeurYennenga} Fcfa)</span>
          </div>

          <div className='flex flex-col gap-1'>
            <span className='text-sm text-secondary font-semibold'>Montant en Yennenga</span>
            <input type="text" placeholder='Entrer le montant de la recharge' className='input w-xs md:w-full h-20 input-secondary md:text-lg font-semibold shadow-lg z-0' onChange={(e) => setFormDataMontant({...formDataMontant, montant: Number(e.target.value)})} />
            <span className='flex items-center text-sm md:text-base font-semibold'><EqualApproximately /> {formDataMontant.montant * valeurYennenga} FCFA</span>
            <div className='flex flex-col md:flex-row md:justify-between md:items-center mt-3'>
              <button className='btn btn-sm md:btn-md btn-secondary shadow-lg w-52 mt-2' onClick={() => (document.getElementById("confirme_recharge")as HTMLDialogElement).showModal()} disabled={loadingRecharge}>Recharger</button>
              <div className='btn btn-link text-secondary justify-start mt-4 md:mt-0 -ml-3 md:-ml-0 text-xs md:text-sm' onClick={()=> (document.getElementById("courbe-yennenga")as HTMLDialogElement).showModal()}>Consulter le cours du Yennenga</div>
            </div>
          </div>

          <dialog id={"confirme_recharge"} className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
              <h3 className="font-bold text-lg text-center">Confirmation de la recharge</h3>
              <p className="py-4 text-justify">Confirmer votre recharge de {formDataMontant.montant} Yennenga au prix de {formDataMontant.montant * valeurYennenga} FCFA. </p>
              <div className="modal-action">

                <form method="dialog" className='flex justify-center gap-9 w-full'>
                  <button
                    className='btn btn-secondary'
                    type='button'
                    onClick={() => {
                      (document.getElementById('confirme_recharge') as HTMLDialogElement).close();
                      (document.getElementById('validation_password_recharge') as HTMLDialogElement).showModal();
                    }}
                    disabled={formDataMontant.montant <= 0}
                  >
                    Continuer
                  </button>
                  {/* if there is a button in form, it will close the modal */}
                  <button className="btn">Annuler</button>
                </form>
              </div>
            </div>
          </dialog>

          <dialog id={'validation_password_recharge'} className='modal modal-bottom sm:modal-middle'>
            <div className='modal-box'>
              <h3 className='font-bold text-lg text-center'>Validation de la recharge</h3>
              <p className='py-4 text-justify'>
                Entrez le mot de passe de votre compte Yennenga pour confirmer cette recharge.
              </p>
              <form onSubmit={handleRechargeWithPassword} className='space-y-3'>
                <input
                  type='password'
                  value={walletPassword}
                  onChange={(e) => setWalletPassword(e.target.value)}
                  inputMode='numeric'
                  maxLength={6}
                  minLength={4}
                  placeholder='Mot de passe portefeuille'
                  className='input input-secondary w-full'
                  required
                />
                <div className='modal-action'>
                  <button className='btn btn-secondary' type='submit' disabled={loadingRecharge || loadingVerifyWalletPassword}>
                    {loadingVerifyWalletPassword ? 'Verification...' : 'Confirmer la recharge'}
                  </button>
                  <button
                    className='btn'
                    type='button'
                    onClick={() => {
                      setWalletPassword('');
                      (document.getElementById('validation_password_recharge') as HTMLDialogElement).close();
                    }}
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </dialog>

          <dialog id={"courbe-yennenga"} className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
              <div className="modal-action flex flex-col">
                <h1 className='text-2xl font-semibold'>Cours du Yennenga</h1>
                <CourbeYennenga/>
                <form method="dialog" className='flex justify-end gap-9 w-full'>
                  <button className="btn">Fermer</button>
                </form>
              </div>
            </div>
          </dialog>

        </div>
        {/**================================================================== */}

      </div>
    </>
  )
}

export default PageRechargeCompte