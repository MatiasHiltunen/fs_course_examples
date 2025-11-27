import { Form, redirect } from "react-router-dom";
import { createInstruction } from "../services/instruction";

export async function action({ params, request }) {
  const formData = await request.formData();

  await createInstruction({
    ...Object.fromEntries(formData),
    inspectionTargetId: params.targetId,
  });

  return redirect(`/space/${params.spaceId}/target/${params.targetId}`);
}

export default function CreateInstruction() {
 
  return (
    <Form method="post">
      <label htmlFor="title">Otsikko</label>
      <input id="title" type="text" name="title" />

      <label htmlFor="description">Kuvaus</label>
      <input id="description" type="text" name="description" />

      <button type="submit">Tallenna</button>
    </Form>
  );
}
