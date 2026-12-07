import TripList from "./TripList";

function MyTripsView({ trips, status, error }) {
  if (status === "loading") return <p>Chargement...</p>;
  if (status === "error") return <p role="alert" className="text-red-600">{error}</p>;
  if (trips.length === 0) return <p>Aucun trajet pour le moment.</p>;

  return <TripList trips={trips} />;
}

export default MyTripsView;