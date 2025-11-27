import { createSpace } from "../services/space";
import { Form, Link, redirect, useLoaderData } from "react-router-dom";

export async function loader({ params }) {
  return { locationId: params.locationId };
}

export async function action({ request, params }) {
  const formData = await request.formData();

  const space = await createSpace({
    ...Object.fromEntries(formData),
    locationId: params.locationId,
  });

  return redirect(`/space/${space.id}`);
}

export default function CreateSpace() {
  const { locationId } = useLoaderData();

  return (
    <div className="container">
      <Form method="post">
        <label htmlFor="space-name">Nimi</label>
        <input name="name" id="space-name" type="text" />

        <label htmlFor="space-description">Kuvaus</label>
        <input name="description" id="space-description" type="text" />

        <button type="submit">Tallenna</button>
        <Link className="button float-right" to={`/locations/${locationId}`}>
          Peruuta
        </Link>
      </Form>
    </div>
  );
}
