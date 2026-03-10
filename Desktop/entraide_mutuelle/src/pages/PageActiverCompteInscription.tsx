
const PageActiverCompteInscription = () => {
  return (
    <>
      <div className="h-screen p-7 flex justify-center items-start">
        <div className="flex flex-col items-center justify-center p-5 bg-base-100 rounded-2xl shadow md:w-lg md:mt-5">
          <div className="flex flex-col items-center mb-9">
            <img src="/essitechcourt.png" alt="logo-essitech" className="w-16" />
            <h1 className="text-2xl font-semibold text-secondary">Entraide Mutuelle</h1>
          </div>

          <span className="w-full border md:text-lg text-accent text-center font-semibold p-3 bg-accent/20 mb-3">
            Vous devez vérifier votre boite mail pour activer votre compte
          </span>
          <p className="text-sm md:text-lg text-center">
            Un mail avec des instructions à suivre a été envoyé à votre adresse mail.
          </p>

          {/* <div className="text-sm flex items-center gap-1 mt-3">
            Vous n'avez pas reçu de mail?<span className="link-secondary underline cursor-pointer"> Renvoyer un mail</span>
          </div> */}
        </div>
      </div>
    </>
  )
}

export default PageActiverCompteInscription