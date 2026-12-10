import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

//base Axios instance for all API calls
const api = axios.create({
    baseURL: `${API_URL}/api/students`
});

// GET all students
export async function getStudents(){
    const res = await api.get("");
    return res.data.data;
}

// POST a new student
export async function createStudent(student){
    const res = await api.post("", student);
    return res.data.data;
}

// PUT update a student by ID
export async function updateStudent(id, changes){
    const res = await api.put(`/${id}`, changes);
    return res.data.data;
}

// DELETE a student by ID
export async function deleteStudent(id){
    const res = await api.delete(`/${id}`);
    return res.data.data;
}

// Turn any axios error into one short message a user can read
export function getErrorMessage(err) {
  if (err.response) {
    // The server answered with an error status (400, 404, 500, ...)
    return err.response.data?.error || `Request failed (status ${err.response.status})`;
  }
  // No response at all: server down, wrong address, or blocked by CORS
  return "Cannot reach the server. Is the API running?";
}
