
import { useReducer } from "react";
import { updateTripData } from "../api";

const initialState = {
  departureKm: "",
  arrivalKm: "",
  fuelVolume: "",
  remarks: "",
  errors: {},
  submitting: false,
  serverError: "",
};

function reportReducer(state, action) {
  switch (action.type) {
    case "FIELD_CHANGED":
      return {
        ...state,
        [action.field]: action.value,
        errors: { ...state.errors, [action.field]: "" },
        serverError: "",
      };

    case "VALIDATION_FAILED":
      return {
        ...state,
        errors: action.errors,
      };

    case "SUBMIT_STARTED":
      return {
        ...state,
        submitting: true,
        serverError: "",
      };

    case "SUBMIT_FAILED":
      return {
        ...state,
        submitting: false,
        serverError: action.message,
      };

    case "SUBMIT_SUCCEEDED":
      return initialState;

    default:
      return state;
  }
}

function MissionReportForm({ trip, session, onSuccess }) {
  const [state, dispatch] = useReducer(
    reportReducer,
    initialState
  );

function validateForm() {
  const errors = {};

  if (state.departureKm === "") {
    errors.departureKm = "Le kilométrage de départ est requis";
  }

  if (state.arrivalKm === "") {
    errors.arrivalKm = "Le kilométrage d'arrivée est requis";
  }

  if (
    state.departureKm !== "" &&
    state.arrivalKm !== "" &&
    Number(state.arrivalKm) <= Number(state.departureKm)
  ) {
    errors.arrivalKm =
      "Le kilométrage d'arrivée doit être supérieur au kilométrage de départ";
  }

  if (state.fuelVolume === "") {
    errors.fuelVolume = "Le carburant consommé est requis";
  }

  dispatch({
    type: "VALIDATION_FAILED",
    errors,
  });

  return Object.keys(errors).length === 0;
}

async function handleSubmit(e) {
  e.preventDefault();

  // Stop if frontend validation fails
  if (!validateForm()) {
    return;
  }

  dispatch({ type: "SUBMIT_STARTED" });

  try {
    const values = {
      departureKm: Number(state.departureKm),
      arrivalKm: Number(state.arrivalKm),
      fuelVolume: Number(state.fuelVolume),
      remarks: state.remarks,
    };

    const data = await updateTripData(
      session.token,
      trip._id,
      values
    );

    dispatch({ type: "SUBMIT_SUCCEEDED" });

    onSuccess(data.trip);
  } catch (error) {
    dispatch({
      type: "SUBMIT_FAILED",
      message: error.message,
    });
  }
}

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-lg p-6 space-y-4"
    >
      <h2 className="text-lg font-semibold">
        Rapport de mission
      </h2>

      <div className="space-y-4">

  {/* Starting kilometres */}
  <div>
    <label htmlFor="departureKm" className="block text-sm font-medium mb-1">
      Kilométrage de départ (km)
    </label>

    <input
      id="departureKm"
      type="number"
      min="0"
      value={state.departureKm}
      onChange={(e) =>
        dispatch({
          type: "FIELD_CHANGED",
          field: "departureKm",
          value: e.target.value,
        })
      }
      className="w-full border rounded-lg p-2"
      placeholder="Ex: 125000"
    />
    {state.errors.departureKm && (
  <p className="text-sm text-red-600 mt-1" role="alert">
    {state.errors.departureKm}
  </p>
)}
  </div>

  {/* Ending kilometres */}
  <div>
    <label htmlFor="arrivalKm" className="block text-sm font-medium mb-1">
      Kilométrage d'arrivée (km)
    </label>

    <input
      id="arrivalKm"
      type="number"
      min="0"
      value={state.arrivalKm}
      onChange={(e) =>
        dispatch({
          type: "FIELD_CHANGED",
          field: "arrivalKm",
          value: e.target.value,
        })
      }
      className="w-full border rounded-lg p-2"
      placeholder="Ex: 125450"
    />
    {state.errors.arrivalKm && (
  <p className="text-sm text-red-600 mt-1" role="alert">
    {state.errors.arrivalKm}
  </p>
)}
  </div>

  {/* Fuel */}
  <div>
    <label htmlFor="fuelVolume" className="block text-sm font-medium mb-1">
      Carburant consommé (litres)
    </label>

    <input
      id="fuelVolume"
      type="number"
      min="0"
      step="0.1"
      value={state.fuelVolume}
      onChange={(e) =>
        dispatch({
          type: "FIELD_CHANGED",
          field: "fuelVolume",
          value: e.target.value,
        })
      }
      className="w-full border rounded-lg p-2"
      placeholder="Ex: 85"
    />
    {state.errors.fuelVolume && (
  <p className="text-sm text-red-600 mt-1" role="alert">
    {state.errors.fuelVolume}
  </p>
)}
  </div>

  {/* Remarks */}
  <div>
    <label htmlFor="remarks" className="block text-sm font-medium mb-1">
      Remarques
    </label>

    <textarea
      id="remarks"
      rows="4"
      value={state.remarks}
      onChange={(e) =>
        dispatch({
          type: "FIELD_CHANGED",
          field: "remarks",
          value: e.target.value,
        })
      }
      className="w-full border rounded-lg p-2"
      placeholder="Observations sur le trajet..."
    />
  </div>
      {state.serverError && (
      <p className="text-red-600" role="alert">
        {state.serverError}
      </p>
    )}

    <button
      type="submit"
      disabled={state.submitting}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
    >
      {state.submitting ? "Envoi en cours..." : "Envoyer le rapport"}
    </button>

    </div>
    </form>
  );
}

export default MissionReportForm;
