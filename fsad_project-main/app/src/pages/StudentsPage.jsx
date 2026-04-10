import { useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState([
    { id: 1, name: "Afrin", class: "10A", percentage: 85 },
    { id: 2, name: "Rahul", class: "10A", percentage: 72 },
    { id: 3, name: "Sneha", class: "10B", percentage: 90 },
    { id: 4, name: "Arjun", class: "10B", percentage: 65 },
    { id: 4, name: "Junelia Samaddar", class: "10C", percentage: 65 },
    { id: 4, name: "SHaik Afrin", class: "10D", percentage: 50 },
    { id: 4, name: "Kilarapu sravya", class: "10A", percentage: 60 },
    { id: 4, name: "Priya", class: "10D", percentage: 75 },
    { id: 4, name: "mohanty puty", class: "10A", percentage: 100 },

    
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newClass, setNewClass] = useState("");
  const [newPercentage, setNewPercentage] = useState("");

  // 🆕 NEW STATES FOR EDIT
  const [editId, setEditId] = useState(null);

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🆕 UPDATED ADD (handles both add + edit)
  const handleAddStudent = () => {
    if (!newName || !newClass || !newPercentage) return;

    if (editId !== null) {
      // EDIT
      const updated = students.map((s) =>
        s.id === editId
          ? {
              ...s,
              name: newName,
              class: newClass,
              percentage: Number(newPercentage),
            }
          : s
      );
      setStudents(updated);
      setEditId(null);
    } else {
      // ADD
      const newStudent = {
        id: students.length + 1,
        name: newName,
        class: newClass,
        percentage: Number(newPercentage),
      };
      setStudents([...students, newStudent]);
    }

    setShowModal(false);
    setNewName("");
    setNewClass("");
    setNewPercentage("");
  };

  // 🆕 DELETE FUNCTION
  const handleDelete = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
  };

  // 🆕 EDIT FUNCTION
  const handleEdit = (student) => {
    setNewName(student.name);
    setNewClass(student.class);
    setNewPercentage(student.percentage);
    setEditId(student.id);
    setShowModal(true);
  };

  const getStatus = (percentage) => {
    if (percentage >= 85) return "Excellent";
    if (percentage >= 70) return "Good";
    return "At Risk";
  };

  const getStatusClass = (percentage) => {
    if (percentage >= 85) return "badge green";
    if (percentage >= 70) return "badge blue";
    return "badge red";
  };

  return (
    <div className="students-wrapper">
      <div className="card centered-card">
        <h2 className="section-title">Student Management</h2>

        <div className="student-controls">
          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="add-btn" onClick={() => setShowModal(true)}>
            + Add Student
          </button>
        </div>

        <table className="table modern-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Class</th>
              <th>Performance</th>
              <th>Status</th>
              {/* 🆕 ACTION COLUMN */}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.class}</td>
                <td>{s.percentage}%</td>
                <td>
                  <span className={getStatusClass(s.percentage)}>
                    {getStatus(s.percentage)}
                  </span>
                </td>

                {/* 🆕 BUTTONS */}
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(s)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editId ? "Edit Student" : "Add New Student"}</h3>

            <input
              type="text"
              placeholder="Student Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Class"
              value={newClass}
              onChange={(e) => setNewClass(e.target.value)}
            />

            <input
              type="number"
              placeholder="Performance %"
              value={newPercentage}
              onChange={(e) => setNewPercentage(e.target.value)}
            />

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => {
                  setShowModal(false);
                  setEditId(null);
                }}
              >
                Cancel
              </button>
              <button className="save-btn" onClick={handleAddStudent}>
                {editId ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}