import { useState } from "react";
import { createResult } from "../services/result";
import ResultSelection from "./ResultSelection";

export default function CreateInspectionResult({
  target,
  inspectionId,
  inspectionType,
  inspectionResultTitle,
}) {
  const currentResult =
    inspectionType.title === "Turvallisuuskatselmointi"
      ? target.result.find((item) => {
          return (
            +item.inspectionFormId === +inspectionId &&
            item.title === inspectionResultTitle
          );
        })
      : target.result.find((item) => {
          return +item.inspectionFormId === +inspectionId;
        });

  const [value, setValue] = useState(currentResult?.value ?? "5");
  const [note, setNote] = useState(currentResult?.note ?? "");
  const [isSaved, setIsSaved] = useState(!!currentResult);

  const saveResult = async (e) => {
    e.preventDefault();
    /* {"value":4, "inspectionFormId":4, "inspectionTargetId":7, "note":"Kaikki kunnossa"} */

    try {
      await createResult({
        value: Number(value),
        note,
        inspectionFormId: Number(inspectionId),
        inspectionTargetId: target.id,
        title: inspectionResultTitle
      });

      setIsSaved(true);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <form onSubmit={saveResult}>
      {inspectionType.title !== "Turvallisuuskatselmointi" && (
        <p>
          {target.name} {target.description}
        </p>
      )}
      <label>{inspectionType.title === "Turvallisuuskatselmointi" ? "Havainto" : "yleisilme"}</label>
 
      <ResultSelection selected={value} onSelection={setValue} disabled={isSaved}></ResultSelection>
      {value}
      <label>huomiot</label>
      <textarea
        disabled={isSaved}
        value={note}
        onInput={(e) => setNote(e.target.value)}
      ></textarea>

      {inspectionType.title !== "Turvallisuuskatselmointi" && (
        <details>
          <summary>aiemmat katselmoinnit</summary>
          <ol>
            {target.result.length
              ? target.result.map((r, j) => {
                  return (
                    <li key={j}>
                      {new Date(r.createdAt).toLocaleString("fi")} tulos:{" "}
                      {r.value} huomiot: {r.note}
                    </li>
                    //   <InspectionResult key={j} result={r}></InspectionResult>
                  );
                })
              : "Ei aiempia katselmointeja"}
          </ol>
        </details>
      )}
      <button disabled={isSaved} type="submit">
        tallenna
      </button>
    </form>
  );
}
