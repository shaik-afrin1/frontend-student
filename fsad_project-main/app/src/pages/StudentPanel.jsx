import { useState } from "react";
import "./StudentPanel.css";
import Attendance from "./Attendance";
import Assignments from "./Assignments";

export default function StudentPanel() {
  const [showAssignments, setShowAssignments] = useState(false);

  return (
    <div className="student-panel">
      <h1>Student Dashboard</h1>

      {/* Attendance Section */}
      <div className="attendance-section">
        <Attendance />
      </div>

      {/* Assignments Button - Below Attendance */}
      <button
        className="assignments-toggle-btn"
        onClick={() => setShowAssignments(!showAssignments)}
      >
        📝 {showAssignments ? "Hide Assignments" : "View Assignments"} ▼
      </button>

      {/* Assignments Section - Shows/Hides on button click */}
      {showAssignments && (
        <div className="assignments-section">
          <Assignments />
        </div>
      )}
    </div>
  );
}