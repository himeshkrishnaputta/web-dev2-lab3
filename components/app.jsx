import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/Studenttable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Aarav Sharma",   score: 78 },
  { id: 2, name: "Priya Mehta",    score: 35 },
  { id: 3, name: "Rohan Verma",    score: 92 },
  { id: 4, name: "Sneha Patil",    score: 40 },
  { id: 5, name: "Karan Singh",    score: 21 },
];

export default function App() {
  const [students, setStudents] = useState(initialStudents);

  // Update score of a student by id
  function updateScore(id, newScore) {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: Number(newScore) } : s))
    );
  }

  // Add a new student
  function addStudent(name, score) {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };
    setStudents((prev) => [...prev, newStudent]);
  }

  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        <AddStudentForm onAdd={addStudent} />
        <StudentTable students={students} onUpdateScore={updateScore} />
      </main>
    </div>
  );
}