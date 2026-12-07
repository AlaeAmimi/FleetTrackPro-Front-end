import { useNavigate, useLocation } from "react-router-dom";

const STATUS_LABELS = {
  todo: "À faire",
  in_progress: "En cours",
  done: "Terminé",
};

function formatDate(value) {
  return new Date(value).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
}

function TripCard({ trip }) {
  const navigate = useNavigate();
  const location = useLocation();

  const detailsPath = location.pathname.startsWith("/admin")
    ? "/admin/trajets"
    : "/chauffeur/trajets";
  return (
    <li className="p-4 rounded-lg border border-slate-200 bg-white">
      <div className="flex justify-between gap-2">
        <span className="font-medium text-slate-800">{trip.reference || "Sans référence"}</span>
        <span className="text-sm text-blue-900">{STATUS_LABELS[trip.status] || trip.status}</span>
      </div>
      <p className="text-slate-700">
        {trip.departureSite} → {trip.arrivalSite}
      </p>
      <p className="text-sm text-slate-500">Marchandise : {trip.cargo}</p>
      <p className="text-sm text-slate-500">
        {formatDate(trip.plannedStartDate)} → {formatDate(trip.plannedEndDate)}
      </p>
      <p className="text-sm text-slate-500">
        Camion : {trip.truck?.plateNumber ?? "—"} · Remorque : {trip.trailer?.plateNumber ?? "—"}
      </p>
      <button
        onClick={() => navigate(`${detailsPath}/${trip._id}`)}
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Voir détails
      </button>
    </li>
  );
}

export default TripCard;