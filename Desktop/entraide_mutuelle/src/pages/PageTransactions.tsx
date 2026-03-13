import { useEffect, useMemo, useState } from 'react'
import Menu from '../components/Menu';
import { useListTransaction } from '../hooks/useTransactions';
import { formatDate } from '../components/fonctionsUtilitaires';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { CheckCircle2, Clock3, Search, XCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';


const PageTransactions = () => {
  const [searchParams] = useSearchParams();
  const { t } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const { listTransaction, errorListTransaction } = useListTransaction()

  useEffect(() => {
    if (errorListTransaction) toast.error(tx('transactions.errorLoad', "Une erreur est survenue lors de l'affichage de vos transactions"))
  }, [errorListTransaction])


  const [filtrePeriode, setFiltrePeriode] = useState('Tous')
  const [filtreType, setFiltreType] = useState('Tous')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const periodFromUrl = searchParams.get('period');
    if (periodFromUrl === 'jour' || periodFromUrl === 'semaine' || periodFromUrl === 'mois' || periodFromUrl === 'Tous') {
      setFiltrePeriode(periodFromUrl);
    }
  }, [searchParams]);

  const transacFiltres = useMemo(() => {
    return listTransaction.filter((transac: any) => {
      const filtreTypeOk = filtreType === "Tous" || transac.type === filtreType;

      const dateTransac = new Date(transac.date);
      const maintenant = new Date();
      const filtrePeriodeOk = (() => {
        if (filtrePeriode === "Tous") return true;
        if (filtrePeriode === "jour") {
          return dateTransac.toDateString() === maintenant.toDateString();
        }
        if (filtrePeriode === "semaine") {
          const debutSemaine = new Date();
          debutSemaine.setDate(maintenant.getDate() - maintenant.getDay());
          return dateTransac >= debutSemaine && dateTransac <= maintenant;
        }
        if (filtrePeriode === "mois") {
          return (
            dateTransac.getMonth() === maintenant.getMonth() &&
            dateTransac.getFullYear() === maintenant.getFullYear()
          );
        }
        return true;
      })();

      const query = search.trim().toLowerCase();
      const textOk =
        query.length === 0 ||
        String(transac.id || '').toLowerCase().includes(query) ||
        String(transac.type || '').toLowerCase().includes(query) ||
        String(transac.statut || '').toLowerCase().includes(query);

      return filtreTypeOk && filtrePeriodeOk && textOk;
    });
  }, [listTransaction, filtreType, filtrePeriode, search]);

  const sortedTransaction = [...transacFiltres].sort((a: any, b: any) => dayjs(b.date).diff(dayjs(a.date)));

  const stats = useMemo(() => {
    const success = sortedTransaction.filter((t: any) => String(t.statut || '').toLowerCase().includes('réuss') || String(t.statut || '').toLowerCase().includes('reuss')).length;
    const pending = sortedTransaction.filter((t: any) => String(t.statut || '').toLowerCase().includes('attente')).length;
    const failed = sortedTransaction.length - success - pending;

    return {
      total: sortedTransaction.length,
      success,
      pending,
      failed,
    };
  }, [sortedTransaction]);

  const getStatusClass = (status: string) => {
    const normalized = String(status || '').toLowerCase();
    if (normalized.includes('réuss') || normalized.includes('reuss')) return 'text-success';
    if (normalized.includes('attente')) return 'text-accent';
    return 'text-error';
  };


  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <Menu />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}

        <div className='mt-32 md:pl-25'>
          <div className='transactions-hero rounded-3xl p-5 md:p-7 mb-5'>
            <h1 className='text-2xl md:text-5xl font-bold'>{tx('transactions.title', 'Mes Transactions')}</h1>
            <p className='text-sm md:text-base mt-2 text-slate-600'>{tx('transactions.subtitle', 'Suivez votre historique financier en temps reel avec des filtres rapides.')}</p>
          </div>

          <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5'>
            <div className='transactions-kpi'>
              <p>{tx('transactions.total', 'Total')}</p>
              <h3>{stats.total}</h3>
            </div>
            <div className='transactions-kpi'>
              <p className='flex items-center gap-1'><CheckCircle2 className='size-4 text-success' /> {tx('transactions.success', 'Reussies')}</p>
              <h3>{stats.success}</h3>
            </div>
            <div className='transactions-kpi'>
              <p className='flex items-center gap-1'><Clock3 className='size-4 text-accent' /> {tx('transactions.pending', 'En attente')}</p>
              <h3>{stats.pending}</h3>
            </div>
            <div className='transactions-kpi'>
              <p className='flex items-center gap-1'><XCircle className='size-4 text-error' /> {tx('transactions.failed', 'Echecs')}</p>
              <h3>{stats.failed}</h3>
            </div>
          </div>

          <div className='mt-3 flex flex-col md:flex-row md:items-center md:justify-end gap-3'>
            <label className='input input-bordered flex items-center gap-2 w-full md:w-80'>
              <Search className='size-4 opacity-70' />
              <input
                type='text'
                className='grow'
                placeholder={tx('transactions.search', 'Rechercher (id, type, statut)')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <select title='Filtrer les transactions par type' className='font-semibold text-sm bg-base-100 py-2 px-4 rounded-xl shadow-lg' value={filtreType} onChange={(e) => { setFiltreType(e.target.value) }}>
              <option value="Tous" >{tx('transactions.allTypes', 'Tous les types')}</option>
              <option value="Abonnement">{tx('transactions.typeSubscription', 'Abonnement')}</option>
              <option value="Demande">{tx('transactions.typeRequest', 'Demande')}</option>
              <option value="Offre">{tx('transactions.typeOffer', 'Offre')}</option>
              <option value="Recharge">{tx('transactions.typeRecharge', 'Recharge')}</option>
            </select>

            <select title='Filtrer les transactions par periode' className='font-semibold text-sm bg-base-100 py-2 px-4 rounded-xl shadow-lg' value={filtrePeriode} onChange={(e) => { setFiltrePeriode(e.target.value) }}>
              <option value="Tous">{tx('transactions.allPeriods', 'Toutes')}</option>
              <option value="jour">{tx('transactions.today', "Aujourd'hui")}</option>
              <option value="semaine">{tx('transactions.week', 'Cette semaine')}</option>
              <option value="mois">{tx('transactions.month', 'Ce mois')}</option>
            </select>
          </div>

          <div className='mt-9 hidden md:block' >
            {sortedTransaction.length === 0 ? null
              : <div className='transactions-table-head bg-secondary grid grid-cols-5 items-center text-sm md:text-base text-base-100 font-semibold rounded-t-2xl'>
                <span className='text-center pl-3 md:pl-0 h-12 content-center-safe'>{tx('transactions.colDate', 'Date')}</span>
                <span className='text-center h-12 content-center-safe'>{tx('transactions.colId', 'Id')}</span>
                <span className='text-center h-12 content-center-safe'>{tx('transactions.colType', 'Type')}</span>
                <span className='text-center h-12 content-center-safe'>{tx('transactions.colAmount', 'Montant')}</span>
                <span className='text-center h-12 content-center-safe'>{tx('transactions.colStatus', 'Statut')}</span>
              </div>
            }


            <div>
              {sortedTransaction.length === 0 ? <div className='text-sm md:text-base'>{tx('transactions.none', 'Aucune transaction disponible.')}</div>
                : sortedTransaction.map((trans: any) => (
                  <div key={trans.id} className='transactions-table-row btn btn-ghost h-14 bg-base-100 grid grid-cols-5 text-xs font-semibold'>
                    <div className='col-start-1 col-end-2 text-center h-12 content-center-safe'>
                      <ul>
                        <li className='md:text-lg'>{formatDate(trans.date)}</li>
                      </ul>
                    </div>
                    <div className='col-start-2 col-end-3 text-center h-12 content-center-safe '>
                      <ul>
                        <li className='md:text-lg'>{trans.id}</li>
                      </ul>
                    </div>
                    <div className='col-start-3 col-end-4 text-center h-12 content-center-safe '>
                      <ul>
                        <li className='md:text-lg'>{trans.type}</li>
                      </ul>
                    </div>
                    <div className='col-start-4 col-end-5 text-center h-12 content-center-safe '>
                      <ul>
                        <li className='md:text-lg'>{trans.montant}</li>
                      </ul>
                    </div>
                    <div className='col-start-5 col-end-6 text-center h-12 content-center-safe'>
                      <ul>
                        <li className={`md:text-lg ${getStatusClass(trans.statut)}`}>{trans.statut}</li>
                      </ul>
                    </div>
                  </div>
                ))
              }
            </div>

          </div>

          <div className='mt-5 md:hidden flex flex-col gap-3'>
            {sortedTransaction.length === 0 ? <div className='text-sm'>{tx('transactions.none', 'Aucune transaction disponible.')}</div> : sortedTransaction.map((trans: any) => (
              <div key={trans.id} className='transactions-card'>
                <div className='flex justify-between items-start'>
                  <div>
                    <h3 className='font-bold text-lg'>#{trans.id}</h3>
                    <p className='text-sm text-slate-600'>{formatDate(trans.date)}</p>
                  </div>
                  <span className={`font-semibold ${getStatusClass(trans.statut)}`}>{trans.statut}</span>
                </div>
                <div className='mt-2 flex justify-between text-sm'>
                  <span className='text-slate-600'>{tx('transactions.colType', 'Type')}</span>
                  <span className='font-semibold'>{trans.type}</span>
                </div>
                <div className='mt-1 flex justify-between text-sm'>
                  <span className='text-slate-600'>{tx('transactions.colAmount', 'Montant')}</span>
                  <span className='font-semibold'>{trans.montant}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/**========================================================================= */}
      </div>
    </>
  )
}

export default PageTransactions