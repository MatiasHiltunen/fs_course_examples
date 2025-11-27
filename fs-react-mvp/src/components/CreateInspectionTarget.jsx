import { Form, redirect } from "react-router-dom";
import { createTarget } from "../services/target";

export async function loader({ params }) {
  return { spaceId: params.spaceId };
}

export async function action({ request, params }) {
  const formData = await request.formData();

  const { name, description } = Object.fromEntries(formData);

  await createTarget({
    name,
    description,
    spaceId: Number(params.spaceId),
  });

  return redirect(`/space/${params.spaceId}`)
}

export default function CreateInspectionTarget() {
  return (
    <div className="container">

    <Form method="post">
      <h1>Luo uusi katselmointikohde tilaan</h1>
      <label htmlFor="space-name">Nimi</label>
      <input name="name" id="space-name" type="text" />

      <label htmlFor="space-description">Kuvaus</label>
      <input name="description" id="space-description" type="text" />

      <button type="submit">Tallenna</button>
    </Form>
    </div>
  );
}
