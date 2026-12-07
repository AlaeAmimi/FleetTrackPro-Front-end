import TrailerList from "./TrailerList";

function TrailersView({ trailers = [], status, error }) {

  if (status === "loading") {
    return <p>Chargement des remorques...</p>;
  }

  if (status === "error") {
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  }

  if (trailers.length === 0) {
    return <p>Aucune remorque pour le moment.</p>;
  }

  return <TrailerList trailers={trailers} />;
}

export default TrailersView;