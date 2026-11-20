
import TruckCard from "./TruckCard";

function TruckList({ trucks, selectedId, onSelect }) {
  return (
    <ul className="flex flex-col gap-2">
      {trucks.map((truck) => (
        <TruckCard
          key={truck._id}
          truck={truck}
          selected={truck._id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

export default TruckList;
