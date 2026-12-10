
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://localhost:5000/api/students'

function App() {
  const departments = [
    'Computer Science Engineering',
    'Information Technology',
    'Artificial Intelligence and Data Science',
    'Artificial Intelligence and Machine Learning',
    'Cyber Security',
    'Computer Science and Business Systems',
    'Electronics and Communication Engineering',
    'Electrical and Electronics Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Biomedical Engineering',
    'Chemical Engineering',
    'Biotechnology',
    'Agricultural Engineering',
    'Automobile Engineering',
    'Mechatronics Engineering',
    'Internet of Things',
    'Computer and Communication Engineering'
  ]

  const [students, setStudents] = useState([])

  const [form, setForm] = useState({
    name: '',
    registerNo: '',
    email: '',
    department: '',
    year: '',
    phone: ''
  })

  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)

  // Get students from MySQL through backend API
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL)
      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
      alert('Unable to load students. Please check the backend server.')
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const resetForm = () => {
    setForm({
      name: '',
      registerNo: '',
      email: '',
      department: '',
      year: '',
      phone: ''
    })
    setEditId(null)
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Register or update student through API
  const handleSubmit = async (e) => {
    e.preventDefault()

    const duplicate = students.some(
      student =>
        student.registerNo.toLowerCase() ===
          form.registerNo.trim().toLowerCase() &&
        student.id !== editId
    )

    if (duplicate) {
      alert('Register number already exists!')
      return
    }

    const studentData = {
      ...form,
      registerNo: form.registerNo.trim()
    }

    try {
      if (editId !== null) {
        await axios.put(`${API_URL}/${editId}`, studentData)
        alert('Student details updated successfully!')
      } else {
        await axios.post(API_URL, studentData)
        alert('Student registered successfully!')
      }

      await fetchStudents()
      resetForm()

    } catch (error) {
      console.error('Error saving student:', error)
      alert(
        error.response?.data?.message ||
        'Unable to save student. Please check the backend.'
      )
    }
  }

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      registerNo: student.registerNo,
      email: student.email,
      department: student.department,
      year: student.year,
      phone: student.phone
    })

    setEditId(student.id)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Delete student through API
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`${API_URL}/${id}`)

        if (editId === id) {
          resetForm()
        }

        await fetchStudents()
        alert('Student deleted successfully!')

      } catch (error) {
        console.error('Error deleting student:', error)
        alert('Unable to delete student. Please try again.')
      }
    }
  }

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.registerNo} ${student.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="app">

      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">S</span>
          <span>
            Student<span className="brand-light">Hub</span>
          </span>
        </div>

        <span className="admin-label">Admin Dashboard</span>
      </header>

      <main className="container">

        <section className="welcome">
          <div>
            <p className="eyebrow">STUDENT MANAGEMENT SYSTEM</p>
            <h1>Student Dashboard</h1>
            <p className="subtitle">
              Register, manage and organize student information.
            </p>
          </div>

          <div className="welcome-icon">🎓</div>
        </section>

        <section className="stats">

          <div className="stat-card">
            <span className="stat-icon blue">👨‍🎓</span>
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">🏫</span>
            <div>
              <p>Departments</p>
              <h2>
                {new Set(students.map(s => s.department)).size}
              </h2>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <div>
              <p>Registered Records</p>
              <h2>{students.length}</h2>
            </div>
          </div>

        </section>

        <section className="panel">

          <div className="section-heading">
            <div>
              <h2>
                {editId !== null ? 'Edit Student Details' : 'Student Registration'}
              </h2>
              <p>Enter the student information below.</p>
            </div>

            <span className="form-tag">Registration Form</span>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="field">
                <label>Student Name *</label>
                <input
                  name="name"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  minLength="2"
                />
              </div>

              <div className="field">
                <label>Register Number *</label>
                <input
                  name="registerNo"
                  placeholder="Enter register number"
                  value={form.registerNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Department *</label>

                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>

                  {departments.map((department, index) => (
                    <option key={index} value={department}>
                      {department}
                    </option>
                  ))}

                </select>
              </div>

              <div className="field">
                <label>Academic Year *</label>

                <select
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              <div className="field">
                <label>Phone Number *</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={form.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  title="Enter a valid 10-digit phone number"
                  required
                />
              </div>

            </div>

            <div className="form-actions">

              <button type="submit" className="primary-btn">
                {editId !== null ? 'Update Student' : '+ Register Student'}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </section>

        <section className="panel student-panel">

          <div className="section-heading">
            <div>
              <h2>Registered Students</h2>
              <p>View and manage all student records.</p>
            </div>

            <span className="count-tag">
              {students.length} Students
            </span>
          </div>

          <div className="search-box">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search by name, register number or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Register No.</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredStudents.length > 0 ? (

                  filteredStudents.map(student => (

                    <tr key={student.id}>

                      <td className="student-name">
                        {student.name}
                      </td>

                      <td>{student.registerNo}</td>
                      <td>{student.department}</td>
                      <td>{student.year}</td>
                      <td>{student.email}</td>
                      <td>{student.phone}</td>

                      <td>
                        <div className="actions">

                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="7" className="empty">
                      {search
                        ? 'No matching students found.'
                        : 'No student records yet. Register your first student!'}
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>

        <footer>
          StudentHub © 2026 | Student Registration & Management System
        </footer>

      </main>

    </div>
  )
}

export default App
