// 🔽 COPY START HERE : StudentForm.jsx
import React, { useState } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";

const semesters = [1,2,3,4,5,6,7,8];

export default function StudentForm({ onSave }) {
  const [student, setStudent] = useState({
    name: "",
    father: "",
    mother: "",
    mentor: "",
    dob: "",
    gpa: Array(8).fill(""),
    credits: Array(8).fill("")
  });

  const calculateCGPA = () => {
    let totalCredits = 0;
    let total = 0;

    student.gpa.forEach((g, i) => {
      const gp = parseFloat(g);
      const cr = parseFloat(student.credits[i]);
      if (!isNaN(gp) && !isNaN(cr)) {
        total += gp * cr;
        totalCredits += cr;
      }
    });

    return totalCredits ? (total / totalCredits).toFixed(2) : "0.00";
  };

  const saveStudent = () => {
    const cgpa = calculateCGPA();
    onSave({ ...student, cgpa });
    generatePDF(cgpa);
  };

  const generatePDF = (cgpa) => {
    const doc = new jsPDF();
    doc.text("Student Academic Report", 14, 15);

    doc.autoTable({
      startY: 25,
      head: [["Semester", "GPA", "Credits"]],
      body: semesters.map((s, i) => [
        `Sem ${s}`,
        student.gpa[i],
        student.credits[i]
      ])
    });

    doc.text(`CGPA (10 Point Scale): ${cgpa}`, 14, doc.lastAutoTable.finalY + 10);
    doc.save("Student_Report.pdf");
  };

  return (
    <div className="p-4">
      <input className="form-control mb-2" placeholder="Student Name"
        onChange={e=>setStudent({...student,name:e.target.value})} />

      <input className="form-control mb-2" placeholder="Father Name"
        onChange={e=>setStudent({...student,father:e.target.value})} />

      <input className="form-control mb-2" placeholder="Mother Name"
        onChange={e=>setStudent({...student,mother:e.target.value})} />

      <input className="form-control mb-2" placeholder="Mentor Name"
        onChange={e=>setStudent({...student,mentor:e.target.value})} />

      <input type="date" className="form-control mb-3"
        onChange={e=>setStudent({...student,dob:e.target.value})} />

      <h5 className="text-info">Enter GPA & Credits</h5>

      {semesters.map((s,i)=>(
        <div key={i} className="row mb-2">
          <div className="col-md-2">Sem {s}</div>
          <div className="col-md-5">
            <input className="form-control" placeholder="GPA (0-10)"
              value={student.gpa[i]}
              onChange={e=>{
                const g=[...student.gpa];
                g[i]=e.target.value;
                setStudent({...student,gpa:g});
              }} />
          </div>
          <div className="col-md-5">
            <input className="form-control" placeholder="Credits"
              value={student.credits[i]}
              onChange={e=>{
                const c=[...student.credits];
                c[i]=e.target.value;
                setStudent({...student,credits:c});
              }} />
          </div>
        </div>
      ))}

      <h4 className="text-center text-success mt-3">
        CGPA : {calculateCGPA()}
      </h4>

      <div className="text-center mt-4">
        <button
          className="btn px-5 py-2"
          style={{
            background: "linear-gradient(135deg,#cdb4db,#ffc8dd,#bde0fe)",
            border: "none",
            fontWeight: "600"
          }}
          onClick={saveStudent}
        >
          Save Student
        </button>
      </div>
    </div>
  );
}
// 🔼 COPY END HERE
