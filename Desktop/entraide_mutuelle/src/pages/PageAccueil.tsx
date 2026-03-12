import { useMemo, useRef, useState } from 'react'
import { BadgeCheck, BriefcaseBusiness, Car, ChevronLeft, ChevronRight, GraduationCap, HandHeart, Laptop2, ListTodo, Megaphone, Sparkles, UtensilsCrossed, Wrench } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useListCategorieRandom } from '../hooks/useCategories'
import { useListServDemande, useListServPropose, useListServRendu } from '../hooks/useServices'
import Menu from '../components/Menu'
import { useLanguage } from '../context/LanguageContext'


const PageAccueil = () => {
  const { t } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const { randomCateg } = useListCategorieRandom();

  const { servRendus } = useListServRendu();
  const { servDemandes } = useListServDemande();
  const { servProposes } = useListServPropose();

  const navigate = useNavigate();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [periodDays, setPeriodDays] = useState<7 | 30>(7);

  const featuredCategories = useMemo(
    () => randomCateg.filter((categorie) => categorie.active),
    [randomCateg]
  );

  const dateKeys = ['date', 'dateCreation', 'dateUpdate', 'createdAt', 'updatedAt', 'created_at', 'updated_at', 'requestDate', 'demandeDate'];

  const extractDate = (item: any): Date | null => {
    if (!item || typeof item !== 'object') return null;

    for (const key of dateKeys) {
      const raw = item[key];
      if (!raw) continue;
      const dateValue = new Date(raw);
      if (!Number.isNaN(dateValue.getTime())) return dateValue;
    }

    return null;
  };

  const filterByPeriod = (items: any[], days: number) => {
    const now = new Date();
    const periodMs = days * 24 * 60 * 60 * 1000;
    return items.filter((item) => {
      const date = extractDate(item);
      if (!date) return true;
      const diff = now.getTime() - date.getTime();
      return diff >= 0 && diff <= periodMs;
    });
  };

  const computeTrend = (items: any[], days: number) => {
    const now = new Date();
    const periodMs = days * 24 * 60 * 60 * 1000;
    const currentStart = now.getTime() - periodMs;
    const previousStart = now.getTime() - periodMs * 2;

    const dated = items
      .map((item) => extractDate(item))
      .filter((date): date is Date => Boolean(date));

    if (dated.length === 0) {
      return {
        delta: 0,
        message: tx('home.trendUnavailable', 'Historique indisponible'),
      };
    }

    const currentCount = dated.filter((date) => {
      const ts = date.getTime();
      return ts >= currentStart && ts <= now.getTime();
    }).length;

    const previousCount = dated.filter((date) => {
      const ts = date.getTime();
      return ts >= previousStart && ts < currentStart;
    }).length;

    const delta = currentCount - previousCount;

    return {
      delta,
      message:
        delta === 0
          ? tx('home.trendStable', 'Stable sur la periode')
          : `${delta > 0 ? '+' : ''}${delta} ${tx('home.trendVsPrev', 'vs periode precedente')}`,
    };
  };

  const buildSparklineData = (items: any[], days: 7 | 30) => {
    const bucketCount = days === 7 ? 7 : 10;
    const now = new Date();
    const periodMs = days * 24 * 60 * 60 * 1000;
    const start = now.getTime() - periodMs;
    const bucketMs = periodMs / bucketCount;
    const buckets = Array(bucketCount).fill(0);

    let withoutDate = 0;

    items.forEach((item) => {
      const date = extractDate(item);
      if (!date) {
        withoutDate += 1;
        return;
      }

      const ts = date.getTime();
      if (ts < start || ts > now.getTime()) return;

      const index = Math.min(
        bucketCount - 1,
        Math.max(0, Math.floor((ts - start) / bucketMs))
      );
      buckets[index] += 1;
    });

    if (withoutDate > 0) {
      buckets[bucketCount - 1] += withoutDate;
    }

    return buckets;
  };

  const Sparkline = ({ data, tone }: { data: number[]; tone: string }) => {
    const width = 120;
    const height = 34;
    const max = Math.max(...data, 1);
    const stepX = width / Math.max(data.length - 1, 1);
    const points = data
      .map((value, index) => {
        const x = index * stepX;
        const y = height - (value / max) * (height - 6) - 3;
        return `${x},${y}`;
      })
      .join(' ');

    const stroke = tone === 'kpi-offered' ? '#16a34a' : tone === 'kpi-requested' ? '#2563eb' : '#d97706';

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden='true'>
        <polyline fill='none' stroke={stroke} strokeWidth='2.5' points={points} strokeLinecap='round' strokeLinejoin='round' />
      </svg>
    );
  };

  const periodData = useMemo(() => {
    const offered = filterByPeriod(servRendus as any[], periodDays);
    const requested = filterByPeriod(servDemandes as any[], periodDays);
    const proposed = filterByPeriod(servProposes as any[], periodDays);

    return {
      offered,
      requested,
      proposed,
      trends: {
        offered: computeTrend(servRendus as any[], periodDays),
        requested: computeTrend(servDemandes as any[], periodDays),
        proposed: computeTrend(servProposes as any[], periodDays),
      },
      lines: {
        offered: buildSparklineData(servRendus as any[], periodDays),
        requested: buildSparklineData(servDemandes as any[], periodDays),
        proposed: buildSparklineData(servProposes as any[], periodDays),
      },
    };
  }, [periodDays, servRendus, servDemandes, servProposes]);

  const kpiCards = [
    {
      key: 'offerts',
      title: tx('home.offeredTitle', 'Services offerts'),
      value: periodData.offered.length,
      subtitle: `${tx('home.lastDaysPrefix', 'Prestations finalisees')} (${periodDays} ${tx('home.lastDaysSuffix', 'derniers jours')})`,
      badge: 'Rendus',
      cta: tx('home.offeredCta', 'Gerer mes services offerts'),
      to: '/services-rendus',
      icon: BadgeCheck,
      tone: 'kpi-offered',
      trend: periodData.trends.offered,
      line: periodData.lines.offered,
    },
    {
      key: 'demandes',
      title: tx('home.requestedTitle', 'Services demandes'),
      value: periodData.requested.length,
      subtitle: `${tx('home.requestedSubtitle', 'Demandes en cours')} (${periodDays} ${tx('home.lastDaysSuffix', 'derniers jours')})`,
      badge: 'En cours',
      cta: tx('home.requestedCta', 'Suivre mes demandes'),
      to: '/services-demandes',
      icon: ListTodo,
      tone: 'kpi-requested',
      trend: periodData.trends.requested,
      line: periodData.lines.requested,
    },
    {
      key: 'proposes',
      title: tx('home.proposedTitle', 'Services proposes'),
      value: periodData.proposed.length,
      subtitle: `${tx('home.proposedSubtitle', 'Publications soumises')} (${periodDays} ${tx('home.lastDaysSuffix', 'derniers jours')})`,
      badge: 'Publies',
      cta: tx('home.proposedCta', 'Modifier mes propositions'),
      to: '/services-proposes',
      icon: Megaphone,
      tone: 'kpi-proposed',
      trend: periodData.trends.proposed,
      line: periodData.lines.proposed,
    },
  ];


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
            <p className='uppercase tracking-wide text-xs md:text-sm font-semibold opacity-90'>{tx('home.welcomeTag', 'Bienvenue sur Entraide Mutuelle')}</p>
            <h2 className='text-2xl md:text-4xl font-extrabold mt-1'>{tx('home.title', 'Partagez vos competences, gagnez du Yennenga, avancez ensemble.')}</h2>
            <p className='mt-2 md:mt-3 text-sm md:text-base opacity-95'>
              {tx('home.subtitle', "Retrouvez rapidement les services proposes par la communaute, suivez vos activites et faites grandir votre reseau d'entraide.")}
            </p>
            <div className='mt-4 flex gap-2'>
              <span className='badge badge-accent animate-pulse'>{tx('home.badgeCollaborative', 'Collaboratif')}</span>
              <span className='badge badge-secondary'>{tx('home.badgeReliable', 'Fiable')}</span>
              <span className='badge badge-success text-base-100'>{tx('home.badgeActive', 'Actif')}</span>
            </div>
          </div>

          <div>
            <div className='flex items-center justify-between'>
              <h1 className='text-xl md:text-3xl font-bold'>{tx('home.featured', 'A la une')}</h1>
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
                      <p className='text-xs md:text-sm mt-2 text-gray-600'>{tx('home.discoverCategory', 'Decouvrir les services de cette categorie')}</p>
                    </button>
                  );
                })}
              </div>
              <Link to="/services" className='w-52'>
                <button className='btn btn-sm md:btn-md btn-secondary rounded-3xl md:w-52'>{tx('home.allServices', 'Tous les services')}</button>
              </Link>

            </div>
          </div>

          <div className='my-4 md:py-4'>
            <div className='mb-2 flex items-center justify-between'>
              <h3 className='text-lg md:text-2xl font-bold'>{tx('home.activityTitle', 'Mon activite service')}</h3>
              <div className='flex items-center gap-2'>
                <span className='text-xs md:text-sm text-secondary'>{tx('home.activityHint', 'Vue rapide et actions directes')}</span>
                <div className='rounded-xl border border-secondary/25 bg-base-100 p-1 flex gap-1'>
                  <button
                    type='button'
                    className={`btn btn-xs ${periodDays === 7 ? 'btn-secondary' : 'btn-ghost'}`}
                    onClick={() => setPeriodDays(7)}
                  >
                    7j
                  </button>
                  <button
                    type='button'
                    className={`btn btn-xs ${periodDays === 30 ? 'btn-secondary' : 'btn-ghost'}`}
                    onClick={() => setPeriodDays(30)}
                  >
                    30j
                  </button>
                </div>
              </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
              {kpiCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.key}
                    to={card.to}
                    className={`user-kpi-card ${card.tone}`}
                    style={{ animationDelay: `${index * 90}ms` }}
                  >
                    <div className='flex items-start justify-between'>
                      <div>
                        <p className='text-sm uppercase tracking-wide opacity-80'>{card.title}</p>
                        <h4 className='text-4xl md:text-5xl font-extrabold leading-none mt-2'>{card.value}</h4>
                      </div>
                      <div className='rounded-xl p-2 bg-base-100/75 border border-secondary/20'>
                        <Icon className='size-6 text-secondary' />
                      </div>
                    </div>

                    <p className='mt-3 text-sm text-slate-600'>{card.subtitle}</p>

                    <div className='mt-3 rounded-lg bg-base-100/70 border border-secondary/10 p-2'>
                      <div className='flex items-center justify-between'>
                        <span className={`text-xs font-semibold ${card.trend.delta > 0 ? 'text-green-600' : card.trend.delta < 0 ? 'text-red-600' : 'text-slate-600'}`}>
                          {card.trend.message}
                        </span>
                        <Sparkline data={card.line} tone={card.tone} />
                      </div>
                    </div>

                    <div className='mt-4 flex items-center justify-between'>
                      <span className='badge badge-outline border-secondary text-secondary'>{card.badge}</span>
                      <span className='text-sm font-semibold text-secondary'>{card.cta}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
        {/**========================================================================= */}
      </div>



    </>

  )
}

export default PageAccueil