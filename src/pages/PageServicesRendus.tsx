import { useMemo, useState } from "react";
import Menu from "../components/Menu";
import { useListCategorie } from "../hooks/useCategories";
import { useDeleteService, useListService, useListServRendu, useUpdateService } from "../hooks/useServices";
import { Edit, Trash2Icon } from "lucide-react";

const PageServicesRendus = () => {
  const [formData, setFormData] = useState({
    "libelle": null,
    "description": null,
    "montant": null,
    "categorieLibelle": null
  })

  const { servRendus } = useListServRendu();

  const { listCateg } = useListCategorie();

  const { deleteService } = useDeleteService();

  const onDelete = (id: number) => {
    deleteService(id);
  }


 //function pour afficher liste des services de façon distinct et le nombre de fois qu'un service apparait
  const uniqueService = useMemo(()=>{
    const seen = new Map<number, {service:any, count:number}>()
    for (const service of servRendus){
      const id = service.id

      if (seen.has(id)){
        seen.get(id) !.count += 1;
      } else {
        seen.set(id, {service, count:1})
      }
    }
   
    return Array.from(seen.values()).map(({service, count})=>({
      ...service,
      count
    }))
  }, [servRendus])
  

  return (
    <>
      <div className='h-screen overflow-scroll p-5 flex flex-col gap-4 relative top-0 bottom-0'>
        {/**================================== Menu ===================================== */}
        <Menu />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {/**================================== BODY ================================= */}

        <div className='pt-28 md:pl-25'>
          <h1 className='text-xl md:text-3xl font-bold mb-2'>Liste des services offerts</h1>

          {servRendus.length === 0 ? <div className="text-sm md:text-base">Aucun service disponible pour le moment.</div>
          : uniqueService.map((service, index) => (
              //service.status==='En attente' && 
              <div className='flex flex-col md:justify-between gap-3 md:gap-0 p-5 border border-b-4 bg-base-100 rounded-2xl shadow-lg border-secondary mb-3' key={index}>
                <span className="text-secondary text-sm font-semibold font-mono">Ce service a été offert {service.count} fois.</span>
                <div>
                  <h1 className='text-xl font-bold '>{service.libelle}</h1>
                  <h3 className='text-sm text-secondary font-bold'>{service.categorieLibelles}</h3>
                  <p className='wrap-anywhere pt-2'>{service.description}</p>

                </div>

                <span className='mb-2 -mt-2 md:mt-1 text-lg font-semibold'>{service.montant} Yennenga</span>

                <div className='flex flex-col md:flex-row md:justify-end gap-4'>
                 
                  <button className='btn btn-error' onClick={() => (document.getElementById(`suppression_modal_${service.id}`) as HTMLDialogElement).showModal()}>
                    <Trash2Icon color='#fff' />
                    <span className='text-base-100'>Supprimer le service</span>
                  </button>
                </div>

                {/**======== Button & Modal de onfirmation de validation d'un service ======== */}


                {/* <dialog id={`edit_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
                  <div className="modal-box">
                    <h3 className="font-bold text-lg">Modicatication du service selectionnée</h3>
                    <p className="pt-3">Veuillez entrer les nouvelles informations:</p>
                    <div className="modal-action w-full">
                      <form method='dialog' className='w-full space-y-4'>
                        <div className='flex flex-col justify-center'>
                          <span>Titre <span className="text-accent">*</span></span>
                          <input type="text" id="libelle" onChange={(e) => setFormData({ ...formData, libelle: e.target.value })} className="w-full h-14 input z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary " placeholder="Titre du service" defaultValue={service.libelle} />
                        </div>
                        <div className='flex flex-col'>
                          <span>Description <span className="text-accent">*</span></span>
                          <textarea id="description" onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full textarea z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary" placeholder="Description du service" defaultValue={service.description} />
                        </div>
                        <div className='flex flex-col'>
                          <span>Montant <span className="text-accent">*</span></span>
                          <input type="text" id="montant" onChange={(e) => setFormData({ ...formData, montant: Number(e.target.value) })} className="w-full h-14 input z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary" placeholder="Montant du service en Yennenga" defaultValue={service.montant} />
                        </div>
                        <div className='flex flex-col'>
                          <span>Categorie <span className="text-accent">*</span></span>
                          <select id='categorieLibelle' onChange={(e) => setFormData({ ...formData, categorieLibelle: e.target.value })} className='w-full h-14 select z-0 rounded-xl px-3 bg-base-100 border-2 border-secondary' defaultValue={service.categorieLibelle}>
                            {listCateg.map((categorie) => (
                              categorie.active && <option value={categorie.libelle}>{categorie.libelle}</option>
                            ))}
                          </select>
                        </div>
                        <div className='flex flex-col md:flex-row md:justify-end gap-4 mt-5'>
                          <button className='btn btn-secondary' onClick={() => onUpdate(service.id)}> Modifier </button>
                          <button className='btn'> Annuler </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </dialog> */}


                {/*Modal de confirmation avant suppression */}

                <dialog id={`suppression_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
                  <div className="modal-box">
                    <h3 className="font-bold text-lg">Etes-vous sûr de vouloir supprimer ce service ?</h3>
                    <p className="py-4">Appuyer sur le bouton annuler pour annuler la suppression</p>
                    <div className="modal-action">

                      <form method="dialog" className='space-x-3'>
                        <button className='btn btn-error' onClick={() => onDelete(service.id)}>Supprimer</button>
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn">Annuler</button>
                      </form>
                    </div>
                  </div>
                </dialog>

              </div>
            ))}
        </div>
        {/**========================================================================= */}


      </div>
    </>
  )
}

export default PageServicesRendus