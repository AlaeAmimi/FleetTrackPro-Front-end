import TripCard from "./TripCard";

function TripList({ trips }) {
  return (
    <ul className="flex flex-col gap-3">
      {trips.map((trip) => (
        <TripCard key={trip._id} trip={trip} />
      ))}
    </ul>
  );
}

export default TripList;