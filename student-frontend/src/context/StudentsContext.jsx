import { createContext, useContext, useState, useEffect } from "react";
import * as studentApi from "../api/studentApi";
 
// 1. Create the context (an empty "shared box")
const StudentsContext = createContext(null);
 
// 2. The provider owns the data and puts it in the box
export function StudentsProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  // Fetch the list from the API and store it in state
  async function loadStudents() {
    try {
      const data = await studentApi.getStudents();
      setStudents(data);
      setError(null);
    } catch (err) {
      setError(studentApi.getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }
 
  // Load the list once, when the provider first appears on the page
  useEffect(() => {
    loadStudents();
  }, []);
 
  // Run an API action, then refresh the list so the screen matches the database.
  // If the action fails, throw a readable error for the caller to display.
  async function mutate(action) {
    try {
      await action();
      await loadStudents();
    } catch (err) {
      throw new Error(studentApi.getErrorMessage(err));
    }
  }
 
  const addStudent = (student) => mutate(() => studentApi.createStudent(student));
  const editStudent = (id, changes) => mutate(() => studentApi.updateStudent(id, changes));
  const removeStudent = (id) => mutate(() => studentApi.deleteStudent(id));
 
  const value = { students, loading, error, addStudent, editStudent, removeStudent };
 
  return <StudentsContext.Provider value={value}>{children}</StudentsContext.Provider>;
}
 
// 3. A small custom hook so components can read the box in one line
export function useStudents() {
  return useContext(StudentsContext);
}
