import React, { useMemo, useState } from "react";
import { useListServDemande, useListService } from "../hooks/useServices";
import Menu from "../components/Menu";
import { ArrowRightCircle, CircleDollarSign, HelpingHand } from "lucide-react";
import { useRequestService } from "../hooks/useTransactions";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const PageServicesDemandes = () => {

  const { servDemandes } = useListServDemande();

  const { requestService, successRequestServ, errorRequestServ, errorWithStatuRequestServ } = useRequestService()

  React.useEffect(() => {
    if (successRequestServ) toast.success("Votre demande de service a été effectué avec succès!")
    if (errorRequestServ) toast.error("Une erreur est survenue, nous n'avons pas pu effectué votre demande de service")
  }, [successRequestServ, errorRequestServ])

  //function pour afficher liste des services de façon distinct et le nombre de fois qu'un service apparait
  const uniqueService = useMemo(() => {
  const seen = new Map<number, { service: any, count: number }>();

  for (const service of servDemandes) {
    if (service.statusDemande !== "Rendu") continue; // filtre ici

    const id = service.idService;

    if (seen.has(id)) {
      seen.get(id)!.count += 1;
    } else {
      seen.set(id, { service, count: 1 });
    }
  }

  return Array.from(seen.values()).map(({ service, count }) => ({
    ...service,
    count,
  }));
}, [servDemandes]);

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        <Menu />
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}



        {/**================================== BODY ================================= */}

        <div className='pt-28 md:pl-25'>
          {errorWithStatuRequestServ && <div className='w-full border p-4 mb-3 bg-error/25 rounded-2xl text-error font-semibold'>{errorWithStatuRequestServ}</div>}
          <h1 className='text-xl md:text-3xl font-bold mb-2'>Liste des services demandés</h1>

          <Link to="/services-non-rendus">
            <div className='outline-2 outline-offset-2 outline-secondary rounded-3xl flex justify-between items-end h-20 md:h-38 md:w-fit px-4 pb-3 mb-5 bg-gradient-to-r from-blue-700 via-blue-400 to-blue-400'>
              <h1 className='md:text-2xl text-base-100 font-mono font-semibold m:pb-2'>Services Demandés Non Rendus</h1>
              <ArrowRightCircle color='#fff' className='md:hidden' />
            </div>
          </Link>
          {servDemandes.length === 0 ? <div className="text-sm md:text-base">Aucun service disponible pour le moment.</div>
            : uniqueService.map((service, index) => (
              service.statusDemande ==="Rendu" && 
              <div className='flex flex-col md:justify-between gap-3 md:gap-0 p-5 border border-b-4 bg-base-100 rounded-2xl shadow-lg border-secondary mb-3' key={index}>
                <span className="text-secondary text-sm font-semibold font-mono">Ce service a été demandé {service.count} fois.</span>
                <div>
                  <h1 className='text-lg md:text-xl font-bold '>{service.libelle}</h1>
                  <h3 className='text-sm text-secondary font-bold'>{service.categorieLibelle}</h3>
                  <p className='wrap-anywhere pt-2'>{service.description}</p>

                </div>

                <span className='mb-2 -mt-2 md:mt-1 text-lg font-semibold'>{service.montant} Yennenga</span>

                <div className='flex flex-col md:flex-row md:justify-end gap-4'>
                  <button className='btn btn-sm md:btn-md btn-accent'
                    onClick={() => {
                      (document.getElementById(`payement_confirm_modal_${service.id}`) as HTMLDialogElement).showModal();
                    }}>
                    {/* <Trash2Ico color='#fff' /> */}
                    <span className='text-base-100'>Demander à nouveau</span>
                  </button>
                </div>

                {/*Modal de confirmation de nouvel demande du service */}

                <dialog id={`payement_confirm_modal_${service.id}`} className="modal modal-bottom sm:modal-middle">
                  <div className="modal-box">
                    <div className='w-full flex justify-center mb-2'>
                      <HelpingHand size={45} color='#e5a50a' />
                    </div>
                    <h3 className="font-bold text-xl text-center">Demande de service </h3>
                    <p className="py-4 text-center">Etes-vous sûr de vouloir effectuer cette action? <br /> Le somme de {service.montant} Yennenga sera déduite <br className='md:hidden' /> de votre solde.</p>
                    <div className="modal-action">
                      <form method="dialog" className='flex w-full justify-between gap-3 px-7'>
                        <button className='btn btn-sm md:btn-md btn-success w-1/3 text-base-100' onClick={() => { requestService({idService: service.id, montant: service.montant}) }}>Demander</button>
                        <button className="btn btn-sm md:btn-md btn-error w-1/3 text-base-100">Annuler</button>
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

export default PageServicesDemandes