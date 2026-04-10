import { useState } from "react";
import Assignments from "./Assignments";
import "./AssignmentsButton.css";

export default function AssignmentsButton() {
  const [showAssignments, setShowAssignments] = useState(false);

  const toggleAssignments = () => {
    setShowAssignments(!showAssignments);
  };

  return (
    <div className="assignments-button-wrapper">
      <button
        className="assignments-btn"
        onClick={toggleAssignments}
        aria-expanded={showAssignments}
      >
        <span className="btn-icon">📝</span>
        <span className="btn-text">
          {showAssignments ? "Hide Assignments" : "View Assignments"}
        </span>
        <span className={`arrow ${showAssignments ? "open" : ""}`}>▼</span>
      </button>

      {showAssignments && (
        <div className="assignments-panel">
          <Assignments />
        </div>
      )}
    </div>
  );
}