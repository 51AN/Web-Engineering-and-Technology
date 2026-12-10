import { useState } from "react";
import StudentStats from "./components/StudentStats";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
 
function App() {
  // Which student is being edited? null means "none, the form is in create mode".
  // App owns this because the form AND the list both need to know about it.
  const [editing, setEditing] = useState(null);
 
  function handleEdit(student) {
    setEditing(student);
    window.scrollTo({ top: 0, behavior: "smooth" }); // bring the form into view
  }
 
  return (
    <div className="container">
      <header>
        <h1>Student Management</h1>
        <p>A React frontend for the Student REST API</p>
      </header>
 
      <StudentStats />
      <StudentForm
        key={editing ? editing._id : "new"}
        studentToEdit={editing}
        onDone={() => setEditing(null)}
      />
      <StudentList onEdit={handleEdit} />
    </div>
  );
}
 
export default App;
