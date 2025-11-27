import { Link, useLoaderData } from "react-router-dom";
import { getLocations } from "../services/location";

export async function loader() {

    const locations = await getLocations()

    return {locations}
}

export default function Locations() {


  const {locations} = useLoaderData()

  return (
    <>
 
      <div className="container">
        <div className="column">
          <h1>6S Katselmointisovellus</h1>
          <h3>Toimipaikat</h3>
          <Link className="button" to={"/create_location"}>
            Lisää toimipaikka
          </Link>

          <table>
            <thead>
              <tr>
                <th>Toimipaikka</th>
                <th>Osoite</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((location, i) => {
                return (
                  <tr key={i}>
                    <td>
                      <Link to={`/locations/${location.id}`}>
                        {location.name}
                      </Link>
                    </td>
                    <td>
          
                      {location.address}, {location.zipcode}{" "}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      
      </div>
    </>
  );
}


