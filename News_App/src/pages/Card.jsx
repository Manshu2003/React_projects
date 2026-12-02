function Card({ details }) {
  return (
    <div className="card bg-base-200 shadow-sm">
      <figure>
        <img className="w-full aspect-video object-contain" src={details?.urlToImage} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title line-clamp-2">{details?.title}</h2>
        <p className="line-clamp-3">{details?.description}</p>
        <div className="card-actions justify-end">
          <button
            onClick={() => window.open(details?.url, "_blank")}
            className="badge badge-outline hover:badge-primary hover:cursor-pointer h-10 mt-4 "
          >
            Read more
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
