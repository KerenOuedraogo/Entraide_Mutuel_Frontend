import MenuAdmin from '../../components/MenuAdmin'
import { useListTransactionAdmin } from '../../hooks/useTransactions'
import { formatDate } from '../../components/fonctionsUtilitaires';
import { useMemo, useState } from 'react';
import dayjs from 'dayjs';

const PageTransactionsHistoriqAdmin = () => {
  const { listTransactionAdmin } = useListTransactionAdmin();
  const [filtrePeriode, setFiltrePeriode] = useState('Tous')
  const [filtreType, setFiltreType] = useState('Tous')

  const transacFiltres = useMemo(() => {
    return listTransactionAdmin.filter(transac => {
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

      return filtreTypeOk && filtrePeriodeOk;
    });
  }, [listTransactionAdmin, filtreType, filtrePeriode]);

  const sortedTransaction = [...transacFiltres].sort((a, b) => dayjs(b.date).diff(dayjs(a.date)));


  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <MenuAdmin />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}

        <div className='mt-32'>
          <h1 className='text-2xl md:text-5xl md:text-center font-bold'>Historiques des transactions</h1>
          <div className='mt-7 md:px-32 flex justify-end items-center gap-3'>
            <select className='text-sm md:text-base font-semibold bg-base-100 py-2 px-4 rounded-xl shadow-lg' value={filtreType} onChange={(e) => { setFiltreType(e.target.value) }}>
              <option value="" disabled>Type</option>
              <option value="Tous">Tous</option>
              <option value="Abonnement">Abonnement</option>
              <option value="Demande">Demande</option>
              <option value="Offre">Offre</option>
              <option value="Recharge">Recharge</option>
            </select>

            <select className='text-sm md:text-base font-semibold bg-base-100 py-2 px-4 rounded-xl shadow-lg' onChange={(e) => { setFiltrePeriode(e.target.value) }}>
              <option value="" disabled>Période</option>
              <option value="Tous">Toutes</option>
              <option value="jour">Aujourd'hui</option>
              <option value="semaine">Cette semaine</option>
              <option value="mois">Ce mois</option>
            </select>
          </div>

          {
            sortedTransaction.length === 0 ? null
              : <div className='mt-9 text-xs'>
                <div className='bg-secondary grid grid-cols-6 items-center text-base-100 font-semibold rounded-t-2xl -mx-3 md:-mx-0 md:text-sm text-xs'>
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
            sortedTransaction.map((transac, index) => (
              sortedTransaction.length === 0 ? <div className='text-sm md:text-base'>Aucune transaction disponible</div>
                : <div className='btn btn-ghost h-14 bg-base-100 grid grid-cols-6 font-semibold -mx-4 md:-mx-0 md:text-sm text-xs' key={index}>{/**REVOIR CETTE PARTIE pour permettre d'afficher les détails de la transaction*/}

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
                      {
                          transac.statut === "réussie" || transac.statut === "Réussie" ?
                            <li className='md:text-lg text-success'>{transac.statut}</li>
                            : transac.statut === "en attente" || transac.statut === "En attente" ?
                              <li className='md:text-lg text-accent'>{transac.statut}</li>
                              : <li className='md:text-lg text-error '>{transac.statut}</li>
                        }
                    </ul>
                  </div>
                </div>

            ))
          }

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