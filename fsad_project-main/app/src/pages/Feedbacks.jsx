const handleAddFeedbackRequest = (e) => {
  e.preventDefault();

  if (!newFeedbackRequest.subject || !newFeedbackRequest.message) {
    alert("Please fill all fields!");
    return;
  }

  // ✅ Get current student info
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

  // ✅ Save request so Admin Feedbacks.jsx can read it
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

  localStorage.setItem("studentFeedbacks", JSON.stringify([newItem, ...existing]));

  alert("✅ Feedback request sent to teacher!");
  setNewFeedbackRequest({ subject: "", feedbackType: "Assignment", message: "" });
  setShowStudentRequestForm(false);
};