import { useState } from "react";
import { useStudents } from "../context/StudentsContext";
import StudentRow from "./StudentRow";
 
function StudentList({ onEdit }) {
  const { students, loading, error, removeStudent } = useStudents();
  const [actionError, setActionError] = useState(null);
 
  async function handleDelete(student) {
    // Ask first. window.confirm returns false if the user clicks Cancel.
    if (!window.confirm(`Delete ${student.name}?`)) return;
 
    try {
      setActionError(null);
      await removeStudent(student._id);
    } catch (err) {
      setActionError(err.message);
    }
  }
 
  if (loading) return <p className="card">Loading students...</p>;
  if (error) return <p className="card error">Error: {error}</p>;
  if (students.length === 0) {
    return <p className="card">No students yet. Add the first one above.</p>;
  }
 
  return (
    <div className="card">
      <h2>Students</h2>
      {actionError && <p className="error">{actionError}</p>}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Marks</th>
            <th>Courses</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <StudentRow
              key={s._id}
              student={s}
              onEdit={onEdit}
              onDelete={handleDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
 
export default StudentList;
