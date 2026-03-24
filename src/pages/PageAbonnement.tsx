import { useEffect, useState } from 'react';
import { formatDate } from '../components/fonctionsUtilitaires';
import Menu from '../components/Menu'
import { useSubscribe, useSuscriptionDetails } from '../hooks/useAbonnement'
import { useLanguage } from '../context/LanguageContext';
import toast from 'react-hot-toast';

type SubscriptionDetail = {
  isactive?: boolean;
  duree?: string;
  finAbonnement?: string;
};

type PlanFeature = {
  label: string;
  included: boolean;
};

type PlanCard = {
  name: string;
  price: string;
  durationKey?: '1mois' | '6mois' | '1ans';
  badge?: {
    label: string;
    tone: 'success' | 'warning' | 'info';
  };
  ctaLabel: string;
  ctaDisabled?: boolean;
  variant: 'free' | 'standard' | 'premium';
  features: PlanFeature[];
};

type PaymentMethod = 'mobile-money' | 'carte-bancaire';

type PendingSubscription = {
  planName: string;
  paymentMethod: PaymentMethod;
};

const PageAbonnement = () => {
  const { t } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const { detailSubscription, refetchSubscriptionDetail } = useSuscriptionDetails();
  const { subscribe, successSubscription, loadingSubscription, errorSubscription } = useSubscribe();
  const subscription = detailSubscription as SubscriptionDetail;
  const [selectedPlan, setSelectedPlan] = useState<PlanCard | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mobile-money');
  const [pendingSubscription, setPendingSubscription] = useState<PendingSubscription | null>(null);

  const paymentModalId = 'subscription_payment_modal';

  const openPaymentModal = () => {
    const modal = document.getElementById(paymentModalId) as HTMLDialogElement | null;
    modal?.showModal();
  };

  const closePaymentModal = () => {
    const modal = document.getElementById(paymentModalId) as HTMLDialogElement | null;
    modal?.close();
  };

  const getPaymentMethodLabel = (method: PaymentMethod) => {
    if (method === 'mobile-money') return 'Mobile Money';
    return 'Carte bancaire';
  };

  const startSubscription = (plan: PlanCard) => {
    if (plan.ctaDisabled || !plan.durationKey) return;
    setSelectedPlan(plan);
    setPaymentMethod('mobile-money');
    openPaymentModal();
  };

  const confirmSubscription = async () => {
    if (!selectedPlan?.durationKey) return;
    setPendingSubscription({
      planName: selectedPlan.name,
      paymentMethod,
    });
    await subscribe(selectedPlan.durationKey);
  };

  useEffect(() => {
    if (!successSubscription) return;

    if (pendingSubscription) {
      toast.success(
        `Souscription ${pendingSubscription.planName} enregistree (${getPaymentMethodLabel(pendingSubscription.paymentMethod)}).`
      );
    } else {
      toast.success('Souscription enregistree avec succes.');
    }

    closePaymentModal();
    setSelectedPlan(null);
    setPendingSubscription(null);
    refetchSubscriptionDetail();
  }, [successSubscription, pendingSubscription, refetchSubscriptionDetail]);

  useEffect(() => {
    if (!errorSubscription) return;
    toast.error(errorSubscription);
  }, [errorSubscription]);

  const plans: PlanCard[] = [
    {
      name: 'Libre',
      price: '0 Yennenga/mois',
      badge: {
        label: tx('abonnement.currentPlan', 'Plan actuel'),
        tone: 'success',
      },
      ctaLabel: tx('abonnement.active', 'Actif'),
      ctaDisabled: true,
      variant: 'free',
      features: [
        { label: 'Assistance communautaire de base', included: true },
        { label: 'Jusqu a 3 services publies par mois', included: true },
        { label: 'Messagerie avec les membres', included: true },
        { label: 'Mise en avant prioritaire du profil', included: false },
        { label: 'Statistiques detaillees de performance', included: false },
        { label: 'Support prioritaire 7j/7', included: false },
      ],
    },
    {
      name: 'Standard',
      price: '9 Yennenga/mois',
      badge: {
        label: tx('abonnement.popular', 'Populaire'),
        tone: 'warning',
      },
      ctaLabel: tx('abonnement.subscribe', 'Souscrire'),
      variant: 'standard',
      durationKey: '1mois',
      features: [
        { label: 'Tout ce qui est inclus dans Libre', included: true },
        { label: 'Jusqu a 12 services publies par mois', included: true },
        { label: 'Mise en relation acceleree', included: true },
        { label: 'Mise en avant prioritaire du profil', included: true },
        { label: 'Statistiques detaillees de performance', included: false },
        { label: 'Support prioritaire 7j/7', included: false },
      ],
    },
    {
      name: 'Premium',
      price: '12 Yennenga/mois',
      badge: {
        label: tx('abonnement.bestPrice', 'Meilleur prix'),
        tone: 'info',
      },
      ctaLabel: tx('abonnement.subscribe', 'Souscrire'),
      variant: 'premium',
      durationKey: '6mois',
      features: [
        { label: 'Tout ce qui est inclus dans Standard', included: true },
        { label: 'Services illimites', included: true },
        { label: 'Mise en relation acceleree', included: true },
        { label: 'Mise en avant prioritaire du profil', included: true },
        { label: 'Statistiques detaillees de performance', included: true },
        { label: 'Support prioritaire 7j/7', included: true },
      ],
    },
  ];

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth z-0">
        <Menu />
        <div className='mt-28 md:pl-25'>
          {
            subscription.isactive === false ?
              <div className='subscription-shell relative overflow-hidden rounded-3xl px-4 py-7 md:p-9'>
                <div className='subscription-aurora subscription-aurora-left' aria-hidden='true' />
                <div className='subscription-aurora subscription-aurora-right' aria-hidden='true' />

                <div className='relative z-10'>
                  <div className='subscription-heading mx-auto max-w-3xl text-center'>
                    <p className='text-xs uppercase tracking-[0.18em] text-sky-700/80 font-semibold'>
                      {tx('abonnement.membershipZone', 'Espace adhesion')}
                    </p>
                    <h1 className='mt-2 text-2xl md:text-4xl font-extrabold text-slate-800'>
                      {tx('abonnement.plansTitle', "Nos plans d'abonnement")}
                    </h1>
                    <h2 className='mt-3 text-sm md:text-base text-slate-600'>
                      {tx('abonnement.notSubscribed', "Vous n'etes pas encore abonne(e).")}
                      <br />
                      {tx('abonnement.choosePlan', "Choisissez la formule adaptee a votre rythme.")}
                    </h2>
                  </div>

                  <div className='mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6'>
                    {plans.map((plan) => (
                      <div
                        key={plan.name}
                        className={`subscription-card subscription-card--${plan.variant}`}
                      >
                        <div className='card-body'>
                          {plan.badge ? (
                            <span className={`badge badge-sm w-fit ${plan.badge.tone === 'success' ? 'badge-success' : plan.badge.tone === 'warning' ? 'badge-warning' : 'badge-info'}`}>
                              {plan.badge.label}
                            </span>
                          ) : null}

                          <div className='mt-3 flex items-start justify-between gap-4'>
                            <h2 className='text-2xl md:text-3xl font-bold text-slate-900'>
                              {plan.name}
                            </h2>
                            <span className='text-base md:text-xl font-semibold text-slate-700'>
                              {plan.price}
                            </span>
                          </div>

                          <ul className='mt-6 flex flex-col gap-2 text-sm'>
                            {plan.features.map((feature) => (
                              <li key={feature.label} className={`subscription-feature ${feature.included ? 'subscription-feature--on' : 'subscription-feature--off'}`}>
                                <svg xmlns='http://www.w3.org/2000/svg' className='size-4 mt-0.5 shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M5 13l4 4L19 7' />
                                </svg>
                                <span>{feature.label}</span>
                              </li>
                            ))}
                          </ul>

                          <div className='mt-6'>
                            <button
                              type='button'
                              className='btn btn-sm md:btn-md btn-primary btn-block subscription-cta'
                              disabled={plan.ctaDisabled || loadingSubscription}
                              onClick={() => startSubscription(plan)}
                            >
                              {plan.ctaLabel}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <dialog id={paymentModalId} className='modal modal-bottom sm:modal-middle'>
                  <div className='modal-box'>
                    <h3 className='font-bold text-lg'>Choisissez votre mode de paiement</h3>
                    <p className='py-2 text-sm text-slate-600'>
                      Plan selectionne: <span className='font-semibold text-slate-800'>{selectedPlan?.name ?? '-'}</span>
                    </p>

                    <div className='mt-2 flex flex-col gap-3'>
                      <label className='flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 cursor-pointer'>
                        <div>
                          <p className='font-semibold text-slate-800'>Mobile Money</p>
                          <p className='text-xs text-slate-500'>Orange Money, Moov Money, MTN Mobile Money</p>
                        </div>
                        <input
                          type='radio'
                          className='radio radio-primary'
                          name='payment-method'
                          checked={paymentMethod === 'mobile-money'}
                          onChange={() => setPaymentMethod('mobile-money')}
                        />
                      </label>

                      <label className='flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 cursor-pointer'>
                        <div>
                          <p className='font-semibold text-slate-800'>Carte bancaire</p>
                          <p className='text-xs text-slate-500'>Visa, Mastercard et cartes locales</p>
                        </div>
                        <input
                          type='radio'
                          className='radio radio-primary'
                          name='payment-method'
                          checked={paymentMethod === 'carte-bancaire'}
                          onChange={() => setPaymentMethod('carte-bancaire')}
                        />
                      </label>
                    </div>

                    <div className='modal-action'>
                      <button type='button' className='btn' onClick={closePaymentModal} disabled={loadingSubscription}>
                        Annuler
                      </button>
                      <button
                        type='button'
                        className='btn btn-primary'
                        onClick={confirmSubscription}
                        disabled={loadingSubscription || !selectedPlan?.durationKey}
                      >
                        {loadingSubscription ? 'Traitement...' : 'Confirmer la souscription'}
                      </button>
                    </div>
                  </div>
                </dialog>
              </div>

              : <div>
                <h1 className='text-xl md:text-3xl font-semibold'>{tx('abonnement.mySubscription', 'Mon abonnement')}</h1>
                <div className='mt-5 p-3 md:px-12 py-5 space-y-2 bg-base-100 rounded-2xl shadow-md outline-2 outline-offset-4 outline-secondary'>
                  <div className='flex justify-between items-center border-b-2 border-secondary py-3'>
                    <span className='md:text-lg font-medium'>{tx('abonnement.status', 'Etat')}</span>
                    <span className='badge badge-secondary font-semibold'>{subscription.isactive ? tx('abonnement.active', 'Actif') : tx('abonnement.inactive', 'Non actif')}</span>
                  </div>
                  <div className='flex justify-between items-center border-b-2 border-secondary pb-3'>
                    <span className='md:text-lg font-medium'>{tx('abonnement.duration', 'Duree')}</span>
                    <span className='font-medium'>{subscription.duree}</span>
                  </div>
                  <div className='flex justify-between items-center pb-3'>
                    <span className='md:text-lg font-medium'>{tx('abonnement.expirationDate', 'Date Expiration')}</span>
                    <span className='font-medium'>{subscription.finAbonnement ? formatDate(subscription.finAbonnement) : '-'}</span>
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