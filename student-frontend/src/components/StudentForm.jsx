import { useState } from "react";
import { useStudents } from "../context/StudentsContext";
 
const emptyForm = { name: "", email: "", marks: "", courses: "" };
 
// Turn a student (or null) into the starting values of the form
function toFormValues(student) {
  if (!student) return emptyForm;
  return {
    name: student.name,
    email: student.email,
    marks: String(student.marks),
    courses: student.enrolledCourses.join(", ")
  };
}
 
function StudentForm({ studentToEdit = null, onDone }) {
  const { addStudent, editStudent } = useStudents();
  const [form, setForm] = useState(() => toFormValues(studentToEdit));
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
 
  const isEditing = studentToEdit !== null;
 
  // One handler for all four inputs: the input's name says which field changed
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
 
  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    setSaving(true);
    setError(null);
 
    // Turn the form text into the shape the API expects
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      marks: Number(form.marks),
      enrolledCourses: form.courses
        .split(",")
        .map((c) => c.trim())
        .filter((c) => c !== "")
    };
 
    try {
      if (isEditing) {
        await editStudent(studentToEdit._id, payload);
      } else {
        await addStudent(payload);
      }
      setForm(emptyForm);
      onDone();
    } catch (err) {
      setError(err.message); // e.g. a duplicate email rejected by the server
    } finally {
      setSaving(false);
    }
  }
 
  let buttonLabel = isEditing ? "Save changes" : "Add student";
  if (saving) buttonLabel = "Saving...";
 
  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{isEditing ? "Edit student" : "Add a student"}</h2>
 
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
 
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} required />
      </label>
 
      <label>
        Marks (0 to 100)
        <input
          name="marks"
          type="number"
          min="0"
          max="100"
          value={form.marks}
          onChange={handleChange}
          required
        />
      </label>
 
      <label>
        Enrolled courses (separate with commas)
        <input
          name="courses"
          placeholder="SWE301, SWE302"
          value={form.courses}
          onChange={handleChange}
        />
      </label>
 
      {error && <p className="error">{error}</p>}
 
      <div className="actions">
        <button type="submit" disabled={saving}>{buttonLabel}</button>
        {isEditing && (
          <button type="button" className="secondary" onClick={onDone}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
 
export default StudentForm;
