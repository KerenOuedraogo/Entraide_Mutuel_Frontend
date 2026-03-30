import React, { useState } from 'react'
import Menu from '../components/Menu'
import {
  useAskResetWalletPassword,
  useChangePassword,
  useResetWalletPassword,
  useVerifyWalletResetCode,
} from '../hooks/usePortefeuille'
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

type WalletPasswordForm = {
  ancienComptePassword: string;
  nouveauComptePassword: string;
  confirmNouveauPassword: string;
}

const PageModifierMotDePassePortefeuille = () => {

  const [formData, setformData]= useState({
    "ancienComptePassword": '',
    "nouveauComptePassword": '',
    "confirmNouveauPassword": ''
  })
  const [isFirstSetup, setIsFirstSetup] = useState(false);
  const [resetChannel, setResetChannel] = useState<'EMAIL' | 'SMS'>('EMAIL');
  const [resetContact, setResetContact] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [resetAccessToken, setResetAccessToken] = useState<string | null>(null);
  const [forgotFormData, setForgotFormData] = useState({
    nouveauComptePassword: '',
    confirmNouveauPassword: '',
  });

  const {changePassword, successChangePassword, errorChangePassword} = useChangePassword();
  const {
    askResetWalletPassword,
    successAskResetWalletPassword,
    errorMessAskResetWalletPassword,
    loadingAskResetWalletPassword,
  } = useAskResetWalletPassword();
  const {
    verifyWalletResetCode,
    walletResetAccess,
    errorMessVerifyWalletResetCode,
    loadingVerifyWalletResetCode,
  } = useVerifyWalletResetCode();
  const {
    resetWalletPassword,
    successResetWalletPassword,
    errorResetWalletPassword,
    loadingResetWalletPassword,
  } = useResetWalletPassword();

  const {register, handleSubmit, formState:{errors}} = useForm<WalletPasswordForm>();

  const onSubmit=() =>{
    if (!isFirstSetup && !formData.ancienComptePassword) {
      return;
    }

    if (formData.nouveauComptePassword.length < 4) {
      return;
    }

    if (formData.nouveauComptePassword !== formData.confirmNouveauPassword) {
      return;
    }

    changePassword({
      ancienComptePassword: isFirstSetup ? '' : formData.ancienComptePassword,
      nouveauComptePassword: formData.nouveauComptePassword,
      confirmNouveauPassword: formData.confirmNouveauPassword,
    });
  }

  React.useEffect(() => {
    if (successAskResetWalletPassword) {
      toast.success('Code de reinitialisation envoye avec succes');
    }
    if (errorMessAskResetWalletPassword) {
      toast.error(errorMessAskResetWalletPassword);
    }
  }, [successAskResetWalletPassword, errorMessAskResetWalletPassword]);

  React.useEffect(() => {
    if (walletResetAccess) {
      setResetAccessToken(walletResetAccess);
      toast.success('Code verifie. Vous pouvez definir un nouveau mot de passe.');
    }
    if (errorMessVerifyWalletResetCode) {
      toast.error(errorMessVerifyWalletResetCode);
    }
  }, [walletResetAccess, errorMessVerifyWalletResetCode]);

  React.useEffect(() => {
    if (successResetWalletPassword) {
      // Nettoyer le cache du mot de passe portefeuille après réinitialisation
      sessionStorage.removeItem("passwordVerifiedYennenga");
      sessionStorage.removeItem("realPasswordYennenga");
      sessionStorage.removeItem("soldeYennenga");
      toast.success(successResetWalletPassword || 'Mot de passe portefeuille reinitialise avec succes');
      setResetCode('');
      setResetAccessToken(null);
      setForgotFormData({ nouveauComptePassword: '', confirmNouveauPassword: '' });
      (document.getElementById('forgot_wallet_password_modal') as HTMLDialogElement).close();
    }
    if (errorResetWalletPassword) {
      toast.error(errorResetWalletPassword);
    }
  }, [successResetWalletPassword, errorResetWalletPassword]);

  const handleAskResetWalletPassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (resetChannel === 'EMAIL' && !resetContact.includes('@')) {
      toast.error('Veuillez entrer une adresse email valide');
      return;
    }

    if (resetChannel === 'SMS' && resetContact.replace(/\s+/g, '').length < 8) {
      toast.error('Veuillez entrer un numero de telephone valide');
      return;
    }

    askResetWalletPassword({
      channel: resetChannel,
      canal: resetChannel,
      email: resetChannel === 'EMAIL' ? resetContact : null,
      telephone: resetChannel === 'SMS' ? resetContact : null,
    });
  };

  const handleVerifyResetCode = (e: React.FormEvent) => {
    e.preventDefault();

    if (resetCode.trim().length !== 6) {
      toast.error('Le code de verification doit contenir 6 chiffres');
      return;
    }

    verifyWalletResetCode(resetCode);
  };

  const handleResetWalletPassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (!resetAccessToken) {
      toast.error('Veuillez verifier le code avant de reinitialiser le mot de passe');
      return;
    }

    if (forgotFormData.nouveauComptePassword.length < 4) {
      toast.error('Le nouveau mot de passe doit contenir au moins 4 caracteres');
      return;
    }

    if (forgotFormData.nouveauComptePassword !== forgotFormData.confirmNouveauPassword) {
      toast.error('Les deux mots de passe ne correspondent pas');
      return;
    }

    resetWalletPassword({
      resetAccess: resetAccessToken,
      access: resetAccessToken,
      codePin: resetCode,
      nouveauComptePassword: forgotFormData.nouveauComptePassword,
      confirmNouveauPassword: forgotFormData.confirmNouveauPassword,
    });
  };

  return (
    <>
      <div className='h-screen overflow-scroll p-5 flex flex-col  gap-4 relative top-0 bottom-0'>
        {/**================================== Menu ===================================== */}
        <Menu />

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**===================================== BODY ================================== */}
        <div className='mt-28 md:pl-46 md:pr-28'>
          {successChangePassword && <div className='border p-3 rounded-2xl bg-success/20 text-success text-sm font-semibold mb-4'>{successChangePassword}</div>}
          {errorChangePassword && <div className='border p-3 rounded-2xl bg-error/20 text-error text-sm font-semibold mb-4'>Une erreur est survenue lors de la modification du mot de passe de votre portefeuille Yennenga, veuillez réessayer plus tard.</div>}

          <h1 className='text-2xl md:text-3xl text-center jus font-bold md:mt-5'>Modifier le mot de passe <br />de mon portefeuille</h1>
          <div className='mt-4 flex justify-center'>
            <label className='label cursor-pointer gap-3'>
              <span className='label-text text-sm font-semibold'>Premiere configuration du mot de passe portefeuille</span>
              <input type='checkbox' className='checkbox checkbox-secondary checkbox-sm' checked={isFirstSetup} onChange={(e) => setIsFirstSetup(e.target.checked)} />
            </label>
          </div>
          <form className='flex flex-col items-center gap-7 mt-7 md:mt-12 md:space-y-7' onSubmit={handleSubmit(onSubmit)}>
            {!isFirstSetup && (
            <div className='flex flex-col jus gap-1'>
              <span className='text-sm text-secondary font-semibold'>Ancien mot de passe <span className='text-accent'>*</span></span>
              <input type="password" {...register("ancienComptePassword",{required:!isFirstSetup ? "Ce champs est requis" : false, minLength:{value:4, message:"Mot de passe de 4 caracteres"}})} maxLength={6} placeholder='Entrez votre ancien mot de passe' onChange={(e)=> setformData({...formData, ancienComptePassword: e.target.value})} className='input w-xs md:w-md h-12 input-secondary shadow-lg md:text-lg font-semibold' />
              {errors.ancienComptePassword&& <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.ancienComptePassword.message}</div>}
              <button
                type='button'
                className='btn btn-link btn-xs justify-start px-0 text-secondary'
                onClick={() => (document.getElementById('forgot_wallet_password_modal') as HTMLDialogElement).showModal()}
              >
                Ancien mot de passe oublie ?
              </button>
            </div>
            )}
            <div className='flex flex-col gap-1'>
              <span className='text-sm text-secondary font-semibold'>Nouveau mot de passe <span className='text-accent'>*</span></span>
              <input type="password" {...register("nouveauComptePassword",{required:"Ce champs est requis", minLength:{value:4, message:"Mot de passe de 4 caracteres"}})} maxLength={6} placeholder='Entrez le nouveau mot de passe' onChange={(e)=>setformData({...formData, nouveauComptePassword: e.target.value})} className='input w-xs md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' />
              {errors.nouveauComptePassword && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.nouveauComptePassword.message}</div>}
            </div>
            <div className='flex flex-col gap-1'>
              <span className='text-sm text-secondary font-semibold'>Confirmer nouveau mot de passe <span className='text-accent'>*</span></span>
              <input type="password" {...register("confirmNouveauPassword",{required:"Ce champs est requis", minLength:{value:4, message:"Mot de passe de 4 caracteres"}})} maxLength={6} placeholder='Entrez de nouveau le nouveau mot de passe' onChange={(e)=>setformData({...formData, confirmNouveauPassword: e.target.value})} className='input w-xs md:w-md h-12 input-secondary md:text-lg font-semibold shadow-lg' />
              {errors.confirmNouveauPassword && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.confirmNouveauPassword.message}</div>}
            </div>
            {formData.nouveauComptePassword !== formData.confirmNouveauPassword && formData.confirmNouveauPassword.length > 0 && (
              <div className='h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border'>Les deux mots de passe ne correspondent pas.</div>
            )}
            <button type='submit' className='btn btn-secondary shadow-lg md:mt-2'>Enregistrer</button>
          </form>
        </div>
        {/**============================================================================= */}

        <dialog id='forgot_wallet_password_modal' className='modal modal-bottom sm:modal-middle'>
          <div className='modal-box max-w-2xl'>
            <h3 className='font-bold text-lg'>Reinitialisation du mot de passe portefeuille</h3>
            <p className='text-sm mt-1'>
              Choisissez un canal de verification (Email ou SMS), recevez un code, puis definissez votre nouveau mot de passe.
            </p>

            <div className='divider my-3'>Etape 1</div>
            <form onSubmit={handleAskResetWalletPassword} className='space-y-3'>
              <div className='flex gap-5'>
                <label className='label cursor-pointer gap-2'>
                  <input
                    type='radio'
                    name='reset-channel'
                    className='radio radio-secondary radio-sm'
                    checked={resetChannel === 'EMAIL'}
                    onChange={() => setResetChannel('EMAIL')}
                  />
                  <span>Email</span>
                </label>
                <label className='label cursor-pointer gap-2'>
                  <input
                    type='radio'
                    name='reset-channel'
                    className='radio radio-secondary radio-sm'
                    checked={resetChannel === 'SMS'}
                    onChange={() => setResetChannel('SMS')}
                  />
                  <span>SMS</span>
                </label>
              </div>

              <input
                type={resetChannel === 'EMAIL' ? 'email' : 'tel'}
                className='input input-secondary w-full'
                placeholder={resetChannel === 'EMAIL' ? 'Entrez votre email' : 'Entrez votre numero de telephone'}
                value={resetContact}
                onChange={(e) => setResetContact(e.target.value)}
                required
              />

              <button type='submit' className='btn btn-secondary btn-sm' disabled={loadingAskResetWalletPassword}>
                {loadingAskResetWalletPassword ? 'Envoi en cours...' : 'Envoyer le code'}
              </button>
            </form>

            <div className='divider my-3'>Etape 2</div>
            <form onSubmit={handleVerifyResetCode} className='space-y-3'>
              <input
                type='text'
                maxLength={6}
                className='input input-secondary w-full'
                placeholder='Entrez le code de verification (6 chiffres)'
                value={resetCode}
                onChange={(e) => setResetCode(e.target.value)}
                required
              />
              <button type='submit' className='btn btn-outline btn-sm' disabled={loadingVerifyWalletResetCode}>
                {loadingVerifyWalletResetCode ? 'Verification...' : 'Verifier le code'}
              </button>
            </form>

            <div className='divider my-3'>Etape 3</div>
            <form onSubmit={handleResetWalletPassword} className='space-y-3'>
              <input
                type='password'
                maxLength={6}
                className='input input-secondary w-full'
                placeholder='Nouveau mot de passe portefeuille'
                value={forgotFormData.nouveauComptePassword}
                onChange={(e) => setForgotFormData({ ...forgotFormData, nouveauComptePassword: e.target.value })}
                required
              />
              <input
                type='password'
                maxLength={6}
                className='input input-secondary w-full'
                placeholder='Confirmez le nouveau mot de passe'
                value={forgotFormData.confirmNouveauPassword}
                onChange={(e) => setForgotFormData({ ...forgotFormData, confirmNouveauPassword: e.target.value })}
                required
              />
              <div className='modal-action'>
                <button type='submit' className='btn btn-secondary' disabled={loadingResetWalletPassword || !resetAccessToken}>
                  {loadingResetWalletPassword ? 'Reinitialisation...' : 'Reinitialiser le mot de passe'}
                </button>
                <button
                  type='button'
                  className='btn'
                  onClick={() => {
                    setResetCode('');
                    setResetAccessToken(null);
                    setForgotFormData({ nouveauComptePassword: '', confirmNouveauPassword: '' });
                    (document.getElementById('forgot_wallet_password_modal') as HTMLDialogElement).close();
                  }}
                >
                  Fermer
                </button>
              </div>
            </form>
          </div>
        </dialog>

      </div>
    </>
  )
}

export default PageModifierMotDePassePortefeuille