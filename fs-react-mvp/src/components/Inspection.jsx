import { Form, Link, redirect, useLoaderData } from "react-router-dom";
import { closeInspectionById, getInspectionById } from "../services/inspection";
import { getTargetsBySpaceId } from "../services/target";
import CreateInspectionResult from "./CreateInspectionResult";
import securityAudit from "../assets/security_audit.json";

export async function loader({ params }) {
  const inspection = await getInspectionById(params.inspectionId);

  const targets = await getTargetsBySpaceId(inspection.spaceId);

  return { inspection, targets };
}

export async function action({ request }) {
  const formData = await request.formData();
  const { inspectionId, spaceId } = Object.fromEntries(formData);

  await closeInspectionById(inspectionId);
  return redirect(`/space/${spaceId}`);
}

export default function Inspection() {
  const { inspection, targets } = useLoaderData();

  return (
    <div>
      <h1>S6 Katselmointi</h1>
      <h3>{inspection.inspectionType.title}</h3>
      <p>Katselmoinnin luonut: {inspection.createdBy.email}</p>
      <p>Luotu: {new Date(inspection.createdAt).toLocaleString("fi")}</p>

      <h1>Tila</h1>
      <Link to={`/space/${inspection.space.id}`}>
        <h3>{inspection.space.name || "(Ei nimeä)"}</h3>
      </Link>
      <div>
        <b>Kohteet</b>
        {targets.map((target, i) => {

               
          if( new Date(target.createdAt).getTime() > new Date(inspection.createdAt).getTime()  ){
            return <p key={i}>{target.name} {target.description} - Kohde lisätty katselmoinnin aloittamisen jälkeen</p>
          }

          if (inspection.inspectionType.title === "Turvallisuuskatselmointi") {
            return (
              <details key={i}>
                
                <summary>
                  {target.name} {target.description}
                </summary>

                {securityAudit.map((item, j) => {
                  return (
                    <div key={j}>
                      <h4>{item.title}</h4>
                      <h6>{item.description}</h6>
                      <CreateInspectionResult
                        target={target}
                        inspectionResultTitle={item.title}
                        inspectionId={inspection.id}
                        inspectionType={inspection.inspectionType}
                      ></CreateInspectionResult>
                    </div>
                  );
                })}
              </details>
            );
          }

          return (
            <CreateInspectionResult
              key={i}
              target={target}
              inspectionId={inspection.id}
              inspectionType={inspection.inspectionType}
            ></CreateInspectionResult>
          );
        })}
      </div>

      {inspection.closedAt ? (
        <p>
          Auditointi päätetty:{" "}
          {new Date(inspection.closedAt).toLocaleString("fi")}
        </p>
      ) : (
        <Form method="patch">
          <small>
            Huom! Kun olet klikannut Lopeta, et voi enää tehdä muutoksia
            auditointiin
          </small>
          <input value={inspection.id} name="inspectionId" type="text" hidden />
          <input
            value={inspection.space.id}
            name="spaceId"
            type="text"
            hidden
          />

          <button type="submit"> Lopeta auditointi </button>
        </Form>
      )}
    </div>
  );
}
