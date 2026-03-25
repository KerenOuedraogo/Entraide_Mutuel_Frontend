import { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin"
import { useGetCommission, useUpdateCommission } from "../../hooks/useCommission"
import toast from "react-hot-toast";
import { BadgePercent, Coins, Percent, Sparkles, TrendingUp } from "lucide-react";
import AdminBackButton from "../../components/AdminBackButton";

const PageGestionCommission = () => {
  const { commissionRate, errorGetCommission } = useGetCommission();
  const { updateCommissionRate, errorUpdateCommission } = useUpdateCommission();
  const [displayRate, setDisplayRate] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    setDisplayRate(commissionRate);
  }, [commissionRate]);

  useEffect(() => {
    if (errorUpdateCommission) {
      toast.error("Une erreur est survenue, veuillez réessayer plus tard...");
    }
  }, [errorUpdateCommission]);

  const [newRate, setNewRate] = useState("");

  const handleConfirmUpdate = async () => {
    const parsedRate = parseFloat(newRate);
    if (Number.isNaN(parsedRate) || parsedRate < 0 || parsedRate > 100) {
      return;
    }

    setIsUpdating(true);
    const updatedRate = await updateCommissionRate(parsedRate);
    setIsUpdating(false);

    if (updatedRate !== null) {
      setDisplayRate(updatedRate);
      setNewRate("");
      toast.success("Le taux de commission a été mis à jour avec succès");
      (document.getElementById("confirm_commission_modal") as HTMLDialogElement)?.close();
    }
  };

  return (
    <>
      <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
        <MenuAdmin />

        <div className='mt-28'>
          <AdminBackButton to='/tableau-de-bord-admin' />

          <div className='admin-hero rounded-3xl p-5 md:p-7 bg-linear-to-r from-slate-900 via-blue-800 to-cyan-700 text-base-100 mb-6'>
            <div className='flex items-center gap-2 text-xs md:text-sm uppercase tracking-wide opacity-90'>
              <BadgePercent className='size-4' />
              Gestion des commissions
            </div>
            <h1 className='text-2xl md:text-4xl font-extrabold mt-2'>Optimisation des marges</h1>
            <p className='mt-2 text-sm md:text-base opacity-95'>
              Ajustez le taux applique, simulez son impact et pilotez la politique tarifaire en temps reel.
            </p>
          </div>

          {errorGetCommission && (
            <div className="text-lg border p-4 mb-3 bg-error/35 text-error font-semibold">
              Une erreur est survenue lors du chargement du taux de commission...
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Valeur actuelle */}
            <div className='card bg-base-100 shadow-lg admin-card'>
              <div className='card-body'>
                <h2 className='card-title text-lg'>Taux de Commission Actuel</h2>
                <div className='flex items-center gap-2'>
                  <Percent className='text-secondary' size={24} />
                  <span className='text-2xl font-bold text-secondary'>{displayRate}%</span>
                </div>
                <p className='text-sm text-gray-600 mt-2'>
                  Ce taux est appliqué à tous les services affichés aux utilisateurs.
                </p>
                <div className='mt-2 flex items-center gap-2 text-xs text-secondary font-semibold'>
                  <TrendingUp className='size-4' />
                  Variation instantanee des prix affiches
                </div>
              </div>
            </div>

            {/* Modifier le taux */}
            <div className='card bg-base-100 shadow-lg admin-card'>
              <div className='card-body'>
                <h2 className='card-title text-lg'>Modifier le Taux</h2>

                <div className='form-control'>
                  <label className='label'>
                    <span className='label-text'>Nouveau taux de commission (%)</span>
                  </label>
                  <input
                    type="number"
                    placeholder='Ex: 15'
                    className='input input-bordered w-full'
                    min="0"
                    max="100"
                    step="0.1"
                    value={newRate}
                    onChange={(e) => setNewRate(e.target.value)}
                  />
                  <label className='label'>
                    <span className='label-text-alt text-gray-500'>
                      Valeur entre 0 et 100 (ex: 15.5 pour 15.5%)
                    </span>
                  </label>
                </div>

                <div className='card-actions justify-end mt-4'>
                  <button
                    className='btn btn-primary gap-2'
                    onClick={() => (document.getElementById("confirm_commission_modal") as HTMLDialogElement)?.showModal()}
                    disabled={isUpdating || !newRate || parseFloat(newRate) < 0 || parseFloat(newRate) > 100}
                  >
                    <Sparkles className='size-4' />
                    Modifier le taux
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Exemple de calcul */}
          <div className='card bg-base-100 shadow-lg mt-6 admin-card'>
            <div className='card-body'>
              <h2 className='card-title text-lg flex items-center gap-2'><Coins className='size-5 text-secondary' />Exemple de Calcul</h2>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                <div className='text-center p-4 bg-gray-50 rounded-lg'>
                  <p className='text-sm text-gray-600'>Prix de base</p>
                  <p className='text-xl font-bold'>10 000 F.CFA</p>
                </div>
                <div className='text-center p-4 bg-blue-50 rounded-lg'>
                  <p className='text-sm text-gray-600'>Commission ({displayRate}%)</p>
                  <p className='text-xl font-bold text-blue-600'>
                    {(10000 * displayRate / 100).toLocaleString()} F.CFA
                  </p>
                </div>
                <div className='text-center p-4 bg-green-50 rounded-lg'>
                  <p className='text-sm text-gray-600'>Prix affiché</p>
                  <p className='text-xl font-bold text-green-600'>
                    {(10000 + (10000 * displayRate / 100)).toLocaleString()} F.CFA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal de confirmation */}
        <dialog id="confirm_commission_modal" className="modal modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-center">Modification du taux de commission</h3>
            <p className="py-4 text-center">
              Êtes-vous sûr de vouloir modifier le taux de commission à <strong>{newRate}%</strong> ?
              <br />
              <br />
              Cette modification affectera immédiatement tous les prix affichés dans l'application.
            </p>
            <div className="modal-action flex justify-center gap-9 w-full">
                <button
                  type="button"
                  className='btn btn-primary'
                  onClick={handleConfirmUpdate}
                  disabled={isUpdating}
                >
                  {isUpdating ? "Mise à jour..." : "Confirmer"}
                </button>
                <form method="dialog">
                  <button className="btn" disabled={isUpdating}>Annuler</button>
                </form>
            </div>
          </div>
        </dialog>
      </div>
    </>
  )
}

export default PageGestionCommission