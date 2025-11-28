import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const students = [
    { name: "Harshini", roll: "22A91A05A1", branch: "CSE" },
    { name: "Varsha", roll: "22A91A05B2", branch: "CSE" },
    { name: "Nikhil", roll: "22A91A0511", branch: "ECE" },
    { name: "Rohit", roll: "22A91A04D6", branch: "MECH" },
    { name: "Sai Kumar", roll: "22A91A05F3", branch: "CSE" },
  ];

  const filtered = students.filter((student) =>
    `${student.name} ${student.roll} ${student.branch}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        background: "#0d1117",
        minHeight: "100vh",
        padding: "40px",
        color: "white",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "25px",
          fontSize: "32px",
          fontWeight: "600",
        }}
      >
        🔍 Live Student Search
      </h1>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <input
          type="text"
          placeholder="Search by name / roll / branch"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "60%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #555",
            background: "#161b22",
            color: "#fff",
            fontSize: "16px",
            outline: "none",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          }}
        />
      </div>

      <div
        style={{
          marginTop: "35px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          alignItems: "center",
        }}
      >
        {filtered.length === 0 ? (
          <p style={{ fontSize: "20px", color: "#aaa" }}>❌ No students found</p>
        ) : (
          filtered.map((student, index) => (
            <div
              key={index}
              className="student-card"
              style={{
                width: "60%",
                padding: "20px",
                borderRadius: "15px",
                background: "#21262d",
                boxShadow: "0 4px 18px rgba(0,0,0,0.4)",
                border: "1px solid #30363d",
              }}
            >
              <p style={{ fontSize: "18px", margin: 0 }}>
                <strong>Name:</strong> {student.name}
              </p>
              <p style={{ margin: "5px 0" }}>
                <strong>Roll:</strong> {student.roll}
              </p>
              <p style={{ margin: 0 }}>
                <strong>Branch:</strong> {student.branch}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
