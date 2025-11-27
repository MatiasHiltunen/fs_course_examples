import { Link, Outlet, useLoaderData } from "react-router-dom";
import { getSpaceById } from "../services/space";
import Location from "../components/Location";
import InspectionFormItem from "../components/InspectionFormItem";

export async function loader({ params }) {
  const space = await getSpaceById(params.spaceId);
  return { space };
}

export default function SpaceView() {
  const { space } = useLoaderData();

  const {
    location,
    name,
    description,
    InspectionForm,
    InspectionTarget,
    responsible,
    spaceType,
  } = space;

  return (
    <>
      <Outlet></Outlet>
   
  
          <div className="container">
          <Location location={location} />
            <h1>{name}</h1>
           
            <p>{description}</p>
            <Link to={`/space/${space.id}/inspection/create`}>
              <button>Uusi katselmointi</button>
            </Link>
            <div>
              <p>Kategoria</p>
              {spaceType.map((t, i) => (
                <p key={i}>{t.title}</p>
              ))}
            </div>
            <div>
              <p>Vastuuhenkilöt</p>
              {responsible.map((t, i) => (
                <p key={i}>{t.title}</p>
              ))}
            </div>
          </div>
          <div className="container">
            <h2>Katselmoinnit</h2>
            <table>
              <thead>
                <tr>
                  <th>Tyyppi</th>
                  <th>Luotu</th>
                  <th>Suljettu</th>
                  <th>Katselmoija</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {InspectionForm.map((form) => (
                  <InspectionFormItem key={form.id} form={form} />
                ))}
              </tbody>
            </table>
          </div>
          <div className="container">
            <h2>Tarkastuskohteet</h2>
            <Link to={`/space/${space.id}/target/create`}>
              <button>Lisää uusi</button>
            </Link>

            <table>
              <thead>
                <tr>
                  <th>Kohde</th>
                  <th>Kuvaus</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {InspectionTarget.map((target) => {
                  return (
                    <tr key={target.id}>
                      <td>
                        <Link to={`/space/${space.id}/target/${target.id}`}>
                          {target.name}
                        </Link>
                      </td>
                      <td>{target.description}</td>
                      <td> Muokkaa </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
         
       
     
    </>
  );
}
