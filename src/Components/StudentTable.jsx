// 🔽 COPY START HERE : StudentTable.jsx
import React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function StudentTable({ students, onDelete }) {

  const viewPDF = (s) => {
    const doc = new jsPDF();
    doc.text("Student Report", 14, 15);

    doc.autoTable({
      startY: 25,
      head: [["Field", "Value"]],
      body: [
        ["Name", s.name],
        ["Father", s.father],
        ["Mother", s.mother],
        ["Mentor", s.mentor],
        ["DOB", s.dob],
        ["CGPA", s.cgpa]
      ]
    });

    doc.save(`${s.name}_Report.pdf`);
  };

  return (
    <table className="table table-striped mt-4">
      <thead>
        <tr>
          <th>Name</th>
          <th>Mentor</th>
          <th>CGPA</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s,i)=>(
          <tr key={i}>
            <td>{s.name}</td>
            <td>{s.mentor}</td>
            <td>{s.cgpa}</td>
            <td>
              <button className="btn btn-info btn-sm me-2" onClick={()=>viewPDF(s)}>PDF</button>
              <button className="btn btn-danger btn-sm" onClick={()=>onDelete(i)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
// 🔼 COPY END HERE
