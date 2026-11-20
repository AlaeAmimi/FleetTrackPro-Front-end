function TruckCard({ truck, selected, onSelect }) {
  return (
    <li>
      <button
        onClick={() => onSelect(truck._id)}
        aria-pressed={selected}
        className={`w-full text-left p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          selected ? "border-blue-900 bg-blue-50" : "border-slate-200 bg-white"
        }`}
      >
        <span className="block font-medium text-slate-800">{truck.plateNumber}</span>
        <span className="block text-sm text-slate-500">
          {truck.brand} {truck.model}
        </span>
        <span className="block text-sm">
          {truck.status === "maintenance" ? "En maintenance" : "Disponible"}
        </span>
      </button>
    </li>
  );
}

export default TruckCard;