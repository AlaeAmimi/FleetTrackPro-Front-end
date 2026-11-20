import { useState } from "react";

function TruckDetail({ truck, onEdit, onArchive }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  if (!truck) {
    return <p className="text-slate-500">Sélectionnez un camion.</p>;
  }

  async function handleConfirm() {
    setPending(true);
    setError("");
    try {
      await onArchive(truck._id);
    } catch (err) {
      setError(err.status ? err.message : "Serveur injoignable");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="bg-white p-4 rounded-lg border border-slate-200">
      <h3 className="text-lg font-semibold text-blue-900">{truck.plateNumber}</h3>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-slate-500">Marque</dt>
        <dd>{truck.brand}</dd>
        <dt className="text-slate-500">Modèle</dt>
        <dd>{truck.model}</dd>
        <dt className="text-slate-500">Année</dt>
        <dd>{truck.year ?? "—"}</dd>
        <dt className="text-slate-500">Statut</dt>
        <dd>{truck.status === "maintenance" ? "En maintenance" : "Disponible"}</dd>
        <dt className="text-slate-500">Kilométrage</dt>
        <dd>{truck.totalKm} km</dd>
      </dl>

      {error && (
        <p role="alert" className="mt-3 text-red-600 text-sm">{error}</p>
      )}

      {confirming ? (
        <div className="mt-4 flex items-center gap-2">
          <span className="text-sm">Archiver ce camion ?</span>
          <button
            onClick={handleConfirm}
            disabled={pending}
            className="p-2 px-4 bg-red-700 text-white rounded-lg disabled:opacity-60"
          >
            {pending ? "..." : "Confirmer"}
          </button>
          <button onClick={() => setConfirming(false)} className="p-2 px-4 border border-slate-300 rounded-lg">
            Annuler
          </button>
        </div>
      ) : (
        <div className="mt-4 flex gap-2">
          <button onClick={onEdit} className="p-2 px-4 bg-blue-900 text-white rounded-lg">
            Modifier
          </button>
          <button onClick={() => setConfirming(true)} className="p-2 px-4 border border-red-700 text-red-700 rounded-lg">
            Archiver
          </button>
        </div>
      )}
    </div>
  );
}

export default TruckDetail;