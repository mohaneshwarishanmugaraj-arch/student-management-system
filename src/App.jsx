// 🔽 COPY START HERE : App.jsx
import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import SuccessModal from "./components/SuccessModal";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [show, setShow] = useState(false);
  const [theme, setTheme] = useState("light");

  // Load from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students"));
    if (data) setStudents(data);
  }, []);

  // Theme switch
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const saveStudent = (student) => {
    if (students.length >= 30) {
      alert("Maximum 30 students allowed");
      return;
    }
    const updated = [...students, student];
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    setShow(true);
  };

  const deleteStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  const exportText = () => {
    const text = students
      .map((s) => `Name: ${s.name}, Mentor: ${s.mentor}, CGPA: ${s.cgpa}`)
      .join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students.txt";
    link.click();
  };

  return (
    <div className="container py-4">
      <button
        className="btn btn-secondary mb-3"
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Toggle Theme
      </button>

      <StudentForm onSave={saveStudent} />

      <StudentTable students={students} onDelete={deleteStudent} />

      <div className="text-center">
        <button className="btn btn-warning mt-3" onClick={exportText}>
          Export as TXT
        </button>
      </div>

      <SuccessModal show={show} onClose={() => setShow(false)} />
    </div>
  );
}
// 🔼 COPY END HERE
