import React, { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useDeleteService, useFindServById } from '../hooks/useServices';
import { ChevronDown, ChevronUp, Circle, CircleDollarSign, CircleUserRound, Handshake, HelpingHand, Home, MessageCircleHeart, MessageSquare, RadioTower, ScrollText, Settings, ShieldAlert, Trash2, X } from 'lucide-react';
import Menu from '../components/Menu';
import { useGetPhotoServ } from '../hooks/usePhotos';
import MenuAdmin from '../components/MenuAdmin';
import { useListNote, useListSignal, useNotation, useSignalisation } from '../hooks/useAvis';
import toast from 'react-hot-toast';
import { useRequestService } from '../hooks/useTransactions';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import PriceDisplay from '../components/PriceDisplay';
import { formatServiceCategories, formatServiceDescription } from '../components/fonctionsUtilitaires';

const PageServiceDetails = () => {
  const role = sessionStorage.getItem("role");

  const { id } = useParams();

  const idAsNumber = Number(id);

  const { servById, loadingServById, errorServById } = useFindServById(idAsNumber);

  const { photoService } = useGetPhotoServ(servById.photo)

  const formulaireNoteSchema = yup.object({
    appreciation: yup.string().required("Vous devez sélectionner un élément pour noter ce service")
  })
  const {
    register: registerNote,
    handleSubmit: handleSubmitNote,
    formState: { errors: errorNote },
  } = useForm({
    resolver: yupResolver(formulaireNoteSchema)
  })

  const formulaireSignalSchema = yup.object({
    motif: yup.string().required("Vous devez entrer un motif pour signaler ce service")
  })
  const {
    register: registerSignal,
    handleSubmit: handleSubmitSignal,
    formState: { errors: errorSignal },
  } = useForm({
    resolver: yupResolver(formulaireSignalSchema)
  })

  const [formDataMotif, setFormDataMotif] = useState<{
    motif: string | null,
    serviceId: number | string
  }>({
    "motif": null,
    "serviceId": 0
  })

  const [formDataNotation, setFormDataNotation] = useState<{
    appreciation: string | null,
    serviceId: number | string
  }>({
    "appreciation": null,
    "serviceId": 0
  })

  const [formDataRequest, setFormDataRequest] = useState({
    "idService": 0,
    "montant": 0
  })

  const { requestService, successRequestServ, errorRequestServ, errorWithStatuRequestServ } = useRequestService()

  const { noterService, successNotation, errorNotation } = useNotation();

  const { signalerService, successSignalisation, errorSignalisation } = useSignalisation();

  const { deleteService, successDelete, errorDelete } = useDeleteService();

  const { listSignal } = useListSignal(servById.id);
  const { listNote } = useListNote(servById.id);

  const uniqueNote = useMemo(() => {
    const seen = new Map<number, { note: any, count: number }>()
    for (const note of listNote) {
      const appreciation = note.appreciation

      if (seen.has(appreciation)) {
        seen.get(appreciation)!.count += 1;
      } else {
        seen.set(appreciation, { note, count: 1 })
      }
    }

    return Array.from(seen.values()).map(({ note, count }) => ({
      ...note,
      count
    }))
  }, [listNote])

  const onSubmitNote = (data) => {
    noterService({ ...data, serviceId: servById.id });
  };

  const onSubmitSignal = (data) => {
    signalerService({ ...data, serviceId: servById.id });
  };

  const navigate = useNavigate();

  React.useEffect(() => {
    if (successNotation) {
      toast.success("Votre note a été pris en compte avec succès");
      (document.getElementById(`noter_service_${servById.id}`) as HTMLDialogElement).close();
    }
    if (errorNotation) toast.error("Une erreur est survenue, nous n'avons pas pu prendre en compte votre note")
    if (successSignalisation) {
      toast.success("Votre signalisation a été pris en compte avec succès");
      (document.getElementById(`signaler_service_${servById.id}`) as HTMLDialogElement).close();
    }
    if (errorSignalisation) toast.error("Une erreur est survenue, nous n'avons pas pu prendre en compte votre signalisation")
    if (successRequestServ) {
      toast.success("Votre demande de service a été effectué avec succès!")
      setTimeout(()=>{
        navigate("/services-non-rendus")
      }, 3000)
    }
      if (errorRequestServ) toast.error("Une erreur est survenue, nous n'avons pas pu effectué votre demande de service")
    if (successDelete) toast.success("La suppression de ce service a été effectuée avec succès")
    if (errorDelete) toast.error("Une erreur est survenue lors de la suppression du service")
  }, [successNotation, errorNotation, successSignalisation, errorSignalisation, successRequestServ, errorRequestServ, servById, successDelete, errorDelete])

  const [motifOpen, setMotifOpen] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)

  const categorieLibelles = formatServiceCategories(servById.categorieLibelles);
  const descriptionAffichee = formatServiceDescription(servById.description, servById.libelle, servById.categorieLibelles);

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        {/**================================== Menu ===================================== */}
        {(role === "Admin" || role === "Super admin") && <MenuAdmin />}
        {role === 'Utilisateur' && <Menu />}
        {/**================================== FIN DU MENU RESPONSIVE COMPLET ================================= */}

        {loadingServById && (
          <div className='mt-18 md:mt-32 flex justify-center items-center h-64'>
            <span className='loading loading-spinner loading-lg text-primary'></span>
          </div>
        )}

        {errorServById && !loadingServById && (
          <div className='mt-18 md:mt-32 flex justify-center items-center h-64'>
            <div className='text-center text-error'>
              <p className='text-lg font-semibold'>Impossible de charger le service</p>
              <p className='text-sm'>{errorServById}</p>
              <button className='btn btn-sm btn-primary mt-4' onClick={() => navigate(-1)}>Retour</button>
            </div>
          </div>
        )}

        {!loadingServById && !errorServById && servById.id && (
        <>
        {/**====================================== BODY ======================================== */}

        <div className='mt-18 md:mt-32 md:pl-25 md:flex md:flex-col justify-center h-full items-center'>

          <div className='mt-7 lg:mt-0 space-y-2 lg:space-y-0 border-b-16 border-secondary px-7 lg:px-12 pt-7 xl:pt-0 pb-14 xl:pb-0 xl:py-24 bg-base-100 rounded-2xl md:rounded-4xl shadow-xl lg:w-4/5 lg:h-4/5 flex flex-col lg:flex-row justify-center items-center gap-3 lg:gap-12'>
            <div className='lg:w-1/3 lg:h-full rounded-2xl'>
              {photoService ? (
                <img src={photoService} alt={servById.libelle} className='w-full h-full object-cover rounded-2xl' />
              ) : (
                <div className='w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm rounded-2xl'>
                  Aucune photo
                </div>
              )}
            </div>
            <div className='lg:w-2/3 lg:py-16'>
              <h1 className='text-xl md:text-4xl font-bold'>{servById.libelle}</h1>
              <div className='flex flex-wrap gap-2 pt-1'>
                {categorieLibelles.map((categorie) => (
                  <span key={categorie} className='badge badge-sm md:badge-md'>
                    {categorie}
                  </span>
                ))}
              </div>
              <p className='pt-2 md:text-xl text-justify font-serif'>{descriptionAffichee}</p>
              <p className='text-sm md:text-lg my-3'>publié par <span className='text-secondary text-sm md:text-base font-semibold'>{servById.vendeurUsername}</span></p>
              <div className='my-4'>
                <PriceDisplay basePrice={servById.montant} showCommission={true} size="lg" />
              </div>

              {role === 'Utilisateur' &&
                <div className='flex justify-between items-center gap-3 pt-4 md:pt-7'>
                  <div className='flex flex-row gap-1 md:gap-2'>
                    <button className='btn btn-sm md:btn-md btn-primary bg-base-100 rounded-xl p-2 text-primary md:w-28'
                      onClick={() => {
                        (document.getElementById(`noter_service_${servById.id}`) as HTMLDialogElement).showModal();
                        setFormDataNotation({
                          appreciation: "",
                          serviceId: servById.id
                        })
                      }}>
                      Noter
                    </button>
                    <button className='btn btn-sm md:btn-md btn-error bg-base-100 rounded-xl p-2 text-error md:w-28'
                      onClick={() => {
                        (document.getElementById(`signaler_service_${servById.id}`) as HTMLDialogElement).showModal();
                        setFormDataMotif({
                          motif: "",
                          serviceId: servById.id
                        })
                      }}>
                      Signaler
                    </button>
                    {servById.idVendeur && (
                      <button className='btn btn-sm md:btn-md btn-info bg-base-100 rounded-xl p-2 text-info md:w-28'
                        onClick={() => {
                          navigate('/messagerie', {
                            state: {
                              startConversationWith: servById.idVendeur,
                              serviceContext: servById.libelle
                            }
                          });
                        }}>
                        <MessageSquare size={16} />
                        Contacter
                      </button>
                    )}
                  </div>

                  <button className='flex justify-between btn md:btn-lg btn-accent'
                    onClick={() => {
                      (document.getElementById(`payement_confirm_modal_${servById.id}`) as HTMLDialogElement).showModal()
                      setFormDataRequest({
                        idService: servById.id,
                        montant: servById.montant
                      })
                    }}>
                    <span className='text-base-100'>Demander</span>
                    <HelpingHand color='#fff' />
                  </button>
                </div>
              }


              {/**===== Modal de confirmation de demande de service ===== */}
              <dialog id={`payement_confirm_modal_${servById.id}`} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                  <div className='w-full flex justify-center mb-2'>
                    <HelpingHand size={36} color='#e5a50a' />
                  </div>
                  <h3 className="font-bold md:text-xl text-center">Demande de service </h3>
                  <p className="py-4 text-sm md:text-base text-center">Etes-vous sûr de vouloir effectuer cette action? <br /> Le somme de {servById.montant} Yennenga sera déduite <br className='md:hidden' /> de votre solde.</p>
                  <div className="modal-action">
                    <form method="dialog" className='flex w-full justify-between gap-3 px-7'>
                      <button className='btn btn-sm md:btn-md btn-success w-1/3 text-base-100' onClick={() => { requestService({idService: servById.id, montant: servById.montant}) }}>Demander</button>
                      {/* if there is a button in form, it will close the modal */}
                      <button className="btn btn-sm md:btn-md btn-error w-1/3 text-base-100">Annuler</button>
                    </form>
                  </div>
                </div>
              </dialog>

              {/**===== Modal pour noter un service ===== */}
              <dialog id={`noter_service_${servById.id}`} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                  <div className='w-full flex justify-center mb-2'>
                    <MessageCircleHeart size={36} color='#e5a50a' />
                  </div>
                  <h3 className="font-bold md:text-xl text-center">Noter ce service </h3>
                  <p className="py-4 text-sm md:text-base text-center">Veuillez sélectionner la note que vous voulez attribuer au service</p>
                  <div className="modal-action flex flex-col">
                    <form method="dialog" className='flex flex-col w-full gap-3 px-7' onSubmit={handleSubmitNote(onSubmitNote)}>
                      <div>
                        <select className='select select-sm md:select-md w-full' {...registerNote("appreciation")} >
                          <option value="">-- Choisir votre appréciation --</option>
                          <option value="Excellent">Excellent</option>
                          <option value="Bien">Bien</option>
                          <option value="Passable">Passable</option>
                          <option value="Mauvais">Mauvais</option>
                        </select>
                        {errorNote.appreciation && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errorNote.appreciation.message}</div>}
                      </div>
                      <button className='btn btn-sm md:btn-md btn-success text-base-100' type='submit'>Noter</button>
                      {/* if there is a button in form, it will close the modal */}
                    </form>
                    <button className="btn btn-sm md:btn-md bg-gray-400 text-base-100 mx-7" onClick={() => (document.getElementById(`noter_service_${servById.id}`) as HTMLDialogElement).close()}>Fermer</button>
                  </div>
                </div>
              </dialog>

              {/**===== Modal pour signaler un service ===== */}
              <dialog id={`signaler_service_${servById.id}`} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                  <div className='w-full flex justify-center mb-2'>
                    <ShieldAlert size={36} color='#e5a50a' />
                  </div>
                  <h3 className="font-bold md:text-xl text-center">Signaler ce service </h3>
                  <p className="py-4 text-sm md:text-base text-center">Veuillez entrer un motif pour justifier le signalement de ce service.</p>
                  <div className="modal-action flex flex-col">
                    <form method="dialog" className='flex flex-col w-full justify-between gap-3 px-7' onSubmit={handleSubmitSignal(onSubmitSignal)}>
                      <div>
                        <input
                          type="text"
                          {...registerSignal("motif")}
                          placeholder="Motif"
                          className="input input-sm md:input-md input-bordered w-full text-center text-base md:text-lg tracking-widest"
                        />
                        {errorSignal.motif && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errorSignal.motif.message}</div>}
                      </div>
                      <button className='btn btn-sm md:btn-md btn-error text-base-100' type='submit'>Signaler</button>
                      {/* if there is a button in form, it will close the modal */}
                    </form>
                    <button className="btn btn-sm md:btn-md bg-gray-400 text-base-100 mx-7" onClick={() => (document.getElementById(`signaler_service_${servById.id}`) as HTMLDialogElement).close()}>Fermer</button>
                  </div>
                </div>
              </dialog>

              {/**Modal de confirmation de suppression */}
              <dialog id={`suppression_modal_${servById.id}`} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                  <h3 className="font-bold text-lg">Etes-vous sûr de vouloir supprimer ce service ?</h3>
                  <p className="py-4">Appuyer sur le bouton supprimer pour confirmer la suppression.</p>
                  <div className="modal-action">

                    <form method="dialog" className='space-x-3'>
                      <button className='btn btn-sm md:btn-md btn-error' onClick={() => deleteService(servById.id)}>Supprimer</button>
                      {/* if there is a button in form, it will close the modal */}
                      <button className="btn btn-sm md:btn-md">Annuler</button>
                    </form>
                  </div>
                </div>
              </dialog>

              {errorWithStatuRequestServ && <div className='w-full border p-4 mt-3 bg-error/25 rounded-2xl text-error text-sm md:text-base font-semibold'>{errorWithStatuRequestServ}</div>}

              {(role === "Admin" || role === "Super admin") && servById.status === "validé" &&
                <div>
                  <div className='mt-3 text-sm md:text-lg border-b'>
                    <div className='flex justify-between items-center bg-gray-400/25 p-2' onClick={() => setNoteOpen((prev) => !prev)}>
                      <span className='font-semibold'>{listNote.length} notes</span>
                      {noteOpen ? <ChevronUp /> : <ChevronDown />}
                    </div>
                    {noteOpen && <div>
                      {uniqueNote.map((note) => (
                        <div className='flex justify-between p-2'>
                          <span>{note.appreciation}</span>
                          {note.count > 1 && <span className='badge badge-sm md:badge-md badge-error text-base-100 font-semibold'>{note.count}</span>}
                        </div>
                      ))}
                    </div>}
                  </div>

                  <div className='mt-3 text-sm md:text-lg border-b'>
                    <div className=' flex justify-between items-center bg-gray-400/25 p-2' onClick={() => setMotifOpen((prev) => !prev)}>
                      <span className='font-semibold'>{listSignal.length} avertissements</span>
                      {motifOpen ? <ChevronUp /> : <ChevronDown />}
                    </div>
                    {motifOpen && <div>
                      {listSignal.map((signal) => (
                        <div className='flex justify-between p-2'>
                          {signal.motif}
                        </div>
                      ))}
                    </div>}
                  </div>

                  <button className='btn btn-sm md:btn-md btn-error w-full md:w-fit text-base-100 mt-5' onClick={() => (document.getElementById(`suppression_modal_${servById.id}`) as HTMLDialogElement).showModal()}>
                    <Trash2 />
                    <span>Supprimer</span>
                  </button>
                </div>
              }


            </div>
          </div>
        </div>

        {/**==================================================================================== */}
        </>
        )}
      </div>
    </>
  )
}

export default PageServiceDetails