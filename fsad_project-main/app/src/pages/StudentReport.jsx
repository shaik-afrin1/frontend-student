import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./StudentReport.css";

export default function StudentReport() {
  const [studentData] = useState({
    name: "Afrin Shaik",
    studentId: "2400031065",
    email: "afrin@student.com",
    semester: "4th Semester",
    batch: "2024-2028",
    department: "Computer Science",
  });

  // Marks Data
  const subjectMarks = [
    { subject: "Mathematics", marks: 78, grade: "A", credit: 4 },
    { subject: "Data Structures", marks: 65, grade: "B", credit: 3 },
    { subject: "DBMS", marks: 82, grade: "A", credit: 4 },
    { subject: "Operating Systems", marks: 74, grade: "B+", credit: 3 },
    { subject: "English", marks: 90, grade: "A+", credit: 2 },
  ];

  // Semester Performance
  const semesterPerformance = [
    { semester: "Sem 1", gpa: 7.2, marks: 72, grade: "B+" },
    { semester: "Sem 2", gpa: 7.8, marks: 78, grade: "A" },
    { semester: "Sem 3", gpa: 8.1, marks: 81, grade: "A" },
    { semester: "Sem 4", gpa: 8.4, marks: 84, grade: "A" },
  ];

  // Attendance
  const attendanceData = [
    { subject: "Mathematics", attendance: 85, classes: 42, total: 50 },
    { subject: "Data Structures", attendance: 68, classes: 34, total: 50 },
    { subject: "DBMS", attendance: 80, classes: 40, total: 50 },
    { subject: "Operating Systems", attendance: 75, classes: 37, total: 50 },
    { subject: "English", attendance: 92, classes: 46, total: 50 },
  ];

  // Monthly Progress
  const monthlyProgress = [
    { month: "January", marks: 75, attendance: 78, assignments: 80 },
    { month: "February", marks: 78, attendance: 82, assignments: 85 },
    { month: "March", marks: 82, attendance: 75, assignments: 88 },
    { month: "April", marks: 84, attendance: 88, assignments: 90 },
    { month: "May", marks: 86, attendance: 85, assignments: 92 },
  ];

  // Grade Distribution
  const gradeDistribution = [
    { grade: "A+", count: 1, percentage: 20 },
    { grade: "A", count: 2, percentage: 40 },
    { grade: "B+", count: 1, percentage: 20 },
    { grade: "B", count: 1, percentage: 20 },
  ];

  // Assessment Types
  const assessmentData = [
    { type: "Quizzes", average: 82 },
    { type: "Assignments", average: 88 },
    { type: "Midterm", average: 76 },
    { type: "Practical", average: 85 },
    { type: "Project", average: 90 },
    { type: "Final Exam", average: 84 },
  ];

  // Skill Assessment
  const skillData = [
    { skill: "Problem Solving", rating: 8.5 },
    { skill: "Communication", rating: 9.0 },
    { skill: "Time Management", rating: 7.5 },
    { skill: "Teamwork", rating: 8.8 },
    { skill: "Technical Skills", rating: 8.2 },
    { skill: "Analytical Thinking", rating: 8.6 },
  ];

  // Calculations
  const avgMarks = (
    subjectMarks.reduce((sum, s) => sum + s.marks, 0) / subjectMarks.length
  ).toFixed(1);

  const avgAttendance = (
    attendanceData.reduce((sum, a) => sum + a.attendance, 0) /
    attendanceData.length
  ).toFixed(1);

  const currentGPA = semesterPerformance[semesterPerformance.length - 1].gpa;
  const totalCredits = subjectMarks.reduce((sum, s) => sum + s.credit, 0);
  const totalPresent = attendanceData.reduce((sum, a) => sum + a.classes, 0);
  const totalClasses = attendanceData.reduce((sum, a) => sum + a.total, 0);

  const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899"];

  // Generate PDF Report (FIXED: uses autoTable(doc, ...) instead of doc.autoTable)
  const generatePDF = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" }); // pt works nicely with tables
    let y = 50;

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("DETAILED STUDENT REPORT", 297.5, y, { align: "center" });

    y += 25;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Student Name: ${studentData.name}`, 40, y);
    y += 16;
    doc.text(`Student ID: ${studentData.studentId}`, 40, y);
    y += 16;
    doc.text(`Email: ${studentData.email}`, 40, y);
    y += 16;
    doc.text(`Semester: ${studentData.semester}`, 40, y);
    y += 16;
    doc.text(`Department: ${studentData.department}`, 40, y);

    y += 22;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("ACADEMIC SUMMARY", 40, y);

    y += 16;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Overall GPA: ${currentGPA}`, 40, y);
    y += 14;
    doc.text(`Average Marks: ${avgMarks}%`, 40, y);
    y += 14;
    doc.text(`Average Attendance: ${avgAttendance}%`, 40, y);
    y += 14;
    doc.text(`Total Credits: ${totalCredits}`, 40, y);

    // Subject-wise marks table
    y += 22;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("SUBJECT-WISE MARKS", 40, y);

    y += 8;
    autoTable(doc, {
      startY: y,
      head: [["Subject", "Marks", "Grade", "Credit"]],
      body: subjectMarks.map((s) => [s.subject, `${s.marks}%`, s.grade, s.credit]),
      styles: { fontSize: 10 },
      headStyles: { fillColor: [99, 102, 241] }, // indigo
      margin: { left: 40, right: 40 },
    });

    // Attendance table
    y = (doc.lastAutoTable?.finalY ?? y) + 18;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("ATTENDANCE SUMMARY", 40, y);

    y += 8;
    autoTable(doc, {
      startY: y,
      head: [["Subject", "Attendance %", "Classes Attended", "Total Classes"]],
      body: attendanceData.map((a) => [
        a.subject,
        `${a.attendance}%`,
        `${a.classes}`,
        `${a.total}`,
      ]),
      styles: { fontSize: 10 },
      headStyles: { fillColor: [16, 185, 129] }, // green
      margin: { left: 40, right: 40 },
    });

    // Footer
    const pageCount = doc.getNumberOfPages();
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text(
        `Generated on: ${new Date().toLocaleString()}`,
        40,
        820
      );
      doc.text(`Page ${i} of ${pageCount}`, 555, 820, { align: "right" });
    }

    doc.save(`${studentData.studentId}_Detailed_Report.pdf`);
  };

  return (
    <div className="student-report-container">
      {/* Header Section */}
      <div className="report-header">
        <div className="header-left">
          <h1>📋 Detailed Student Report</h1>
          <p className="subtitle">Comprehensive Academic Performance Analysis</p>
        </div>
        <button className="pdf-btn" onClick={generatePDF}>
          📥 Download PDF Report
        </button>
      </div>

      {/* Student Info Cards */}
      <div className="student-info-section">
        <div className="info-card">
          <h4>Student Name</h4>
          <p>{studentData.name}</p>
        </div>
        <div className="info-card">
          <h4>Student ID</h4>
          <p>{studentData.studentId}</p>
        </div>
        <div className="info-card">
          <h4>Current Semester</h4>
          <p>{studentData.semester}</p>
        </div>
        <div className="info-card">
          <h4>Department</h4>
          <p>{studentData.department}</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="key-metrics">
        <div className="metric-card blue">
          <h3>Current GPA</h3>
          <p className="metric-value">{currentGPA}</p>
          <span className="metric-label">Out of 10.0</span>
        </div>
        <div className="metric-card green">
          <h3>Average Marks</h3>
          <p className="metric-value">{avgMarks}%</p>
          <span className="metric-label">Across All Subjects</span>
        </div>
        <div className="metric-card purple">
          <h3>Attendance</h3>
          <p className="metric-value">{avgAttendance}%</p>
          <span className="metric-label">
            {totalPresent} / {totalClasses} Classes
          </span>
        </div>
        <div className="metric-card orange">
          <h3>Total Credits</h3>
          <p className="metric-value">{totalCredits}</p>
          <span className="metric-label">This Semester</span>
        </div>
      </div>

      {/* Graphs Section */}
      <div className="graphs-section">
        {/* 1. Subject Marks Bar Chart */}
        <div className="graph-card">
          <h3>📊 Subject-wise Marks</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectMarks}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="marks" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 2. Semester Performance Line Chart */}
        <div className="graph-card">
          <h3>📈 Semester Performance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={semesterPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semester" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="gpa"
                stroke="#667eea"
                strokeWidth={3}
                name="GPA"
              />
              <Line
                type="monotone"
                dataKey="marks"
                stroke="#10b981"
                strokeWidth={3}
                name="Marks"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 3. Attendance Bar Chart */}
        <div className="graph-card">
          <h3>✅ Subject-wise Attendance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar
                dataKey="attendance"
                fill="#10b981"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 4. Monthly Progress Area Chart */}
        <div className="graph-card">
          <h3>📅 Monthly Progress Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyProgress}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="marks"
                stackId="1"
                stroke="#667eea"
                fill="#667eea"
                name="Marks"
                opacity={0.8}
              />
              <Area
                type="monotone"
                dataKey="attendance"
                stackId="1"
                stroke="#10b981"
                fill="#10b981"
                name="Attendance"
                opacity={0.8}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* 5. Grade Distribution Pie Chart */}
        <div className="graph-card">
          <h3>🎯 Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ grade, percentage }) => `${grade}: ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} subjects`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 6. Assessment Types Bar Chart */}
        <div className="graph-card">
          <h3>📝 Assessment Type Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={assessmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" angle={-45} textAnchor="end" height={100} />
              <YAxis domain={[0, 100]} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar
                dataKey="average"
                fill="#f59e0b"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 7. Skill Assessment Horizontal Bar Chart */}
        <div className="graph-card">
          <h3>⭐ Skill Assessment</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={skillData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 10]} />
              <YAxis dataKey="skill" type="category" width={120} />
              <Tooltip formatter={(value) => `${value}/10`} />
              <Bar
                dataKey="rating"
                fill="#8b5cf6"
                radius={[0, 8, 8, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 8. Subject Marks Table */}
        <div className="table-card">
          <h3>📚 Subject-wise Details</h3>
          <table className="detail-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Credit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {subjectMarks.map((subject, idx) => (
                <tr key={idx}>
                  <td className="subject-name">{subject.subject}</td>
                  <td className="marks-value">{subject.marks}%</td>
                  <td className="grade-badge">{subject.grade}</td>
                  <td className="credit-value">{subject.credit}</td>
                  <td
                    className={
                      subject.marks >= 70 ? "status-pass" : "status-fail"
                    }
                  >
                    {subject.marks >= 70 ? "✅ Pass" : "❌ Fail"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 9. Attendance Table */}
        <div className="table-card">
          <h3>✓ Attendance Details</h3>
          <table className="detail-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Attendance %</th>
                <th>Classes Attended</th>
                <th>Total Classes</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((att, idx) => (
                <tr key={idx}>
                  <td className="subject-name">{att.subject}</td>
                  <td className="attendance-value">{att.attendance}%</td>
                  <td>{att.classes}</td>
                  <td>{att.total}</td>
                  <td
                    className={
                      att.attendance >= 75
                        ? "status-good"
                        : att.attendance >= 65
                          ? "status-average"
                          : "status-poor"
                    }
                  >
                    {att.attendance >= 75
                      ? "✅ Good"
                      : att.attendance >= 65
                        ? "⚠️ Average"
                        : "❌ Poor"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Section */}
      <div className="summary-section">
        <div className="summary-card">
          <h3>📊 Overall Performance</h3>
          <ul className="summary-list">
            <li>
              <strong>Total Subjects:</strong> {subjectMarks.length}
            </li>
            <li>
              <strong>Passed Subjects:</strong>{" "}
              {subjectMarks.filter((s) => s.marks >= 70).length}
            </li>
            <li>
              <strong>Excellent Grades (A+, A):</strong>{" "}
              {gradeDistribution
                .filter((g) => g.grade === "A+" || g.grade === "A")
                .reduce((sum, g) => sum + g.count, 0)}
            </li>
            <li>
              <strong>Highest Marks:</strong>{" "}
              {Math.max(...subjectMarks.map((s) => s.marks))}%
            </li>
            <li>
              <strong>Lowest Marks:</strong>{" "}
              {Math.min(...subjectMarks.map((s) => s.marks))}%
            </li>
          </ul>
        </div>

        <div className="summary-card">
          <h3>✅ Attendance Status</h3>
          <ul className="summary-list">
            <li>
              <strong>Total Classes:</strong> {totalClasses}
            </li>
            <li>
              <strong>Classes Attended:</strong> {totalPresent}
            </li>
            <li>
              <strong>Classes Absent:</strong> {totalClasses - totalPresent}
            </li>
            <li>
              <strong>Attendance Rate:</strong> {avgAttendance}%
            </li>
            <li>
              <strong>Status:</strong>{" "}
              {avgAttendance >= 75 ? "✅ Eligible" : "❌ At Risk"}
            </li>
          </ul>
        </div>

        <div className="summary-card">
          <h3>🎯 Recommendations</h3>
          <ul className="summary-list">
            <li>✓ Maintain current academic performance</li>
            <li>✓ Focus on weak subjects: Data Structures</li>
            <li>✓ Improve attendance in all subjects</li>
            <li>✓ Continue consistent assignment submissions</li>
            <li>✓ Prepare well for final examinations</li>
          </ul>
        </div>
      </div>
    </div>
  );
}