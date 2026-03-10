import { useEffect, useMemo, useState } from 'react'
import Menu from '../components/Menu';
import { useListTransaction } from '../hooks/useTransactions';
import { formatDate } from '../components/fonctionsUtilitaires';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';


const PageTransactions = () => {

  const { listTransaction, errorListTransaction } = useListTransaction()

  useEffect(() => {
    if (errorListTransaction) toast.error("Une erreur est survenue lors de l'affichage de vos transactions")
  }, [errorListTransaction])


  const [filtrePeriode, setFiltrePeriode] = useState('Tous')
  const [filtreType, setFiltreType] = useState('Tous')

  const transacFiltres = useMemo(() => {
    return listTransaction.filter(transac => {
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
  }, [listTransaction, filtreType, filtrePeriode]);

  const sortedTransaction = [...transacFiltres].sort((a, b) => dayjs(b.date).diff(dayjs(a.date)));


  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <Menu />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}

        <div className='mt-32 md:pl-25'>
          <h1 className='text-2xl md:text-5xl md:text-center font-bold'>Mes Transactions</h1>
          <div className='mt-7 md:px-32 flex justify-end items-center gap-3'>
            <select className='font-semibold text-sm bg-base-100 py-2 px-4 rounded-xl shadow-lg' onChange={(e) => { setFiltreType(e.target.value) }}>
              <option value="" disabled>Types</option>
              <option value="Tous" >Tous</option>
              <option value="Abonnement">Abonnement</option>
              <option value="Demande">Demande</option>
              <option value="Offre">Offre</option>
              <option value="Recharge">Recharge</option>
            </select>

            <select className='font-semibold text-sm bg-base-100 py-2 px-4 rounded-xl shadow-lg' onChange={(e) => { setFiltrePeriode(e.target.value) }}>
              <option value="" disabled>Périodes</option>
              <option value="Tous">Toutes</option>
              <option value="jour">Aujourd'hui</option>
              <option value="semaine">Cette semaine</option>
              <option value="mois">Ce mois</option>
            </select>
          </div>

          <div className='mt-9' >
            {sortedTransaction.length === 0 ? null
              : <div className='bg-secondary grid grid-cols-5 items-center text-sm md:text-base text-base-100 font-semibold rounded-t-2xl -mx-3 md:-mx-0'>
                <span className='text-center pl-3 md:pl-0 h-12 content-center-safe'>Date</span>
                <span className='text-center h-12 content-center-safe'>Id</span>
                <span className='text-center h-12 content-center-safe'>type</span>
                <span className='text-center h-12 content-center-safe'>Montant</span>
                <span className='text-center h-12 content-center-safe'>Statu</span>
              </div>
            }


            <div>
              {sortedTransaction.length === 0 ? <div className='text-sm md:text-base'>Aucune transaction disponible.</div>
                : sortedTransaction.map((trans) => (
                  <div className='btn btn-ghost h-14 bg-base-100 grid grid-cols-5 text-xs font-semibold -mx-4 md:-mx-0 '>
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
                        {
                          trans.statut === "réussie" || trans.statut === "Réussie" ?
                            <li className='md:text-lg text-success'>{trans.statut}</li>
                            : trans.statut === "en attente" || trans.statut === "En attente" ?
                              <li className='md:text-lg text-accent'>{trans.statut}</li>
                              : <li className='md:text-lg text-error '>{trans.statut}</li>
                        }
                      </ul>
                    </div>
                  </div>
                ))
              }
            </div>

            {/*             
            <Link to="/details-transaction" className='btn btn-ghost h-14 bg-base-100 grid grid-cols-5 text-xs font-semibold -mx-4 md:-mx-0'>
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
              <div className='col-start-5 col-end-6  text-center h-12 content-center-safe'>
                <ul>
                  <li className='md:text-lg text-success '>Réussi</li>
                </ul>
              </div>
            </Link>
 */}

          </div>
        </div>

        {/**========================================================================= */}
      </div>
    </>
  )
}

export default PageTransactions