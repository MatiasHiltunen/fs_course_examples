import { Link } from "react-router-dom";

export default function Location({ location, details = false }) {
  return (
    <>

      <Link to={`/locations/${location.id}`}>
        <h1>{location.name}</h1>
      </Link>
      {details && <div className="column">
        <p className="row">{location.address}</p>
        <p className="row">{location.zipcode}</p>
      </div>}
    </>
  );
}
