import { useState } from "react";
import "./Assignments.css";

export default function Assignments() {
  const [assignments] = useState([
    {
      id: 1,
      subject: "Mathematics",
      title: "Integration Worksheet",
      dueDate: "2026-03-05",
      status: "Pending",
    },
    {
      id: 2,
      subject: "Data Structures",
      title: "Linked List Implementation",
      dueDate: "2026-03-10",
      status: "Submitted",
    },
    {
      id: 3,
      subject: "Operating Systems",
      title: "Process Scheduling Report",
      dueDate: "2026-03-15",
      status: "Pending",
    },
    {
      id: 4,
      subject: "English",
      title: "Essay Writing - Technology Impact",
      dueDate: "2026-03-08",
      status: "Pending",
    },
    {
      id: 5,
      subject: "DBMS",
      title: "Database Design Project",
      dueDate: "2026-03-12",
      status: "Submitted",
    },
    {
      id: 6,
      subject: "English",
      title: "Literature Analysis Paper",
      dueDate: "2026-03-20",
      status: "Pending",
    },
    {
      id: 7,
      subject: "DBMS",
      title: "SQL Queries Assignment",
      dueDate: "2026-03-18",
      status: "Pending",
    },
    {
      id: 8,
      subject: "Mathematics",
      title: "Calculus Problem Set",
      dueDate: "2026-03-22",
      status: "Not Started",
    },
    {
      id: 9,
      subject: "Data Structures",
      title: "Graph Theory Implementation",
      dueDate: "2026-03-25",
      status: "Pending",
    },
    {
      id: 10,
      subject: "Operating Systems",
      title: "Memory Management Report",
      dueDate: "2026-03-28",
      status: "Submitted",
    },
  ]);

  // Count assignments by status
  const totalAssignments = assignments.length;
  const pendingCount = assignments.filter(a => a.status === "Pending").length;
  const submittedCount = assignments.filter(a => a.status === "Submitted").length;
  const notStartedCount = assignments.filter(a => a.status === "Not Started").length;

  return (
    <div className="assignments-container">
      <h2>📚 Assignments</h2>

      {/* Summary Cards */}
      <div className="assignments-summary">
        <div className="summary-card total">
          <h4>Total Assignments</h4>
          <p>{totalAssignments}</p>
        </div>
        <div className="summary-card pending">
          <h4>Pending</h4>
          <p>{pendingCount}</p>
        </div>
        <div className="summary-card submitted">
          <h4>Submitted</h4>
          <p>{submittedCount}</p>
        </div>
        <div className="summary-card notstarted">
          <h4>Not Started</h4>
          <p>{notStartedCount}</p>
        </div>
      </div>

      {/* Assignments Table */}
      <table className="assignment-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Title</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {assignments.map((item) => (
            <tr key={item.id}>
              <td>{item.subject}</td>
              <td>{item.title}</td>
              <td>{item.dueDate}</td>
              <td>
                <span
                  className={
                    item.status === "Submitted"
                      ? "status-submitted"
                      : item.status === "Pending"
                      ? "status-pending"
                      : "status-notstarted"
                  }
                >
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}