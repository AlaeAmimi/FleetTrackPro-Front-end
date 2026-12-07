import TrailerCard from "./TrailerCard";

function TrailerList({ trailers }) {
  return (
    <ul className="flex flex-col gap-3">
      {trailers.map((trailer) => (
        <TrailerCard
          key={trailer._id}
          trailer={trailer}
        />
      ))}
    </ul>
  );
}

export default TrailerList;