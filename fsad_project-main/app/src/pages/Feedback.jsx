import { useState } from "react";
import "./Feedback.css";

export default function Feedback() {
  // Teacher Feedback (Read-only - sent by teachers)
  const [teacherFeedback] = useState([
    {
      id: 1,
      subject: "Mathematics",
      feedbackType: "Assignment",
      message: "Great work on the integration worksheet! Keep practicing.",
      date: "2026-02-20",
      teacher: "Dr. Sharma",
      rating: 4,
    },
    {
      id: 2,
      subject: "Data Structures",
      feedbackType: "Quiz",
      message: "Need to focus more on linked list concepts.",
      date: "2026-02-18",
      teacher: "Prof. Patel",
      rating: 3,
    },
    {
      id: 3,
      subject: "DBMS",
      feedbackType: "Project",
      message: "Excellent database design! Well normalized schema.",
      date: "2026-02-15",
      teacher: "Dr. Verma",
      rating: 5,
    },
    {
      id: 4,
      subject: "English",
      feedbackType: "Essay",
      message: "Good essay structure. Work on improving vocabulary.",
      date: "2026-02-12",
      teacher: "Ms. Singh",
      rating: 4,
    },
  ]);

  // Feedback Forms Given by Teachers (For students to fill)
  const [teacherForms, setTeacherForms] = useState([
    {
      id: 1,
      subject: "Mathematics",
      title: "Mid-Semester Evaluation Form",
      description: "Please rate your understanding of calculus and algebra topics",
      dueDate: "2026-03-05",
      status: "Pending",
      teacher: "Dr. Sharma",
      questions: [
        "Rate your understanding of calculus (1-5)",
        "Rate your understanding of algebra (1-5)",
        "What topics need more clarification?",
      ],
    },
    {
      id: 2,
      subject: "DBMS",
      title: "Course Feedback Form",
      description: "Your feedback helps us improve the course quality",
      dueDate: "2026-03-10",
      status: "Pending",
      teacher: "Dr. Verma",
      questions: [
        "How would you rate the course content? (1-5)",
        "Are the lab sessions helpful? (Yes/No)",
        "What improvements do you suggest?",
      ],
    },
    {
      id: 3,
      subject: "Data Structures",
      title: "Learning Experience Survey",
      description: "Share your learning experience in this semester",
      dueDate: "2026-02-28",
      status: "Submitted",
      teacher: "Prof. Patel",
      questions: [
        "How clear are the explanations? (1-5)",
        "Are assignments aligned with lectures?",
      ],
    },
  ]);

  const [showTeacherForm, setShowTeacherForm] = useState(false);
  const [selectedForm, setSelectedForm] = useState(null);
  const [formResponses, setFormResponses] = useState({});
  const [showStudentRequestForm, setShowStudentRequestForm] = useState(false);
  const [newFeedbackRequest, setNewFeedbackRequest] = useState({
    subject: "",
    feedbackType: "Assignment",
    message: "",
  });

  // Handle Teacher Form Selection
  const handleSelectForm = (form) => {
    setSelectedForm(form);
    setFormResponses({});
  };

  // Handle Form Response Change
  const handleResponseChange = (questionIndex, value) => {
    setFormResponses({
      ...formResponses,
      [questionIndex]: value,
    });
  };

  // Submit Teacher Form
  const handleSubmitTeacherForm = () => {
    if (Object.keys(formResponses).length !== selectedForm.questions.length) {
      alert("Please answer all questions!");
      return;
    }

    // Update form status to submitted
    setTeacherForms(
      teacherForms.map((form) =>
        form.id === selectedForm.id ? { ...form, status: "Submitted" } : form
      )
    );

    alert("✅ Feedback form submitted successfully!");
    setSelectedForm(null);
    setFormResponses({});
  };

  // ✅ A) Handle Student Feedback Request (SAVE TO localStorage for Admin)
  const handleAddFeedbackRequest = (e) => {
    e.preventDefault();

    if (!newFeedbackRequest.subject || !newFeedbackRequest.message) {
      alert("Please fill all fields!");
      return;
    }

    // get student info from localStorage or fallback
    const userRaw = localStorage.getItem("user");
    let studentId = "2400031065";
    let studentName = "Student";
    if (userRaw) {
      try {
        const u = JSON.parse(userRaw);
        studentId = u.studentId ?? studentId;
        studentName = u.name ?? studentName;
      } catch {
        // ignore
      }
    }

    // save request so Admin Feedbacks.jsx can read it
    const raw = localStorage.getItem("studentFeedbacks");
    const existing = raw ? safeJsonParse(raw, []) : [];

    const newItem = {
      id: crypto.randomUUID(),
      studentId,
      studentName,
      subject: newFeedbackRequest.subject,
      feedbackType: newFeedbackRequest.feedbackType,
      message: newFeedbackRequest.message,
      createdAt: new Date().toISOString(),
      status: "New",
    };

    localStorage.setItem(
      "studentFeedbacks",
      JSON.stringify([newItem, ...existing])
    );

    alert("✅ Feedback request sent to teacher!");
    setNewFeedbackRequest({ subject: "", feedbackType: "Assignment", message: "" });
    setShowStudentRequestForm(false);
  };

  const getRatingStars = (rating) => {
    return "⭐".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div className="feedback-container">
      <h2>💬 Feedback Center</h2>

      {/* Tabs */}
      <div className="feedback-tabs">
        <button
          className={`tab-btn ${!showTeacherForm ? "active" : ""}`}
          onClick={() => {
            setShowTeacherForm(false);
            setSelectedForm(null);
          }}
        >
          📩 Teacher Feedback
        </button>
        <button
          className={`tab-btn ${showTeacherForm ? "active" : ""}`}
          onClick={() => setShowTeacherForm(true)}
        >
          📝 Feedback Forms
        </button>
      </div>

      {/* ============== TEACHER FEEDBACK TAB ============== */}
      {!showTeacherForm && (
        <>
          {/* Summary Cards */}
          <div className="feedback-summary">
            <div className="summary-card positive">
              <h4>Positive</h4>
              <p>{teacherFeedback.filter((f) => f.rating >= 4).length}</p>
            </div>
            <div className="summary-card average">
              <h4>Average</h4>
              <p>{teacherFeedback.filter((f) => f.rating === 3).length}</p>
            </div>
            <div className="summary-card needs-improvement">
              <h4>Needs Work</h4>
              <p>{teacherFeedback.filter((f) => f.rating < 3).length}</p>
            </div>
            <div className="summary-card total">
              <h4>Total</h4>
              <p>{teacherFeedback.length}</p>
            </div>
          </div>

          {/* Request Feedback Button */}
          <button
            className="add-feedback-btn"
            onClick={() => setShowStudentRequestForm(!showStudentRequestForm)}
          >
            {showStudentRequestForm ? "✕ Close Form" : "+ Request Feedback from Teacher"}
          </button>

          {/* Student Feedback Request Form */}
          {showStudentRequestForm && (
            <div className="feedback-form">
              <h3>Request Feedback from Teachers</h3>
              <form onSubmit={handleAddFeedbackRequest}>
                <div className="form-group">
                  <label>Subject *</label>
                  <select
                    value={newFeedbackRequest.subject}
                    onChange={(e) =>
                      setNewFeedbackRequest({
                        ...newFeedbackRequest,
                        subject: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">-- Select Subject --</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Data Structures">Data Structures</option>
                    <option value="DBMS">DBMS</option>
                    <option value="Operating Systems">Operating Systems</option>
                    <option value="English">English</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Feedback Type *</label>
                  <select
                    value={newFeedbackRequest.feedbackType}
                    onChange={(e) =>
                      setNewFeedbackRequest({
                        ...newFeedbackRequest,
                        feedbackType: e.target.value,
                      })
                    }
                  >
                    <option value="Assignment">Assignment</option>
                    <option value="Quiz">Quiz</option>
                    <option value="Project">Project</option>
                    <option value="Essay">Essay</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Your Message *</label>
                  <textarea
                    value={newFeedbackRequest.message}
                    onChange={(e) =>
                      setNewFeedbackRequest({
                        ...newFeedbackRequest,
                        message: e.target.value,
                      })
                    }
                    placeholder="Enter your feedback request..."
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button type="submit" className="submit-btn">
                    📤 Submit Request
                  </button>
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowStudentRequestForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Teacher Feedback List */}
          <div className="feedback-list">
            <h3>Feedback Received from Teachers</h3>
            {teacherFeedback.length > 0 ? (
              teacherFeedback.map((fb) => (
                <div key={fb.id} className="feedback-card">
                  <div className="feedback-header">
                    <div className="header-left">
                      <h4>{fb.subject}</h4>
                      <span className="feedback-type">{fb.feedbackType}</span>
                    </div>
                    <div className="header-right">
                      <span className="teacher">👨‍🏫 {fb.teacher}</span>
                      <span className="date">📅 {fb.date}</span>
                    </div>
                  </div>

                  <p className="feedback-message">{fb.message}</p>

                  <div className="feedback-footer">
                    <span className="stars">{getRatingStars(fb.rating)}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-feedback">No feedback received yet</p>
            )}
          </div>
        </>
      )}

      {/* ============== FEEDBACK FORMS TAB ============== */}
      {showTeacherForm && (
        <>
          {!selectedForm ? (
            <>
              {/* Summary of Forms */}
              <div className="forms-summary">
                <div className="summary-card pending">
                  <h4>Pending</h4>
                  <p>{teacherForms.filter((f) => f.status === "Pending").length}</p>
                </div>
                <div className="summary-card submitted">
                  <h4>Submitted</h4>
                  <p>{teacherForms.filter((f) => f.status === "Submitted").length}</p>
                </div>
                <div className="summary-card total">
                  <h4>Total Forms</h4>
                  <p>{teacherForms.length}</p>
                </div>
              </div>

              {/* Forms List */}
              <div className="forms-list">
                <h3>Available Feedback Forms</h3>
                {teacherForms.length > 0 ? (
                  teacherForms.map((form) => (
                    <div key={form.id} className="form-card">
                      <div className="form-card-header">
                        <div>
                          <h4>{form.title}</h4>
                          <p className="form-subject">{form.subject}</p>
                          <p className="form-description">{form.description}</p>
                        </div>
                        <div className="form-card-right">
                          <span className="form-teacher">📚 {form.teacher}</span>
                          <span className={`form-status ${form.status.toLowerCase()}`}>
                            {form.status}
                          </span>
                        </div>
                      </div>

                      <div className="form-card-footer">
                        <span className="due-date">📅 Due: {form.dueDate}</span>
                        {form.status === "Pending" && (
                          <button
                            className="fill-form-btn"
                            onClick={() => handleSelectForm(form)}
                          >
                            Fill Form →
                          </button>
                        )}
                        {form.status === "Submitted" && (
                          <span className="submitted-badge">✓ Submitted</span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-feedback">No forms available</p>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Form Filling View */}
              <div className="form-filling-view">
                <button className="back-btn" onClick={() => setSelectedForm(null)}>
                  ← Back to Forms
                </button>

                <div className="form-header">
                  <h3>{selectedForm.title}</h3>
                  <p className="form-description">{selectedForm.description}</p>
                  <div className="form-meta">
                    <span>Subject: {selectedForm.subject}</span>
                    <span>Teacher: {selectedForm.teacher}</span>
                    <span>Due: {selectedForm.dueDate}</span>
                  </div>
                </div>

                <div className="questions-container">
                  <h4>Questions</h4>
                  {selectedForm.questions.map((question, index) => (
                    <div key={index} className="question-item">
                      <label>
                        <strong>
                          Q{index + 1}: {question}
                        </strong>
                      </label>
                      <textarea
                        value={formResponses[index] || ""}
                        onChange={(e) => handleResponseChange(index, e.target.value)}
                        placeholder="Enter your answer..."
                        rows="3"
                      ></textarea>
                    </div>
                  ))}
                </div>

                <div className="form-actions">
                  <button className="submit-btn" onClick={handleSubmitTeacherForm}>
                    ✓ Submit Form
                  </button>
                  <button className="cancel-btn" onClick={() => setSelectedForm(null)}>
                    Cancel
                  </button>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

// ✅ B) helper for safe JSON parse
function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}