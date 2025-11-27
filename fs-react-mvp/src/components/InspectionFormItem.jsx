import { Link } from "react-router-dom";

export default function InspectionFormItem({ form }) {
  return (
    <tr>
      <td>{form.inspectionType.title}</td>
      <td> {new Date(form.createdAt).toLocaleString("fi")}</td>
      <td>
        {form.closedAt && (
          <span>{new Date(form.closedAt).toLocaleString("fi")}</span>
        )}
      </td>
      <td>
        {form.createdBy.lastName} {form.createdBy.firstName}
      </td>
      <td>
        <Link to={`/inspection/${form.id}`}>Avaa</Link>
      </td>
    </tr>
  );
}
