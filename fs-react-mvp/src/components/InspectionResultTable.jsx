export default function InspectionResultTable({ result }) {
  return (
        <tr className="inspection-result">
      
          <td>{result.value}</td>
          <td>{result.note}</td>
          <td>{new Date(result.createdAt).toLocaleDateString("fi")}</td>
          {/*         <td>{result.inspectionTargetId}</td>
        <td>{result.inspectionFormId}</td> */}
        </tr>
  
  );
}
