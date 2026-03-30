import { EqualApproximately, Eye, EyeOff, KeyRound, ShieldCheck, WalletCards } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from '../components/Menu';
import { useGetSolde } from '../hooks/usePortefeuille';
import { useGetYennenga } from '../hooks/useYennenga';
import CourbeYennenga from '../components/CourbeYennenga';
import toast from "react-hot-toast";
import { useListTransaction } from '../hooks/useTransactions';
import dayjs from 'dayjs';
import { formatDate } from '../components/fonctionsUtilitaires';
import { useLanguage } from '../context/LanguageContext';

const PagePortefeuille = () => {
  const { t } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };
  const [password, setPassword] = useState("");
  const { solde, errorGetSolde, errorMessageGetSolde, loadingGetSolde, getSolde } = useGetSolde();
  const { valeurYennenga } = useGetYennenga();
  const { listTransaction } = useListTransaction();
  const [period, setPeriod] = useState<7 | 30>(7);

  const username = sessionStorage.getItem("username");
  const id = sessionStorage.getItem("userId");

  const [isPasswordVerified, setIsPasswordVerified] = useState(
    sessionStorage.getItem("passwordVerifiedYennenga") === "true"
  );
  const [showBalance, setShowBalance] = useState(false);

  // Au chargement, essayer le mot de passe en cache
  useEffect(() => {
    const cachedPw = sessionStorage.getItem("passwordVerifiedYennenga") === "true"
      ? sessionStorage.getItem("realPasswordYennenga")
      : null;
    if (cachedPw) {
      getSolde(cachedPw).then(success => {
        if (!success) {
          sessionStorage.setItem("passwordVerifiedYennenga", "false");
          sessionStorage.removeItem("realPasswordYennenga");
          setIsPasswordVerified(false);
        }
      });
    }
  }, []);

  // Sauvegarder le solde si valide
  useEffect(() => {
    if (solde !== null && solde !== undefined) {
      sessionStorage.setItem("soldeYennenga", String(solde));
    }
  }, [solde]);

  const handleSubmitPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error(tx('wallet.invalidPassword', 'Mot de passe invalide'));
      return;
    }

    (document.getElementById("modal_input_password") as HTMLDialogElement)?.close();
    const success = await getSolde(password);
    if (success) {
      sessionStorage.setItem("realPasswordYennenga", password);
      sessionStorage.setItem("passwordVerifiedYennenga", "true");
      setIsPasswordVerified(true);
    } else {
      toast.error(tx('wallet.passwordError', 'Mot de passe incorrect ou erreur reseau'), { duration: 3000 });
      sessionStorage.setItem("passwordVerifiedYennenga", "false");
      sessionStorage.removeItem("realPasswordYennenga");
      setIsPasswordVerified(false);
    }
  };

  const filteredTransactions = listTransaction.filter((trans: any) => {
    const date = new Date(trans.date);
    if (Number.isNaN(date.getTime())) return true;
    return dayjs().diff(dayjs(date), 'day') <= period;
  });

  const stats = React.useMemo(() => {
    const success = filteredTransactions.filter((t: any) => String(t.statut || '').toLowerCase().includes('réuss') || String(t.statut || '').toLowerCase().includes('reuss')).length;
    const pending = filteredTransactions.filter((t: any) => String(t.statut || '').toLowerCase().includes('attente')).length;
    const spent = filteredTransactions
      .filter((t: any) => t.type === 'Demande' || t.type === 'Abonnement')
      .reduce((sum: number, t: any) => sum + Number(t.montant || 0), 0);
    const recharged = filteredTransactions
      .filter((t: any) => t.type === 'Recharge')
      .reduce((sum: number, t: any) => sum + Number(t.montant || 0), 0);

    return {
      success,
      pending,
      spent,
      recharged,
      total: filteredTransactions.length,
    };
  }, [filteredTransactions]);

  const evolutionData = React.useMemo(() => {
    const bucketCount = period === 7 ? 7 : 10;
    const now = dayjs();
    const buckets = Array(bucketCount).fill(0);
    const rangeDays = period;
    const bucketSize = rangeDays / bucketCount;

    filteredTransactions.forEach((trans: any) => {
      const tDate = dayjs(trans.date);
      if (!tDate.isValid()) return;

      const age = now.diff(tDate, 'day', true);
      if (age < 0 || age > rangeDays) return;

      const index = Math.min(bucketCount - 1, Math.max(0, Math.floor((rangeDays - age) / bucketSize)));
      const amount = Number(trans.montant || 0);
      const type = String(trans.type || '').toLowerCase();
      const signed = type === 'recharge' ? amount : -amount;
      buckets[index] += signed;
    });

    let cumulative = 0;
    return buckets.map((value) => {
      cumulative += value;
      return cumulative;
    });
  }, [filteredTransactions, period]);

  const WalletSparkline = ({ data }: { data: number[] }) => {
    const width = 210;
    const height = 56;
    const min = Math.min(...data, 0);
    const max = Math.max(...data, 1);
    const range = max - min || 1;
    const stepX = width / Math.max(data.length - 1, 1);

    const points = data
      .map((value, index) => {
        const x = index * stepX;
        const y = height - ((value - min) / range) * (height - 8) - 4;
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden='true'>
        <polyline fill='none' stroke='#0ea5e9' strokeWidth='2.6' points={points} strokeLinecap='round' strokeLinejoin='round' />
      </svg>
    );
  };

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('fr-FR').format(value);
  };

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <Menu />

      <div className='md:pl-30 mt-28'>
        <div className='wallet-hero rounded-3xl p-5 md:p-7 mb-5'>
          <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
            <WalletCards className='size-4' />
            {tx('wallet.tag', 'Portefeuille Yennenga')}
          </div>
          <h1 className='text-3xl md:text-5xl font-extrabold mt-2'>{tx('wallet.title', 'Mon Portefeuille')}</h1>
          <p className='mt-2 text-sm md:text-base opacity-95'>{tx('wallet.subtitle', 'Consultez votre solde, vos mouvements recents et gerez la securite de votre compte.')}</p>
        </div>

        {errorMessageGetSolde && (
          <div className='rounded-field bg-error/40 p-3 mb-3 text-sm font-semibold text-error'>
            {errorMessageGetSolde}
          </div>
        )}

        <div className='space-y-7 py-7 px-5 bg-base-100 rounded-2xl shadow-xl h-2/3 wallet-card'>
          <div className='md:flex md:justify-between md:px-5 text-sm md:text-base'>
            <div>
              <span>{tx('wallet.accountId', 'Identifiant de compte')} : </span>
              <span className='font-bold text-secondary'>{id}</span>
            </div>
            <div>
              <span>{tx('wallet.username', "Nom d'utilisateur")} : </span>
              <span className='font-bold text-secondary'>{username}</span>
            </div>
          </div>

          <div className='space-y-5 md:space-y-9 md:px-5 flex flex-col'>
            <h2 className='text-2xl md:text-4xl font-mono'>{tx('wallet.availableBalance', 'Solde disponible')}</h2>
            <div>
              {isPasswordVerified && solde !== null ? (
                showBalance ? (
                  <>
                    <span className='text-7xl md:text-9xl font-bold'>
                      {formatMoney(Number(solde))}
                    </span>
                    <span className='text-3xl md:text-5xl'> Yennenga</span>
                  </>
                ) : (
                  <span className='text-3xl md:text-5xl font-bold text-slate-400'>{tx('wallet.hiddenBalance', 'Solde masque')}</span>
                )
              ) : (
                <span className='text-3xl md:text-5xl font-bold text-slate-400'>{tx('wallet.lockedBalance', 'Solde verrouille')}</span>
              )}
            </div>

            {isPasswordVerified && solde !== null && (
              <div className='flex items-center gap-3'>
                <button className='btn btn-sm btn-ghost' onClick={() => setShowBalance((prev) => !prev)}>
                  {showBalance ? <EyeOff className='size-4' /> : <Eye className='size-4' />} {showBalance ? tx('wallet.hide', 'Masquer') : tx('wallet.show', 'Afficher')}
                </button>
                <span className='text-sm text-slate-600'>
                  ( <EqualApproximately className='inline size-4' /> {formatMoney(Number(solde || 0) * Number(valeurYennenga || 0))} FCFA )
                </span>
              </div>
            )}

            {!isPasswordVerified && (
              <button
                className='btn btn-sm md:btn-md btn-secondary'
                onClick={() =>
                  (document.getElementById("modal_input_password") as HTMLDialogElement).showModal()
                }>
                {tx('wallet.getBalance', 'Obtenir mon solde')}
              </button>
            )}

            {loadingGetSolde && (
              <div className='text-sm text-secondary'>{tx('wallet.checking', 'Verification en cours...')}</div>
            )}

            <div className='w-full flex flex-col md:flex-row justify-between md:items-center gap-2'>
              <Link to="/recharge-yennenga" className='btn btn-sm md:btn-md btn-secondary'>
                {tx('wallet.recharge', 'Recharger mon compte')}
              </Link>
              <Link to="/modifier-mot-de-passe-compte-yennenga" className='btn btn-sm md:btn-md btn-secondary'>
                {tx('wallet.changePassword', 'Modifier mot de passe')}
              </Link>
            </div>

            {!isPasswordVerified && (
              <div className='rounded-xl border border-secondary/20 bg-secondary/5 p-4 text-sm'>
                <p className='font-semibold mb-1'>Premiere utilisation du portefeuille ?</p>
                <p className='text-slate-700'>
                  Definissez d abord votre mot de passe portefeuille. Il sera demande pour afficher le solde
                  et valider les operations sensibles comme les recharges.
                </p>
                <Link to="/modifier-mot-de-passe-compte-yennenga" className='btn btn-xs btn-outline mt-3'>
                  Configurer mon mot de passe portefeuille
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5'>
          <div className='transactions-kpi'>
            <p>{tx('wallet.totalOps', 'Total operations')} ({period}j)</p>
            <h3>{stats.total}</h3>
          </div>
          <div className='transactions-kpi'>
            <p>{tx('wallet.totalRecharge', 'Total recharge')} ({period}j)</p>
            <h3>{formatMoney(stats.recharged)}</h3>
          </div>
          <div className='transactions-kpi'>
            <p>{tx('wallet.totalSpent', 'Total depense')} ({period}j)</p>
            <h3>{formatMoney(stats.spent)}</h3>
          </div>
          <div className='transactions-kpi'>
            <p>{tx('wallet.pending', 'En attente')} ({period}j)</p>
            <h3>{stats.pending}</h3>
          </div>
        </div>

        <div className='mt-5 wallet-card bg-base-100 rounded-2xl p-4 shadow-xl'>
          <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
            <h3 className='text-lg md:text-2xl font-bold'>{tx('wallet.recentActivity', 'Activites recentes')}</h3>
            <div className='rounded-xl border border-secondary/25 bg-base-100 p-1 flex gap-1 w-fit'>
              <button type='button' className={`btn btn-xs ${period === 7 ? 'btn-secondary' : 'btn-ghost'}`} onClick={() => setPeriod(7)}>7j</button>
              <button type='button' className={`btn btn-xs ${period === 30 ? 'btn-secondary' : 'btn-ghost'}`} onClick={() => setPeriod(30)}>30j</button>
            </div>
          </div>

          <div className='mt-3 rounded-xl border border-sky-200 bg-sky-50/60 px-3 py-2 flex items-center justify-between gap-3'>
            <div>
              <p className='text-sm font-semibold text-slate-700'>{tx('wallet.recentEvolution', 'Evolution recente du portefeuille')}</p>
              <p className='text-xs text-slate-500'>{tx('wallet.trend', 'Tendance cumulative des credits/debits sur')} {period} {tx('wallet.days', 'jours')}</p>
            </div>
            <WalletSparkline data={evolutionData} />
          </div>

          <div className='mt-4 flex flex-col gap-2'>
            {filteredTransactions.length === 0 ? (
              <div className='text-sm text-slate-600'>{tx('wallet.noRecent', 'Aucune operation recente.')}</div>
            ) : (
              filteredTransactions.slice(0, 6).map((trans: any) => (
                <div key={trans.id} className='transactions-card'>
                  <div className='flex justify-between items-start'>
                    <div>
                      <p className='font-semibold'>{trans.type}</p>
                      <p className='text-xs text-slate-500'>{formatDate(trans.date)}</p>
                    </div>
                    <span className='font-bold'>{trans.montant} Yennenga</span>
                  </div>
                  <p className='text-xs mt-1'>{tx('wallet.status', 'Statut')}: <span className='font-semibold'>{trans.statut}</span></p>
                </div>
              ))
            )}
          </div>

          <div className='mt-4 flex justify-end'>
            <Link to={`/transactions?period=${period === 7 ? 'semaine' : 'mois'}`} className='btn btn-sm btn-outline'>
              {tx('wallet.viewAllHistory', "Voir tout l'historique")}
            </Link>
          </div>
        </div>

        <div className='mt-5 wallet-card bg-base-100 rounded-2xl p-4 shadow-xl'>
          <div className='flex items-center gap-2 text-secondary font-semibold mb-2'>
            <ShieldCheck className='size-5' />
            {tx('wallet.security', 'Securite du portefeuille')}
          </div>
          <p className='text-sm text-slate-600'>
            {tx('wallet.securityText', 'Pensez a changer regulierement le mot de passe de votre compte Yennenga et ne le partagez jamais.')}
          </p>
          <div className='mt-3'>
            <Link to="/modifier-mot-de-passe-compte-yennenga" className='btn btn-sm btn-outline'>
              <KeyRound className='size-4' /> {tx('wallet.changeWalletPassword', 'Modifier mon mot de passe portefeuille')}
            </Link>
          </div>
        </div>

        <div className='flex justify-between items-center mt-7 py-3 px-5 bg-base-100 rounded-2xl shadow-xl'>
          <div className='flex items-center md:px-5'>
            <span className='md:text-2xl'>1 Yennenga</span>
            <EqualApproximately className='md:size-7' />
            <span className='md:text-2xl'>{valeurYennenga} Fcfa</span>
          </div>
          <button
            className='btn btn-sm md:btn-md btn-link text-secondary'
            onClick={() => (document.getElementById("courbe-yennenga") as HTMLDialogElement).showModal()}>
            {tx('wallet.viewRate', 'Voir le cours')}
          </button>
        </div>
      </div>

      {/* Modal mot de passe */}
      <dialog id="modal_input_password" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">{tx('wallet.getBalance', 'Obtenir mon solde')}</h3>
          <p className="pt-4">{tx('wallet.passwordPrompt', 'Veuillez entrer le mot de passe de votre compte Yennenga')}</p>
          <div className="modal-action flex flex-col">
            <form onSubmit={handleSubmitPassword} className='space-y-3'>
              <input
                type="password"
                placeholder={tx('wallet.password', 'Mot de passe')}
                maxLength={6}
                inputMode='numeric'
                className='input input-lg input-secondary w-full'
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className='space-x-3 flex justify-end'>
                <button type='submit' className="btn btn-secondary">{tx('wallet.ok', 'Ok')}</button>
                <button type="button" className="btn" onClick={() => (document.getElementById("modal_input_password") as HTMLDialogElement).close()}>{tx('wallet.cancel', 'Annuler')}</button>
              </div>
            </form>
          </div>
        </div>
      </dialog>

      {/* Modal cours Yennenga */}
      <dialog id="courbe-yennenga" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <div className="modal-action flex flex-col">
            <h1 className='text-2xl font-semibold'>{tx('wallet.yennengaRate', 'Cours du Yennenga')}</h1>
            <CourbeYennenga />
            <form method="dialog" className='flex justify-end gap-9 w-full'>
              <button className="btn">{tx('wallet.close', 'Fermer')}</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default PagePortefeuille;
