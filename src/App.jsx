import React, { useState } from "react";
import "./App.css";

function App() {
  const [totalClasses, setTotalClasses] = useState("");
  const [attendedClasses, setAttendedClasses] = useState("");
  const [result, setResult] = useState(null);

  // calculate attendance
  const calculateAttendance = () => {
    const total = Number(totalClasses);
    const attended = Number(attendedClasses);

    if (isNaN(total) || isNaN(attended) || total <= 0) {
      alert("Please enter valid numbers!");
      return;
    }
    if (attended > total) {
      alert("Attended classes cannot be more than total classes!");
      return;
    }

    const percentage = (attended / total) * 100;

    setResult({
      total,
      attended,
      percentage: percentage.toFixed(2),
      status: percentage >= 75 ? "Eligible ✅" : "Not Eligible ❌"
    });
  };

  // clear inputs
  const clearAll = () => {
    setTotalClasses("");
    setAttendedClasses("");
    setResult(null);
  };

  return (
    <div className="App">
      <h1>📅 Attendance Calculator</h1>

      <input
        type="number"
        placeholder="Enter Total Classes"
        value={totalClasses}
        onChange={(e) => setTotalClasses(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Attended Classes"
        value={attendedClasses}
        onChange={(e) => setAttendedClasses(e.target.value)}
      />

      <div className="buttons">
        <button onClick={calculateAttendance} className="calculate-btn">Calculate</button>
        <button onClick={clearAll} className="clear-btn">Clear</button>
      </div>

      {result && (
        <div className="output">
          <h3>Total Classes: {result.total}</h3>
          <h3>Attended: {result.attended}</h3>
          <h3>Attendance %: {result.percentage}%</h3>
          <h3>Status: {result.status}</h3>
        </div>
      )}
    </div>
  );
}

export default App;
