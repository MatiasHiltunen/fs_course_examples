import { Link, useLoaderData } from "react-router-dom";
import { getLocationById } from "../services/location";

export async function loader({ params }) {
  const location = await getLocationById(params.locationId);
  return { location };
}

export default function LocationPage() {
  const { location } = useLoaderData();

  return (
    <div>
      <h1> {location.name} </h1>
      <h3>{location.description}</h3>
      <Link className="button" to={`/locations/${location.id}/create_space`}>
        Lisää uusi ympäristö
      </Link>
      <table>
        <thead>
          <tr>
            <th>Ympäristö</th>
            <th>Kuvaus</th>
          </tr>
        </thead>
        <tbody>
          {location.space.map((space) => (
            <tr key={space.id}>
              <td>
                <Link to={`/space/${space.id}`}>{space.name}</Link>
              </td>
              <td>{space.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
