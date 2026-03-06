import React, { useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    roll: "",
    class: "",
  });

  // Add Student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !roll.trim() || !studentClass.trim()) {
      alert("All fields are required");
      return;
    }

    const rollExists = students.some((s) => s.roll === roll);
    if (rollExists) {
      alert("Roll number must be unique");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name,
      roll,
      class: studentClass,
    };

    setStudents([...students, newStudent]);
    setName("");
    setRoll("");
    setStudentClass("");
  };

  // Delete Student
  const deleteStudent = (id) => {
    const updated = students.filter((student) => student.id !== id);
    setStudents(updated);
  };

  // Start Edit
  const startEdit = (student) => {
    setEditId(student.id);
    setEditData(student);
  };

  // Handle Edit Change
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  // Save Edit
  const saveEdit = (id) => {
    if (
      !editData.name.trim() ||
      !editData.roll.trim() ||
      !editData.class.trim()
    ) {
      alert("All fields are required");
      return;
    }

    const rollExists = students.some(
      (s) => s.roll === editData.roll && s.id !== id
    );

    if (rollExists) {
      alert("Roll number must be unique");
      return;
    }

    const updated = students.map((student) =>
      student.id === id ? editData : student
    );

    setStudents(updated);
    setEditId(null);
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditId(null);
  };

  // Search Filter
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>Student List Management App</h2>

      {/* Add Student Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Roll Number"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />
        <input
          type="text"
          placeholder="Class (e.g., 10A)"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by student name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: "15px" }}
      />

      {/* Table */}
      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td colSpan="5" align="center">
                No students found
              </td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>

                <td>
                  {editId === student.id ? (
                    <input
                      type="text"
                      name="name"
                      value={editData.name}
                      onChange={handleEditChange}
                    />
                  ) : (
                    student.name
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      type="text"
                      name="roll"
                      value={editData.roll}
                      onChange={handleEditChange}
                    />
                  ) : (
                    student.roll
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <input
                      type="text"
                      name="class"
                      value={editData.class}
                      onChange={handleEditChange}
                    />
                  ) : (
                    student.class
                  )}
                </td>

                <td>
                  {editId === student.id ? (
                    <>
                      <button onClick={() => saveEdit(student.id)}>
                        Save
                      </button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(student)}>
                        Edit
                      </button>
                      <button
                        onClick={() => deleteStudent(student.id)}
                        style={{ marginLeft: "5px" }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;