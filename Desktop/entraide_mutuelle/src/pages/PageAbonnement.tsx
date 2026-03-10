import { formatDate } from '../components/fonctionsUtilitaires';
import Menu from '../components/Menu'
import { useSuscriptionDetails } from '../hooks/useAbonnement'

const PageAbonnement = () => {

  const { detailSubscription } = useSuscriptionDetails();
  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth z-0">
        <Menu />
        <div className='mt-28 md:pl-25'>
          {
            detailSubscription.isactive === false ?
              <div>
                <h1 className='text-xl md:text-4xl font-bold text-center mb-4 md:mt-5'>Nos plans d'abonnement</h1>
                <h2 className='text-sm md:text-base text-center'>Vous ne vous êtes pas encore abonné(e). <br /> Abonnez-vous en choisissant votre plan d'abonnement.</h2>
                <div className='flex flex-col lg:flex-row justify-center md:justify-around items-center gap-5 mt-7'>
                  <div className="card max-w-96 bg-base-100 shadow-sm">
                    <div className="card-body">
                      <span className="badge badge-xs badge-success"> </span>
                      <div className="flex justify-between">
                        <h2 className="text-xl md:text-3xl font-bold">Libre</h2>
                        <span className="text-lg md:text-xl">0 Yennenga/mo</span>
                      </div>
                      <ul className="mt-6 flex flex-col gap-2 text-xs">
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Hanc regionem praestitutis celebritati diebus</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Quanta autem vis amicitiae sit, ex hoc intellegi</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Et quia Mesopotamiae tractus omnes crebro</span>
                        </li>
                        <li className="opacity-50">
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span className="line-through">Ideo urbs venerabilis post superbas efferatarum</span>
                        </li>
                        <li className="opacity-50">
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span className="line-through">Quod si rectum statuerimus vel concedere amicis</span>
                        </li>
                        <li className="opacity-50">
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span className="line-through">Accedebant enim eius asperitati, ubi inminuta vel</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <button className="btn btn-sm md:btn-md btn-primary btn-block " disabled>Actif</button>
                      </div>
                    </div>
                  </div>

                  <div className="card max-w-96 bg-base-100 shadow-sm">
                    <div className="card-body">
                      <span className="badge badge-xs badge-warning">Populaire</span>
                      <div className="flex justify-between">
                        <h2 className="text-xl md:text-3xl font-bold">Standard</h2>
                        <span className="text-lg md:text-xl">9 Yennenga/mo</span>
                      </div>
                      <ul className="mt-6 flex flex-col gap-2 text-xs">
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Hanc regionem praestitutis celebritati diebus</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Quanta autem vis amicitiae sit, ex hoc intellegi</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Et quia Mesopotamiae tractus omnes crebro</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Ideo urbs venerabilis post superbas efferatarum</span>
                        </li>
                        <li className="opacity-50">
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span className="line-through">Quod si rectum statuerimus vel concedere amicis</span>
                        </li>
                        <li className="opacity-50">
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span className="line-through">Accedebant enim eius asperitati, ubi inminuta vel</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <button className="btn btn-sm md:btn-md btn-primary btn-block">Souscrire</button>
                      </div>
                    </div>
                  </div>

                  <div className="card max-w-96 bg-base-100 shadow-sm">
                    <div className="card-body">
                      <span className="badge badge-xs badge-warning">Meilleur Prix</span>
                      <div className="flex justify-between">
                        <h2 className="text-xl md:text-3xl font-bold">Premium</h2>
                        <span className="text-lg md:text-xl">12 Yennenga/mo</span>
                      </div>
                      <ul className="mt-6 flex flex-col gap-2 text-xs">
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Hanc regionem praestitutis celebritati diebus</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Quanta autem vis amicitiae sit, ex hoc intellegi</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Et quia Mesopotamiae tractus omnes crebro</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span>Ideo urbs venerabilis post superbas efferatarum</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span className="">Quod si rectum statuerimus vel concedere amicis</span>
                        </li>
                        <li>
                          <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          <span className="">Accedebant enim eius asperitati, ubi inminuta vel</span>
                        </li>
                      </ul>
                      <div className="mt-6">
                        <button className="btn btn-sm md:btn-md btn-primary btn-block">Souscrire</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              : <div>
                <h1 className='text-xl md:text-3xl font-semibold'>Mon abonnement</h1>
                <div className='mt-5 p-3 md:px-12 py-5 space-y-2 bg-base-100 rounded-2xl shadow-md outline-2 outline-offset-4 outline-secondary'>
                  <div className='flex justify-between items-center border-b-2 border-secondary py-3'>
                    <span className='md:text-lg font-medium'>Etat</span>
                    <span className='badge badge-secondary font-semibold'>{detailSubscription.isactive ? "Actif" : "Non actif"}</span>
                  </div>
                  <div className='flex justify-between items-center border-b-2 border-secondary pb-3'>
                    <span className='md:text-lg font-medium'>Durée</span>
                    <span className='font-medium'>{detailSubscription.duree}</span>
                  </div>
                  <div className='flex justify-between items-center pb-3'>
                    <span className='md:text-lg font-medium'>Date Expiration</span>
                    <span className='font-medium'>{formatDate(detailSubscription.finAbonnement)}</span>
                  </div>
                </div>
              </div>

          }





        </div>
      </div>
    </>
  )
}

export default PageAbonnement