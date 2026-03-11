import MenuAdmin from '../../components/MenuAdmin'
import { useListTransactionAdmin } from '../../hooks/useTransactions'
import { formatDate } from '../../components/fonctionsUtilitaires';
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { CheckCircle2, Clock3, Search, XCircle } from 'lucide-react';

const PageTransactionsHistoriqAdmin = () => {
  const { listTransactionAdmin } = useListTransactionAdmin();
  const [filtrePeriode, setFiltrePeriode] = useState('Tous')
  const [filtreType, setFiltreType] = useState('Tous')
  const [search, setSearch] = useState('')

  const transacFiltres = useMemo(() => {
    return listTransactionAdmin.filter((transac: any) => {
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
        String(transac.compteCrediter?.username || '').toLowerCase().includes(query);

      return filtreTypeOk && filtrePeriodeOk && textOk;
    });
  }, [listTransactionAdmin, filtreType, filtrePeriode, search]);

  const sortedTransaction = [...transacFiltres].sort((a: any, b: any) => dayjs(b.date).diff(dayjs(a.date)));

  const stats = useMemo(() => {
    const success = sortedTransaction.filter((t: any) => String(t.statut || '').toLowerCase().includes('réuss') || String(t.statut || '').toLowerCase().includes('reuss')).length;
    const pending = sortedTransaction.filter((t: any) => String(t.statut || '').toLowerCase().includes('attente')).length;
    const failed = sortedTransaction.length - success - pending;
    return { total: sortedTransaction.length, success, pending, failed };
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
        <MenuAdmin />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}

        <div className='mt-32'>
          <div className='transactions-hero rounded-3xl p-5 md:p-7 mb-5'>
            <h1 className='text-2xl md:text-5xl font-bold'>Historique des transactions</h1>
            <p className='text-sm md:text-base mt-2 text-slate-600'>Supervision complete des flux transactionnels de la plateforme.</p>
          </div>

          <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5'>
            <div className='transactions-kpi'>
              <p>Total</p>
              <h3>{stats.total}</h3>
            </div>
            <div className='transactions-kpi'>
              <p className='flex items-center gap-1'><CheckCircle2 className='size-4 text-success' /> Reussies</p>
              <h3>{stats.success}</h3>
            </div>
            <div className='transactions-kpi'>
              <p className='flex items-center gap-1'><Clock3 className='size-4 text-accent' /> En attente</p>
              <h3>{stats.pending}</h3>
            </div>
            <div className='transactions-kpi'>
              <p className='flex items-center gap-1'><XCircle className='size-4 text-error' /> Echecs</p>
              <h3>{stats.failed}</h3>
            </div>
          </div>

          <div className='mt-3 flex flex-col md:flex-row md:items-center md:justify-end gap-3'>
            <label className='input input-bordered flex items-center gap-2 w-full md:w-80'>
              <Search className='size-4 opacity-70' />
              <input
                type='text'
                className='grow'
                placeholder='Rechercher (id, type, utilisateur)'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <select title='Filtrer les transactions admin par type' className='text-sm md:text-base font-semibold bg-base-100 py-2 px-4 rounded-xl shadow-lg' value={filtreType} onChange={(e) => { setFiltreType(e.target.value) }}>
              <option value="Tous">Tous</option>
              <option value="Abonnement">Abonnement</option>
              <option value="Demande">Demande</option>
              <option value="Offre">Offre</option>
              <option value="Recharge">Recharge</option>
            </select>

            <select title='Filtrer les transactions admin par periode' className='text-sm md:text-base font-semibold bg-base-100 py-2 px-4 rounded-xl shadow-lg' value={filtrePeriode} onChange={(e) => { setFiltrePeriode(e.target.value) }}>
              <option value="Tous">Toutes</option>
              <option value="jour">Aujourd'hui</option>
              <option value="semaine">Cette semaine</option>
              <option value="mois">Ce mois</option>
            </select>
          </div>

          <div className='hidden md:block'>
            {
              sortedTransaction.length === 0 ? null
              : <div className='mt-9 text-xs'>
                <div className='bg-secondary grid grid-cols-6 items-center text-base-100 font-semibold rounded-t-2xl -mx-3 md:mx-0 md:text-sm text-xs'>
                  <span className='text-center pl-3 md:pl-0 h-12 content-center-safe'>Date</span>
                  <span className='text-center h-12 content-center-safe'>Id</span>
                  <span className='text-center h-12 content-center-safe'>Type</span>
                  <span className='text-center h-12 content-center-safe'>Montant</span>
                  <span className='text-center h-12 content-center-safe'>Par</span>
                  <span className='text-center h-12 content-center-safe'>Statu</span>
                </div>
              </div>
            }

            {
            sortedTransaction.map((transac: any, index) => (
              sortedTransaction.length === 0 ? <div className='text-sm md:text-base'>Aucune transaction disponible</div>
                : <div className='btn btn-ghost h-14 bg-base-100 grid grid-cols-6 font-semibold -mx-4 md:mx-0 md:text-sm text-xs' key={index}>{/**REVOIR CETTE PARTIE pour permettre d'afficher les détails de la transaction*/}

                  <div className='col-start-1 col-end-2  text-center h-12 content-center-safe '>
                    <ul>
                      <li className='md:text-lg'>{formatDate(transac.date)}</li>
                    </ul>
                  </div>
                  <div className='col-start-2 col-end-3  text-center h-12 content-center-safe '>
                    <ul>
                      <li className='md:text-lg'>{transac.id}</li>
                    </ul>
                  </div>
                  <div className='col-start-3 col-end-4  text-center h-12 content-center-safe '>
                    <ul>
                      <li className='md:text-lg'>{transac.type}</li>
                    </ul>
                  </div>
                  <div className='col-start-4 col-end-5  text-center h-12 content-center-safe '>
                    <ul>
                      <li className='md:text-lg'>{transac.montant}</li>
                    </ul>
                  </div>
                  <div className='col-start-5 col-end-6  text-center h-12 content-center-safe '>
                    <ul>
                      <li className='md:text-lg'>{transac.compteCrediter.username}</li>
                    </ul>
                  </div>
                  <div className='col-start-6 col-end-7  text-center h-12 content-center-safe'>
                    <ul>
                      <li className={`md:text-lg ${getStatusClass(transac.statut)}`}>{transac.statut}</li>
                    </ul>
                  </div>
                </div>

            ))
            }
          </div>

          <div className='mt-5 md:hidden flex flex-col gap-3'>
            {sortedTransaction.length === 0 ? <div className='text-sm'>Aucune transaction disponible</div> : sortedTransaction.map((transac: any) => (
              <div key={transac.id} className='transactions-card'>
                <div className='flex justify-between items-start'>
                  <div>
                    <h3 className='font-bold text-lg'>#{transac.id}</h3>
                    <p className='text-sm text-slate-600'>{formatDate(transac.date)}</p>
                  </div>
                  <span className={`font-semibold ${getStatusClass(transac.statut)}`}>{transac.statut}</span>
                </div>
                <div className='mt-2 flex justify-between text-sm'>
                  <span className='text-slate-600'>Type</span>
                  <span className='font-semibold'>{transac.type}</span>
                </div>
                <div className='mt-1 flex justify-between text-sm'>
                  <span className='text-slate-600'>Montant</span>
                  <span className='font-semibold'>{transac.montant}</span>
                </div>
                <div className='mt-1 flex justify-between text-sm'>
                  <span className='text-slate-600'>Par</span>
                  <span className='font-semibold'>{transac.compteCrediter?.username || '-'}</span>
                </div>
              </div>
            ))}
          </div>

          {/* <div className='btn btn-ghost h-14 bg-base-100 grid grid-cols-6 font-semibold -mx-4 md:-mx-0 md:text-sm text-xs'>

              <div className='col-start-1 col-end-2  text-center h-12 content-center-safe '>
                <ul>
                  <li className='md:text-lg'>02/04/2025</li>
                </ul>
              </div>
              <div className='col-start-2 col-end-3  text-center h-12 content-center-safe '>
                <ul>
                  <li className='md:text-lg'>t20</li>
                </ul>
              </div>
              <div className='col-start-3 col-end-4  text-center h-12 content-center-safe '>
                <ul>
                  <li className='md:text-lg'>Demande</li>
                </ul>
              </div>
              <div className='col-start-4 col-end-5  text-center h-12 content-center-safe '>
                <ul>
                  <li className='md:text-lg'>18</li>
                </ul>
              </div>
              <div className='col-start-5 col-end-6  text-center h-12 content-center-safe '>
                <ul>
                  <li className='md:text-lg'>claude</li>
                </ul>
              </div>
              <div className='col-start-6 col-end-7  text-center h-12 content-center-safe'>
                <ul>
                  <li className='md:text-lg text-error '>Echec</li>
                </ul>
              </div>
            </div> */}

        </div>
      </div>

      {/**========================================================================= */}
    </>
  )
}

export default PageTransactionsHistoriqAdmin