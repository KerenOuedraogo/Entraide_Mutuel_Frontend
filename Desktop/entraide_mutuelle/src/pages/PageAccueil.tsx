import { useMemo, useRef } from 'react'
import { ArrowBigDown, ArrowBigRight, ArrowBigUp, BriefcaseBusiness, Car, ChevronLeft, ChevronRight, GraduationCap, HandHeart, Laptop2, Sparkles, UtensilsCrossed, Wrench } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useListCategorieRandom } from '../hooks/useCategories'
import { useListServDemande, useListServPropose, useListServRendu } from '../hooks/useServices'
import Menu from '../components/Menu'


const PageAccueil = () => {

  const { randomCateg } = useListCategorieRandom();

  const { servRendus } = useListServRendu();
  const { servDemandes } = useListServDemande();
  const { servProposes } = useListServPropose();

  const navigate = useNavigate();
  const spotlightRef = useRef<HTMLDivElement>(null);

  const featuredCategories = useMemo(
    () => randomCateg.filter((categorie) => categorie.active),
    [randomCateg]
  );


  const getServiceIcon = (label: string) => {
    const normalized = String(label || '').toLowerCase();
    if (normalized.includes('plomb') || normalized.includes('robinet') || normalized.includes('repar')) return Wrench;
    if (normalized.includes('cours') || normalized.includes('formation') || normalized.includes('education')) return GraduationCap;
    if (normalized.includes('cuisine') || normalized.includes('restauration') || normalized.includes('repas')) return UtensilsCrossed;
    if (normalized.includes('informat') || normalized.includes('develop') || normalized.includes('web')) return Laptop2;
    if (normalized.includes('transport') || normalized.includes('voiture') || normalized.includes('taxi')) return Car;
    if (normalized.includes('sante') || normalized.includes('aide') || normalized.includes('soin')) return HandHeart;
    return BriefcaseBusiness;
  };

  const scrollHorizontally = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (!ref.current) return;
    const amount = Math.max(260, Math.floor(ref.current.clientWidth * 0.75));
    ref.current.scrollBy({
      left: direction === 'right' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <Menu />

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}


        {/**================================== BODY ================================= */}
        <div className='pt-25 md:pl-25'>
          <div className='mb-5 rounded-3xl p-5 md:p-7 text-base-100 bg-linear-to-r from-blue-700 via-cyan-600 to-teal-500 shadow-xl border border-cyan-300/30'>
            <p className='uppercase tracking-wide text-xs md:text-sm font-semibold opacity-90'>Bienvenue sur Entraide Mutuelle</p>
            <h2 className='text-2xl md:text-4xl font-extrabold mt-1'>Partagez vos competences, gagnez du Yennenga, avancez ensemble.</h2>
            <p className='mt-2 md:mt-3 text-sm md:text-base opacity-95'>
              Retrouvez rapidement les services proposes par la communaute, suivez vos activites et faites grandir votre reseau d'entraide.
            </p>
            <div className='mt-4 flex gap-2'>
              <span className='badge badge-accent animate-pulse'>Collaboratif</span>
              <span className='badge badge-secondary'>Fiable</span>
              <span className='badge badge-success text-base-100'>Actif</span>
            </div>
          </div>

          <div>
            <div className='flex items-center justify-between'>
              <h1 className='text-xl md:text-3xl font-bold'>A la une</h1>
              <div className='flex gap-2'>
                <button
                  type='button'
                  title='Voir les categories precedentes'
                  className='btn btn-sm btn-circle btn-outline'
                  onClick={() => scrollHorizontally(spotlightRef, 'left')}
                >
                  <ChevronLeft className='size-4' />
                </button>
                <button
                  type='button'
                  title='Voir les categories suivantes'
                  className='btn btn-sm btn-circle btn-outline'
                  onClick={() => scrollHorizontally(spotlightRef, 'right')}
                >
                  <ChevronRight className='size-4' />
                </button>
              </div>
            </div>
            <div className='bg-base-100 rounded-2xl shadow-xl flex flex-col gap-3 p-4 border border-secondary/20'>
              <div ref={spotlightRef} className='flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2'>
                {featuredCategories.map((categorie) => {
                  const Icon = getServiceIcon(categorie.libelle);
                  return (
                    <button
                      key={categorie.id}
                      type='button'
                      onClick={() => navigate(`/service/${categorie.libelle}`)}
                      className='snap-start shrink-0 min-w-55 md:min-w-70 rounded-2xl border border-secondary/30 bg-linear-to-br from-base-100 to-blue-50 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'
                    >
                      <div className='flex items-center justify-between'>
                        <Icon className='size-8 text-secondary' />
                        <Sparkles className='size-4 text-secondary/80' />
                      </div>
                      <h1 className='text-base md:text-xl text-secondary font-semibold mt-4'>{categorie.libelle}</h1>
                      <p className='text-xs md:text-sm mt-2 text-gray-600'>Decouvrir les services de cette categorie</p>
                    </button>
                  );
                })}
              </div>
              <Link to="/services" className='w-52'>
                <button className='btn btn-sm md:btn-md btn-secondary rounded-3xl md:w-52'>Tous les services</button>
              </Link>

            </div>
          </div>

          <div className='my-4 flex flex-wrap gap-5 items-center justify-center md:justify-start md:py-4'>
            <Link to="/services-rendus" className='border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 h-fit p-4 bg-base-100 btn btn-ghost flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl'>
              <h3 className='text-lg text-secondary font-semibold'>Services offerts</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{servRendus.length}</span>
                <ArrowBigDown className='size-12 md:size-16' />
              </div>
            </Link>

            <Link to="/services-demandes" className='border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 h-fit p-4 bg-base-100 btn btn-ghost flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl'>
              <h3 className='text-lg text-secondary font-semibold'>Services demandés</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{servDemandes.length}</span>
                <ArrowBigUp className='size-12 md:size-16' />
              </div>
            </Link>

            <Link to="/services-proposes" className='border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 h-fit p-4 bg-base-100 btn btn-ghost flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl'>
              <h3 className='text-lg text-secondary font-semibold '>Services proposés</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{servProposes.length}</span>
                <ArrowBigRight className='size-12 md:size-16' />
              </div>
            </Link>
          </div>

        </div>
        {/**========================================================================= */}
      </div>



    </>

  )
}

export default PageAccueil