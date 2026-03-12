import { ArrowRightLeft, CheckCheck, HandHelping, UserCheck, Users, UserX, X } from 'lucide-react'
import MenuAdmin from '../../components/MenuAdmin'
import CourbeYennenga from '../../components/CourbeYennenga'
import { useListUsers } from '../../hooks/useUtilisateurs'
import { useListTransactionAdmin } from '../../hooks/useTransactions'
import { useListService } from '../../hooks/useServices'
import { useGetYennenga } from '../../hooks/useYennenga'
import AdminBackButton from '../../components/AdminBackButton'

const PageStatistiquesAdmin = () => {
  const { listUsers } = useListUsers();

  const nbreUsersActif = listUsers.filter((user) => user.actif).length
  const nbreUsersInactif = listUsers.filter((user) => !user.actif).length

  const { valeurYennenga } = useGetYennenga();

  const { listServ } = useListService();

  const nbreServiceValide = listServ.filter((service) => service.status === "validé").length
  const nbreServiceRefuse = listServ.filter((serv) => serv.status === "Refuser").length
  const nbreServiceAttente = listServ.filter((serv) => serv.status === "en attente").length

  const { listTransactionAdmin } = useListTransactionAdmin();
  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      <MenuAdmin />
      <div className='mt-32'>
        <AdminBackButton to='/tableau-de-bord-admin' />

        <h1 className='text-2xl md:text-3xl font-semibold mb-5'>Statistiques de la plateforme</h1>
        <div className="flex flex-col p-3">
          <h1 className="md:text-2xl text-xl font-semibold mb-3">Utilisateurs</h1>
          <div className='flex flex-col sm:flex-row sm:flex-wrap justify-center xl:justify-start gap-5'>
            <div className='border border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 xl:min-w-72  max-h-32 p-4 bg-base-100 flex flex-col items-center justify-center'>
              <h3 className='text-lg text-secondary font-semibold'>Utilisateurs Inscrits</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{listUsers.length}</span>
                <Users className='size-9' />
              </div>
            </div>
            <div className='border border-b-6 border-secondary rounded-2xl shadow-lg xl:min-w-72 min-w-56 max-h-32 p-4 bg-base-100 flex flex-col items-center justify-center'>
              <h3 className='text-lg text-secondary font-semibold'>Utilisateurs Actifs</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{nbreUsersActif}</span>
                <UserCheck className='size-9' />
              </div>
            </div>
            <div className='border border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 xl:min-w-72 max-h-32 p-4 bg-base-100 flex flex-col items-center justify-center'>
              <h3 className='text-lg text-secondary font-semibold'>Utilisateurs Inactifs</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{nbreUsersInactif}</span>
                <UserX className='size-9' />
              </div>
            </div>

          </div>
        </div>

        <div className="flex flex-col p-3">
          <h1 className="md:text-2xl text-xl font-semibold mb-3">Yennenga</h1>
          <div className='flex justify-between items-center bg-base-100 p-3 text-lg text-secondary font-semibold h-18 rounded-2xl border border-b-6'>
            <span>Coût actuel</span>
            <span>{valeurYennenga} Fcfa</span>
          </div>
          <CourbeYennenga />
        </div>

        <div className="flex flex-col  p-3">
          <h1 className="md:text-2xl text-xl font-semibold mb-3">Services</h1>
          <div className='flex flex-col gap-5'>

            <div className='border border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 h-fit xl:h-32 p-4 bg-base-100 flex justify-between items-center'>
              <h3 className='text-lg text-secondary font-semibold'>Services proposés</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{listServ.length}</span>
                <HandHelping className='size-9' />
              </div>
            </div>
            <div className='border border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 h-fit xl:h-32 p-4 bg-base-100  flex justify-between items-center'>
              <h3 className='text-lg text-secondary font-semibold'>Services en attente</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{nbreServiceAttente}</span>
                <HandHelping className='size-9' />
              </div>
            </div>
            <div className='border border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 h-fit xl:h-32 p-4 bg-base-100  flex justify-between items-center'>
              <h3 className='text-lg text-secondary font-semibold'>Services validés</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{nbreServiceValide}</span>
                <CheckCheck className='size-9' />
              </div>
            </div>
            <div className='border border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 h-fit xl:h-32 p-4 bg-base-100  flex justify-between items-center'>
              <h3 className='text-lg text-secondary font-semibold'>Services refusés</h3>
              <div className='flex items-center justify-around gap-3'>
                <span className='text-4xl md:text-5xl font-bold'>{nbreServiceRefuse}</span>
                <X className='size-9' />
              </div>
            </div>

          </div>
        </div>
        <div className="flex flex-col p-3">
          <h1 className="md:text-2xl text-xl font-semibold mb-3">Transactions</h1>
          <div className='border border-b-6 border-secondary rounded-2xl shadow-lg min-w-56 xl:max-w-lg h-fit p-4 bg-base-100 flex flex-col items-center'>
            <h3 className='text-lg text-secondary font-semibold'>Total</h3>
            <div className='flex items-center justify-around gap-3'>
              <span className='text-4xl md:text-5xl font-bold'>{listTransactionAdmin.length}</span>
              <ArrowRightLeft className='size-9' />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PageStatistiquesAdmin