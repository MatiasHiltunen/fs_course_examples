import { Link, useLoaderData } from "react-router-dom";
import { getTargetById } from "../services/target";
import QRCode from "react-qr-code";

import InspectionResultTable from "./InspectionResultTable";

export async function loader({ params }) {
  const target = await getTargetById(params.targetId);

  return { target };
}

export default function InspectionTargetView() {
  const { target } = useLoaderData();

  return (
    <div className="inspection-target-item">

      <h1><Link to={`/space/${target.space.id}`}>{target.space.name}</Link> - {target.name}</h1>
      <h3>{target.description}</h3>
      <p>Kohde luotu: {new Date(target.createdAt).toLocaleString("fi")}</p>
      <h3>Ohjeet</h3>
      <table>
        <thead>
          <tr>
            <th>Otsikko</th>
            <th>Kuvaus</th>
            <th>Luotu</th>
          </tr>
        </thead>
        <tbody>
          {target.instructions.map((instruction) => {
            return (
              <tr key={instruction.id}>
                <td>{instruction.title}</td>
                <td>{instruction.description}</td>
                <td>{new Date(instruction.createdAt).toLocaleString("fi")}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <Link
        className="button"
        to={`/space/${target.space.id}/target/${target.id}/instruction`}
      >
        Lisää uusi ohje
      </Link>

      <h1>Tehdyt katselmoinnit</h1>

      <table>
        <thead>
          <tr>
            <th>Tulos</th>
            <th>Huomiot</th>
            <th>Luotu</th>
          </tr>
        </thead>

        <tbody>
          {target.result.map((result) => (
            <InspectionResultTable key={result.id} result={result} />
          ))}
        </tbody>
      </table>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <QRCode

          size={256}
          style={{ height: "auto", maxWidth: "200px", width: "100%" }}
          value={window.location.href}
          viewBox={`0 0 256 256`}
        />
      </div>
      <Link to={`/space/${target.space.id}`} className="button">
        Sulje
      </Link>
    </div>
  );
}
