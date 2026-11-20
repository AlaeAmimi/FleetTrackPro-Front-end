import { useState } from "react";
import TruckList from "./TruckList";
import TruckDetail from "./TruckDetail";
import TruckForm from "./TruckForm";

const EMPTY_FORM = { plateNumber: "", brand: "", model: "", year: "", status: "available" };

function TrucksView({ trucks, status, error, onCreate, onUpdate, onArchive }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("view"); // view | create | edit

  // Derived at render: nothing to keep in sync
  const visibleTrucks = trucks.filter(
    (truck) => statusFilter === "all" || truck.status === statusFilter
  );
  const selectedTruck = trucks.find((truck) => truck._id === selectedId) || null;

  function handleSelect(id) {
    setSelectedId(id);
    setMode("view");
  }

  async function handleCreate(body) {
    const truck = await onCreate(body);
    setSelectedId(truck._id);
    setMode("view");
  }

  async function handleUpdate(body) {
    await onUpdate(selectedTruck._id, body);
    setMode("view");
  }

  async function handleArchive(id) {
    await onArchive(id);
    setSelectedId(null);
  }

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "error") {
    return <p role="alert" className="text-red-600">{error}</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col">
          <label htmlFor="truck-status-filter" className="text-sm font-medium">Statut</label>
          <select
            id="truck-status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous</option>
            <option value="available">Disponibles</option>
            <option value="maintenance">En maintenance</option>
          </select>
        </div>

        <button
          onClick={() => setMode("create")}
          className="p-2 px-4 bg-blue-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Nouveau camion
        </button>
      </div>

      <p className="text-sm text-slate-500">
        {visibleTrucks.length} sur {trucks.length} camion(s)
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2">
          {trucks.length === 0 ? (
            <p>Aucun camion.</p>
          ) : visibleTrucks.length === 0 ? (
            <p>Aucun résultat pour ce filtre.</p>
          ) : (
           
            <TruckList
              trucks={visibleTrucks}
              selectedId={selectedId}
              onSelect={handleSelect}
            />

          )}
        </div>

        <div className="md:w-1/2">
          {mode === "create" && (
            <TruckForm
              key="create"
              initialValues={EMPTY_FORM}
              onSubmit={handleCreate}
              onCancel={() => setMode("view")}
            />
          )}

          {mode === "edit" && selectedTruck && (
            <TruckForm
              key={selectedTruck._id}
              isEdit
              initialValues={{
                plateNumber: selectedTruck.plateNumber,
                brand: selectedTruck.brand,
                model: selectedTruck.model,
                year: selectedTruck.year ?? "",
                status: selectedTruck.status,
              }}
              onSubmit={handleUpdate}
              onCancel={() => setMode("view")}
            />
          )}

          {mode === "view" && (
            <TruckDetail
              key={selectedId}
              truck={selectedTruck}
              onEdit={() => setMode("edit")}
              onArchive={handleArchive}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default TrucksView;