import { useStudents } from "../context/StudentsContext";
 
function StudentStats() {
  const { students } = useStudents(); // no props needed: read straight from the context
 
  const total = students.length;
  const average =
    total === 0 ? 0 : students.reduce((sum, s) => sum + s.marks, 0) / total;
  const highest =
    total === 0 ? 0 : Math.max(...students.map((s) => s.marks));
 
  return (
    <div className="stats">
      <div className="stat">
        <span className="stat-value">{total}</span>
        <span>Students</span>
      </div>
      <div className="stat">
        <span className="stat-value">{average.toFixed(1)}</span>
        <span>Average marks</span>
      </div>
      <div className="stat">
        <span className="stat-value">{highest}</span>
        <span>Highest marks</span>
      </div>
    </div>
  );
}
 
export default StudentStats;
