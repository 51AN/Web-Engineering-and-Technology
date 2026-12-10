function StudentRow({ student, onEdit, onDelete }) {
  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.email}</td>
      <td>{student.marks}</td>
      <td>{student.enrolledCourses.join(", ") || "-"}</td>
      <td className="row-actions">
        <button className="secondary" onClick={() => onEdit(student)}>Edit</button>
        <button className="danger" onClick={() => onDelete(student)}>Delete</button>
      </td>
    </tr>
  );
}
 
export default StudentRow;
