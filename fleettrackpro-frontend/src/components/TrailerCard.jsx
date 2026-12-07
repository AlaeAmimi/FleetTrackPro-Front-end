function TrailerCard({ trailer }) {
  return (
    <li className="p-4 rounded-lg border bg-white">
      <h3 className="font-semibold">
        {trailer.plateNumber}
      </h3>

      <p>Type: {trailer.type}</p>
      <p>Status: {trailer.status}</p>
      <p>Total KM: {trailer.totalKm}</p>
      <p>Last inspection: {trailer.lastInspectionKm} KM</p>
    </li>
  );
}

export default TrailerCard;