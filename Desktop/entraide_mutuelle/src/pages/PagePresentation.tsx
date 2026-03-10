
import { Copyright } from 'lucide-react';
import { Link } from 'react-router-dom'

const PagePresentation = () => {


  const features = [
    {
      title: 'Monnaie virtuelle dédiée',
      description: 'Valorisez votre savoir-faire grâce à une monnaie virtuelle fiable et accessible.',
    },
    {
      title: 'Accès à une communauté engagée',
      description: 'Trouvez des prestations variées offertes par des professionnels compétents.',
    },
    {
      title: 'Transactions sécurisées',
      description: 'Évoluez dans un écosystème sans frais bancaires ni commissions abusives.',
    },
  ];

  const steps = [
    'Créez simplement un compte.',
    'Publiez une offre ou formulez une demande de service.',
    'Effectuez vos transactions via la monnaie YENNENGA.',
    'Cumulez vos gains et réutilisez-les au sein de la plateforme.',
  ];

  const confidenceMessage = [
    'Vous êtes indépendant(e), étudiant(e), retraité(e) ou simplement curieux(se) de rejoindre un modèle d’échange plus humain.',
    'Vous souhaitez valoriser vos talents autrement.',
    'Vous croyez en une économie circulaire et solidaire, ancrée dans l’entraide.'
  ];

  return (
    <>
      {/**=============== Menu ================ */}
      <header className="bg-white shadow-md fixed w-full top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src="/essitechcourt.png" alt="Logo Essitech" className="h-14" />
            <span className="font-semibold text-xl text-secondary">Entraide Mutuelle</span>
          </div>

          {/* Desktop menu */}
          {/* <ul className="hidden md:flex space-x-8 text-gray-800 font-medium">
            <li><a href="#fonctionnalites" className="hover:text-secondary">Fonctionnalités</a></li>
            <li><a href="#fonctionnement" className="hover:text-secondary">Fonctionnement</a></li>
            <li><a href="#cible" className="hover:text-secondary">Cible</a></li>
          </ul> */}

          {/* Call to Action */}
          <div className="hidden md:block">
            <Link to="/inscription" className="btn btn-secondary px-5">
              Créer un compte
            </Link>
          </div>

          {/* Mobile menu toggle */}
          {/* <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
              {isOpen ? <X className="h-6 w-6 text-secondary" /> : <Menu className="h-6 w-6 text-secondary" />}
            </button>
          </div> */}
        </nav>

        {/* Mobile menu */}
        {/* {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <ul className="flex flex-col p-4 space-y-3 text-gray-800 font-medium">
              <li><a href="#fonctionnalites" className="hover:text-secondary">Fonctionnalités</a></li>
              <li><a href="#fonctionnement" className="hover:text-secondary">Comment ça marche</a></li>
              <li><a href="#cible" className="hover:text-secondary">Notre cible</a></li>
              <li><Link to="/inscription" className="btn btn-secondary px-4">Créer un compte</Link></li>
            </ul>
          </div>
        )} */}
      </header>
      {/**===================================== */}

      {/**=============== HeroSection ================ */}
      <section className="bg-white text-gray-800 py-20 mt-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">
            Révolutionnez vos échanges de services grâce à notre plateforme <br className='md:hidden' /> <span className="text-secondary">Entraide Mutuelle</span>
          </h1>
          <p className="text-lg mb-6">
            La solution innovante de <strong>ESSITECH International</strong> pour une économie plus fluide, équitable et sans intermédiaire.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/inscription" className="btn btn-secondary h-12  hover:outline-2 outline-gray-300">
              Créer un compte
            </Link>
            <Link to="/connexion" className="btn px-6 h-12 hover:outline-2 outline-secondary">
              Se connecter
            </Link>
          </div>
        </div>
      </section>
      {/**========================================== */}

      {/**=============== Fonctionnalités ============== */}
      <section className="bg-gray-100 text-gray-800 py-20" id='fonctionnalites'>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-5">Une nouvelle façon de collaborer</h2>
          <p className='text-lg text-center mb-7'>
            Dans un monde où le savoir-faire est aussi précieux que la monnaie, la plateforme Entraide Mutuelle vous permet de proposer vos compétences et d’en recevoir d’autres en retour sans dépendre d’une monnaie traditionnelle.
          </p>
          <div className="flex flex-wrap -mx-4">
            {features.map((feature, index) => (
              <div key={index} className="w-full md:w-1/3 px-4 mb-8">
                <div className="card-body bg-base-100 rounded-2xl border border-b-4 border-secondary hover:shadow-lg">
                  <h3 className="card-title">{feature.title}</h3>
                  <p className='card-actions'>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/**============================================== */}

      {/**=============== Comment ça marche ============== */}
      <section className="bg-white text-gray-800 py-20" id='fonctionnement'>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-7">Comment ça fonctionne?</h2>
          <p className='text-center text-lg mb-5'>Pour faire partie de notre chaleureuse communauté :</p>
          <ul className="list-decimal list-inside space-y-4 max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <li key={index} className="text-lg p-2 flex gap-2 items-center "><span className='btn btn-circle btn-active text-lg text-gray-400 border outline outline-gray-400 m-2'>{index + 1}</span> <span>{step}</span> </li>
            ))}
          </ul>
        </div>
      </section>
      {/**================================================ */}

      {/**================ Persuasion ============== */}
      <section className="text-gray-800 py-20" id='cible'>
        <div className='container mx-auto px-6'>
          <ul className="list-decimal list-inside space-y-4 max-w-2xl mx-auto">
            {confidenceMessage.map((message, index) => (
              <li key={index} className="text-lg list-none mb-5 text-center "> <span>{message}</span> </li>
            ))}
          </ul>
          <h2 className='text-xl font-semibold text-center max-w-2xl mx-auto'>Notre plateforme est faite pour vous!</h2>
        </div>
      </section>
      {/**========================================== */}

      {/**================ Appel à l'action ============== */}
      <section className="bg-secondary text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Rejoignez le mouvement</h2>
          <p className="mb-6">
            Intégrez une plateforme éthique, performante et innovante. Notre plateforme Entraide Mutuelle vous offre bien plus qu’un espace d’échange : c’est une nouvelle vision de l'échange de services.
          </p>
          <Link to="/inscription" className=" text-secondary px-6 btn btn-soft h-12">
            Créer un compte
          </Link>
        </div>
      </section>
      {/**================================================ */}

      {/**================ Footer ============== */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs font-mono flex gap-1 items-center justify-center"><Copyright className='w-3'/> <span className='mt-0.5'>2025 ESSITECH International. Tous droits réservés.</span> </p>
        </div>
      </footer>
      {/**====================================== */}
    </>




  )
}

export default PagePresentation