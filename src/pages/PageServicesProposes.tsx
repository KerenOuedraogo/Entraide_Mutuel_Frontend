import { useListServPropose } from '../hooks/useServices';
import Menu from '../components/Menu';
import SingleServicePropose from '../components/SingleServicePropose';
import MenuAdmin from '../components/MenuAdmin';

const PageServicesProposes = () => {

  const { servProposes, errorServProposes } = useListServPropose();

  console.log(servProposes);

  const role = sessionStorage.getItem("role");

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin />}
        {role === "Utilisateur" && <Menu />}
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}

        <div className='pt-28 md:pl-25'>
          {errorServProposes && <div className='border p-3 mb-3 rounded-2xl text-sm text-error font-semibold bg-error/20'>Une erreur est survenue lors du chargement de la liste</div>}
          <h1 className='text-xl md:text-3xl font-bold mb-2'>Liste des services proposés</h1>
          {servProposes.length === 0 ? <div className='text-sm md:text-base mt-5'>Vous n'avez proposé aucun service pour le moment.</div>
            : <div className='flex flex-col md:flex-row flex-wrap gap-5'>
              {servProposes.map((service) => (
                <SingleServicePropose key={service.id} service={service} />
              ))}
            </div>
          }
        </div>
        {/**========================================================================= */}


      </div>
    </>
  )
}

export default PageServicesProposes