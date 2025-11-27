import { createLocation } from "../services/location";
import { Form, Link, redirect } from "react-router-dom";

export async function action({ request }) {
  const formData = await request.formData();

  const location = await createLocation(Object.fromEntries(formData));

  return redirect(`/locations/${location.id}`);
}

export default function NewLocation() {

  return (
    <div className="container">
      <h1>Lisää uusi toimipaikka</h1>
      <Form method="post" className="container">
        <label htmlFor="location-name">Nimi</label>
        <input id="location-name" type="text" name="name" />
        <label htmlFor="location-address">Osoite</label>
        <input id="location-address" type="text" name="address" />
        <label htmlFor="location-zipcode">Postinumero</label>
        <input id="location-zipcode" type="text" name="zipcode" />

        <button className="float-left" type="submit">
          Tallenna
        </button>

        <Link className="button float-right" to={"/"}>
          Peruuta
        </Link>
      </Form>
    </div>
  );
}
