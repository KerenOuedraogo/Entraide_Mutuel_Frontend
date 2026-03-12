import { CircleCheckBig } from "lucide-react"
import MenuAdmin from "../../components/MenuAdmin"
import AdminBackButton from "../../components/AdminBackButton"

const PageTransactionsDetailsAdmin = () => {
  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <MenuAdmin />

        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}
        <div className='mt-32'>
          <AdminBackButton to='/historique-des-transactions' />

          <div className='flex flex-col gap-3 bg-base-100 px-4 py-5 rounded-2xl shadow-lg border border-b-4 border-secondary md:h-96 md:justify-between md:px-10'>
            <h1 className='font-semibold text-center text-2xl md:text-3xl md:mb-4'>Demande</h1>

            <div className='flex justify-between border-b border-secondary'>
              <span className='md:text-lg'>Effectué par</span>
              <span className='md:text-lg'>claude</span>
            </div>

            <div className='flex justify-between border-b border-secondary'>
              <span className='md:text-lg'>TransactionID</span>
              <span className='md:text-lg'>t55</span>
            </div>

            <div className='flex justify-between border-b border-secondary'>
              <span className='md:text-lg'>Date</span>
              <span className='md:text-lg'>07/05/2025 14:25</span>
            </div>

            <div className='flex justify-between border-b border-secondary'>
              <span className='md:text-lg'>Valeur</span>
              <span className=' font-semibold md:text-lg'>80 Yennenga</span>

            </div>


            <div className='flex justify-between'>
              <span className='md:text-lg'>Statu</span>
              <div className='flex items-center gap-2'>
                <span className='text-success md:text-lg font-semibold'>Réussi</span>
                <CircleCheckBig color='#26a269' size={20} strokeWidth={2.5} />
              </div>
            </div>


            <p className='md:text-lg text-center mt-3 mb-2'>La demande de service a bien été effectué.</p>
          </div>

        </div>
        {/**========================================================================= */}

      </div>
    </>
  )
}

export default PageTransactionsDetailsAdmin