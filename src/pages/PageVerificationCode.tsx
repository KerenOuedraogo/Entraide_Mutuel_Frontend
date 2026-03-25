import React, { useState } from "react";
import { useVerifyUserCode } from "../hooks/useUtilisateurs";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const PageVerificationCode = () => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().length !== 6) {
      setError("Le code PIN doit contenir 6 chiffres.");
      return;
    }
    setError("");
    setIsSubmitting(true);
    verifyUserCode(code)
  };
  const {verifyUserCode, userEmailResponse, errorVerifyUserCode, errorMessVerifyUserCode} = useVerifyUserCode()

  if(userEmailResponse){
    sessionStorage.setItem("emailRecuperation", userEmailResponse)
  }

  const navigate = useNavigate()

  React.useEffect(()=>{
    if (userEmailResponse) {
      toast.success("Code reçu avec succès")
      navigate("/nouveau-mot-de-passe")
    }
    if (errorVerifyUserCode) {
      setIsSubmitting(false);
      toast.error("Une erreur est survenue, veuillez réessayer...")
    }
    if (errorMessVerifyUserCode) {
      setIsSubmitting(false);
      toast.error(errorMessVerifyUserCode)
    }
  }, [userEmailResponse, navigate, errorVerifyUserCode, errorMessVerifyUserCode])


  return (
    <>
      <div className="h-screen p-7 flex justify-center items-start">
        <div className="flex flex-col items-center justify-center p-5 bg-base-100 rounded-2xl shadow md:w-lg md:mt-5">
          <div className="flex flex-col items-center mb-9">
            <img src="/essitechcourt.png" alt="logo-essitech" className="w-16" />
            <h1 className="text-2xl font-semibold text-secondary">Entraide Mutuelle</h1>
          </div>

          <span className="w-full border md:text-lg text-accent text-center font-semibold p-3 bg-accent/20 mb-3">
            Entrez le code PIN reçu par mail
          </span>

          <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-4">
            <input
              type="text"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Ex: 123456"
              className="input input-bordered w-full text-center text-lg tracking-widest"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="btn btn-secondary w-full" disabled={isSubmitting}>
              {isSubmitting ? "Vérification..." : "Vérifier le code"}
            </button>
          </form>

          <p className="text-sm text-center mt-5 text-gray-500">
            Si vous n'avez pas reçu le code, vérifiez vos spams ou <br />
            {/*Ici au click sur le lien je rappelle le endpoint de demande de récupération de mot de passe qui envoie le mail*/}
            <a href="#" className="text-secondary underline" onClick={()=>{}}>Cliquez ici pour renvoyer le mail</a>.
          </p>
        </div>
      </div>
    </>
  );
};

export default PageVerificationCode