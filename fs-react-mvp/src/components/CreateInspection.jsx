
import { Form, Link, redirect, useLoaderData } from "react-router-dom";
import { createInspection, getInspectionTypes } from "../services/inspection";

export async function loader({ params }) {
  const inspectionTypes = await getInspectionTypes();
  return { inspectionTypes, spaceId: params.spaceId };
}

export async function action({ request, params }) {
  const formData = await request.formData();
  const inspection = await createInspection({
    ...Object.fromEntries(formData),
    spaceId: params.spaceId,
  });
  return redirect(`/inspection/${inspection.id}`);
}

export default function CreateInspection() {
  const { inspectionTypes, spaceId } = useLoaderData();


  return (
    <dialog style={{zIndex: 1}} open>

        <Form method="post" id="create-inspection-form">
          <label htmlFor="space-name">Katselmointityyppi</label>

          <select
      
            name="inspectionTypeId"
            id="inspectionTypes"
            defaultValue={inspectionTypes[0].id}
          >
            {inspectionTypes.map((inspectionType, i) => {
              return (
                <option key={i} value={inspectionType.id}>
                  {inspectionType.title}
                </option>
              );
            })}
          </select>

          <button type="submit">Tallenna</button>
          <Link to={`/space/${spaceId}`} className="button">
            Peruuta
          </Link>
        </Form>

    </dialog>
  );
}
