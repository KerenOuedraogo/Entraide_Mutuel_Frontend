import React, { useState } from 'react'
import Menu from '../components/Menu'
import { useListServDemande } from '../hooks/useServices';
import { useConfirmServiceRendu, useRequestService } from '../hooks/useTransactions';
import { HelpingHand, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import { truncate } from '../components/fonctionsUtilitaires';

const PageServiceDemandeNonRendu = () => {

  const { servDemandes } = useListServDemande();
  console.log(servDemandes)

  const [formDataRequest, setFormDataRequest] = useState({
    "idDemande": 0,
    "montant": 0
  })

  const { confirmServiceRendu, successConfirmServiceRendu, errorConfirmServiceRendu, errorWithStatuConfirmServiceRendu } = useConfirmServiceRendu()

  React.useEffect(() => {
    if (successConfirmServiceRendu) {
      toast.success("Votre confirmation a été effectué avec succès")
      setTimeout(() => {
        window.location.reload()
      }, 2000)
    }
    if (errorConfirmServiceRendu) {
      toast.error("Une erreur est survenue pendant votre confirmation, veuillez réessayer plus tard...")
    }
  }, [successConfirmServiceRendu, errorConfirmServiceRendu])

  console.log(formDataRequest)

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <Menu />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}
        <div className='pt-28 md:pl-25'>
          {errorWithStatuConfirmServiceRendu && <div className='bg-error/40 text-sm font-semibold text-error p-3 rounded-field'>{errorWithStatuConfirmServiceRendu}</div>}

          <h1 className='text-xl md:text-3xl font-bold mb-2'>Liste des services demandés non rendus</h1>

          <div className='flex gap-5 flex-wrap'>
            {servDemandes.length === 0 ? <div className="text-sm md:text-base">Aucun service disponible pour le moment.</div>
              : servDemandes.map((service, index) => (
                //service.status==='En attente' && 
                <div className='md:w-lg flex flex-col md:justify-between gap-3 md:gap-0 p-5 border border-b-4 bg-base-100 rounded-2xl shadow-lg border-secondary mb-3' key={index}>
                  <div className=''>
                    <h1 className='text-lg md:text-xl font-bold '>{service.libelle}</h1>
                    <h3 className='text-sm text-secondary font-bold'>{service.categorieLibelles}</h3>
                    <p className='wrap-anywhere pt-2'>{truncate(service.description, 180)}</p>
                    <span className='-mt-2 md:mt-1 text-lg font-semibold'>{service.montant} Yennenga</span>
                  </div>

                  <div className=' flex flex-col md:justify-between '>
                    <div className='mt-4 mb-2 md:mr-28'>
                      <h3 className='text-lg font-semibold'>Contact du vendeur:</h3>
                      <span className='text-secondary font-bold'>{service.vendeurUsername}</span>
                      <span className='flex items-center gap-1 text-2xl font-medium'>
                        <Phone />
                        <span className='font-mono'>{service.contact}</span>
                      </span>
                    </div>

                    <div className='flex flex-col md:flex-row md:justify-end gap-4'>
                      <button className='btn btn-sm md:btn-md btn-accent'
                        onClick={() => {
                          (document.getElementById(`payement_confirm_modal_${service.id}`) as HTMLDialogElement).showModal();
                          setFormDataRequest({
                            montant: service.montant,
                            idDemande: service.idDemande
                          })
                        }}>
                        {/* <Trash2Ico color='#fff' /> */}
                        <span className='text-base-100'>Je confirme que ce service m'a été rendu</span>
                      </button>
                    </div>
                  </div>

                  {/*Modal de confirmation de nouvel demande du service */}
                  <dialog id={`payement_confirm_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
                    <div className="modal-box">
                      <h3 className="font-bold text-xl text-">Confirmation de service </h3>
                      <p className="py-4 text-">En cliquant sur confirmer, vous confirmer que ce service vous a été rendu. <br /> Le somme de {service.montant} Yennenga sera déduite <br className='md:hidden' /> de votre solde.</p>
                      <div className="modal-action">
                        <form method="dialog" className='flex w-full justify-between gap-3 px-7'>
                          <button className='btn btn-sm md:btn-md btn-secondary w-1/3 text-base-100' onClick={() => { confirmServiceRendu(formDataRequest) }}>Confirmer</button>
                          <button className="btn btn-sm md:btn-md btn-neutral w-1/3 text-base-100">Annuler</button>
                        </form>
                      </div>
                    </div>
                  </dialog>

                </div>
              ))}
          </div>
        </div>

        {/**========================================================================= */}
      </div >
    </>
  )
}

export default PageServiceDemandeNonRendu