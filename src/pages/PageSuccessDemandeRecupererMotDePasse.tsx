
const PageSuccessDemandeRecupererMotDePasse = () => {
  return (
    <>
      <div className="h-screen p-7 flex justify-center items-start">
        <div className="flex flex-col items-center justify-center p-5 bg-base-100 rounded-2xl shadow md:w-lg md:mt-5">
          <div className="flex flex-col items-center mb-9">
            <img src="/essitechcourt.png" alt="logo-essitech" className="w-16" />
            <h1 className="text-2xl font-semibold text-secondary">Entraide Mutuelle</h1>
          </div>

          <span className="w-full border md:text-lg text-accent text-center font-semibold p-3 bg-accent/20 mb-3">
            Le mail de vérification a été envoyé à votre adresse
          </span>

          <p className='text-center text-sm md:text-base'>Veuillez vérifier votre boite mail <br className='md:hidden'/>et suivre nos indications.</p>
        </div>
      </div>
    </>
  )
}

export default PageSuccessDemandeRecupererMotDePasse