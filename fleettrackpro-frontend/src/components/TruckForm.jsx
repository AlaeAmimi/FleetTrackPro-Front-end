import { useState } from "react";

function TruckForm({ initialValues, isEdit, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const [details, setDetails] = useState([]);
  const [pending, setPending] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setDetails([]);

    // Presence check before calling the server
    if ((!isEdit && !values.plateNumber.trim()) || !values.brand.trim() || !values.model.trim()) {
      setError("Plaque, marque et modèle sont obligatoires");
      return;
    }

    // Build the body the API expects
    const body = { brand: values.brand.trim(), model: values.model.trim() };
    if (!isEdit) body.plateNumber = values.plateNumber.trim();
    if (values.year !== "") body.year = Number(values.year);
    if (isEdit) body.status = values.status;

    setPending(true);
    try {
      await onSubmit(body);
    } catch (err) {
      // The typed values stay in state: nothing is cleared on failure
      setError(err.status ? err.message : "Serveur injoignable");
      setDetails(err.details || []);
    } finally {
      setPending(false);
    }
  }

  const inputClass =
    "p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-lg border border-slate-200 flex flex-col gap-3"
    >
      <h3 className="text-lg font-semibold text-blue-900">
        {isEdit ? "Modifier le camion" : "Nouveau camion"}
      </h3>

      <label htmlFor="plateNumber" className="text-sm font-medium">Plaque</label>
      <input
        id="plateNumber"
        name="plateNumber"
        value={values.plateNumber}
        onChange={handleChange}
        readOnly={isEdit}
        className={`${inputClass} ${isEdit ? "bg-slate-100" : ""}`}
      />

      <label htmlFor="brand" className="text-sm font-medium">Marque</label>
      <input id="brand" name="brand" value={values.brand} onChange={handleChange} className={inputClass} />

      <label htmlFor="model" className="text-sm font-medium">Modèle</label>
      <input id="model" name="model" value={values.model} onChange={handleChange} className={inputClass} />

      <label htmlFor="year" className="text-sm font-medium">Année</label>
      <input id="year" name="year" type="number" value={values.year} onChange={handleChange} className={inputClass} />

      {isEdit && (
        <>
          <label htmlFor="status" className="text-sm font-medium">Statut</label>
          <select id="status" name="status" value={values.status} onChange={handleChange} className={inputClass}>
            <option value="available">Disponible</option>
            <option value="maintenance">En maintenance</option>
          </select>
        </>
      )}

      {error && (
        <div role="alert" className="text-red-600 text-sm">
          <p>{error}</p>
          {details.length > 0 && (
            <ul className="list-disc ml-5">
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={pending}
          className="p-2 px-4 bg-blue-900 text-white rounded-lg disabled:opacity-60"
        >
          {pending ? "Envoi..." : "Enregistrer"}
        </button>
        <button type="button" onClick={onCancel} className="p-2 px-4 border border-slate-300 rounded-lg">
          Annuler
        </button>
      </div>
    </form>
  );
}

export default TruckForm;