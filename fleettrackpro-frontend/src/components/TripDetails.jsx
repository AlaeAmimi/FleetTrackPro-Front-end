
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchTripById, updateTripStatus } from "../api";
import MissionReportForm from "./MissionReportForm";

function TripDetails({ session }) {
  const { id } = useParams();

  const [trip, setTrip] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusActionError, setStatusActionError] = useState("");

  async function handleStatusChange(newStatus) {
    try {
      setUpdatingStatus(true);
      setStatusActionError("");

      await updateTripStatus(session.token, id, newStatus);

      const updatedTrip = await fetchTripById(session.token, id);
      setTrip(updatedTrip.trip);
    } catch (error) {
      setStatusActionError(error.message);
    } finally {
      setUpdatingStatus(false);
    }
  }

  useEffect(() => {
    let ignore = false;

    async function loadTrip() {
      try {
        setStatus("loading");
        setTrip(null);
        setError("");

        const data = await fetchTripById(session.token, id);

        if (!ignore) {
          setTrip(data.trip);
          setStatus("success");
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
          setStatus("error");
        }
      }
    }

    loadTrip();

    return () => {
      ignore = true;
    };
  }, [session.token, id]);

  async function handleReportSuccess() {
    try {
      const updatedTrip = await fetchTripById(session.token, id);
      setTrip(updatedTrip.trip);
    } catch (error) {
      setStatusActionError(error.message);
    }
  }

  if (status === "loading") {
    return <p>Chargement du trajet...</p>;
  }

  if (status === "error") {
    return (
      <p className="text-red-600" role="alert">
        {error}
      </p>
    );
  }

  if (!trip) {
    return <p>Trajet introuvable.</p>;
  }

  const reportComplete =
    trip.departureKm != null &&
    trip.arrivalKm != null &&
    trip.fuelVolume != null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">{trip.reference}</h1>
          <p className="text-gray-500">Détails du trajet</p>
        </div>

        {session.user.role === "chauffeur" &&
          trip.status === "todo" && (
            <button
              onClick={() => handleStatusChange("in_progress")}
              disabled={updatingStatus}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {updatingStatus ? "Démarrage..." : "Commencer le trajet"}
            </button>
          )}
      </div>

      {statusActionError && (
        <p className="text-red-600" role="alert">
          {statusActionError}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Informations du trajet</h2>
          <p>Départ : {trip.departureSite}</p>
          <p>Arrivée : {trip.arrivalSite}</p>
          <p>Marchandise : {trip.cargo}</p>
          <p>Statut : {trip.status}</p>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Dates prévues</h2>
          <p>
            Départ : {new Date(trip.plannedStartDate).toLocaleString()}
          </p>
          <p>
            Arrivée : {new Date(trip.plannedEndDate).toLocaleString()}
          </p>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Camion</h2>
          <p>
            Immatriculation : {trip.truck?.plateNumber || "Non renseigné"}
          </p>
          <p>Marque : {trip.truck?.brand || "Non renseignée"}</p>
          <p>Modèle : {trip.truck?.model || "Non renseigné"}</p>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Remorque</h2>
          <p>
            Immatriculation : {trip.trailer?.plateNumber || "Non renseignée"}
          </p>
          <p>Type : {trip.trailer?.type || "Non renseigné"}</p>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Chauffeur</h2>
          <p>
            Nom : {trip.driver?.firstName} {trip.driver?.lastName}
          </p>
          <p>Email : {trip.driver?.email}</p>
        </div>

        <div className="bg-white border rounded-lg p-4">
          <h2 className="font-semibold mb-3">Données de mission</h2>
          <p>KM départ : {trip.departureKm ?? "Non renseigné"}</p>
          <p>KM arrivée : {trip.arrivalKm ?? "Non renseigné"}</p>
          <p>Carburant : {trip.fuelVolume ?? "Non renseigné"}</p>
          <p>Remarques : {trip.remarks || "Aucune"}</p>
        </div>
      </div>

      {session.user.role === "chauffeur" &&
        trip.status === "in_progress" &&
        !reportComplete && (
          <MissionReportForm
            key={trip._id}
            trip={trip}
            session={session}
            onSuccess={handleReportSuccess}
          />
        )}

      {session.user.role === "chauffeur" &&
        trip.status === "in_progress" &&
        reportComplete && (
          <button
            onClick={() => handleStatusChange("done")}
            disabled={updatingStatus}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            {updatingStatus
              ? "Terminaison en cours..."
              : "Terminer le trajet"}
          </button>
        )}
    </div>
  );
}

export default TripDetails; 
