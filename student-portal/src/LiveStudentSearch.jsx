import React, { useState } from "react";

const studentsData = [
  { name: "Harshini", roll: "22A91A05A1", branch: "CSE" },
  { name: "Varsha", roll: "22A91A05B2", branch: "CSE" },
  { name: "Nikhil", roll: "22A91A0511", branch: "ECE" },
  { name: "Rohit", roll: "22A91A04D6", branch: "MECH" },
  { name: "Sai Kumar", roll: "22A91A05F3", branch: "CSE" },
];

export default function LiveStudentSearch() {
  const [query, setQuery] = useState("");

  const filtered = studentsData.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase()) ||
    student.roll.toLowerCase().includes(query.toLowerCase()) ||
    student.branch.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ width: "350px", margin: "30px auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>Live Student Search</h2>

      <input
        type="text"
        placeholder="Search by name / roll / branch..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #aaa",
          marginBottom: "20px"
        }}
      />

      <div>
        {filtered.length === 0 ? (
          <p style={{ textAlign: "center", color: "gray" }}>No results found</p>
        ) : (
          filtered.map((student, index) => (
            <div
              key={index}
              style={{
                padding: "12px",
                background: "#f4f4f4",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            >
              <b>Name:</b> {student.name} <br />
              <b>Roll:</b> {student.roll} <br />
              <b>Branch:</b> {student.branch}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
