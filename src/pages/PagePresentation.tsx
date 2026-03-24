import { Copyright, HandCoins, ShieldCheck, Users2 } from 'lucide-react';
import { Link } from 'react-router-dom'
import QuickPreferences from '../components/QuickPreferences';

const PagePresentation = () => {
  const highlights = [
    {
      title: 'Echanges utiles',
      description: 'Proposez vos competences et recevez des services en retour.',
      icon: Users2,
    },
    {
      title: 'Monnaie Yennenga',
      description: 'Suivez une valeur claire pour vos operations sur la plateforme.',
      icon: HandCoins,
    },
    {
      title: 'Cadre securise',
      description: 'Transactions suivies et experience encadree pour tous.',
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      <header className="bg-base-100/95 backdrop-blur border-b border-secondary/10 fixed w-full top-0 z-50">
        <nav className="container mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/essitechcourt.png" alt="Logo Essitech" className="h-12" />
            <span className="font-semibold text-lg md:text-xl text-secondary">Entraide Mutuelle</span>
          </div>

          <div className="flex items-center gap-2">
            <QuickPreferences showLabels className="mr-1" />
            <Link to="/connexion" className="btn btn-sm md:btn-md btn-ghost">
              Se connecter
            </Link>
            <Link to="/inscription" className="btn btn-sm md:btn-md btn-secondary">
              Creer un compte
            </Link>
          </div>
        </nav>
      </header>

      <section className="mt-20 pt-16 pb-14 px-5">
        <div className="container mx-auto text-center">
          <span className="badge badge-outline border-secondary text-secondary">Edition 2026</span>
          <h1 className="text-3xl md:text-6xl font-extrabold mt-4 leading-tight">
            Echangez vos services
            <br />
            <span className="text-secondary">simplement et rapidement</span>
          </h1>
          <p className="text-base md:text-lg mt-4 text-slate-600 max-w-3xl mx-auto">
            Une plateforme plus directe, plus claire et plus legere pour connecter les besoins et les competences.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/inscription" className="btn btn-secondary btn-lg">
              Commencer maintenant
            </Link>
            <Link to="/connexion" className="btn btn-outline btn-lg border-secondary text-secondary">
              J'ai deja un compte
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-14">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-2xl bg-base-100 border border-secondary/15 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Icon className="size-5 text-secondary" />
                </div>
                <h2 className="text-xl font-bold mt-4">{item.title}</h2>
                <p className="text-sm md:text-base text-slate-600 mt-2">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="container mx-auto rounded-3xl bg-secondary text-base-100 p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold">Pret a rejoindre la communaute ?</h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-95">
            Creez votre compte, publiez votre premier service et commencez a echanger des maintenant.
          </p>
          <div className="mt-6">
            <Link to="/inscription" className="btn btn-soft text-secondary">
              Creer un compte
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-6">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs font-mono flex gap-1 items-center justify-center">
            <Copyright className='w-3' />
            <span className='mt-0.5'>2026 ESSITECH International. Tous droits reserves.</span>
          </p>
        </div>
      </footer>
    </>
  )
}

export default PagePresentation