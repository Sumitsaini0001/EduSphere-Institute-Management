import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'https://edusphere-backend-0g9t.onrender.com/api/students/'
const LOGIN_API_URL = 'https://edusphere-backend-0g9t.onrender.com/api/login/'
const TEACHERS_API_URL = 'https://edusphere-backend-0g9t.onrender.com/api/teachers/'
const ATTENDANCE_API_URL = 'https://edusphere-backend-0g9t.onrender.com/api/attendance/'
const EXAMS_API_URL = 'https://edusphere-backend-0g9t.onrender.com/api/exams/'
const RESULTS_API_URL = 'https://edusphere-backend-0g9t.onrender.com/api/results/'
const FEES_API_URL = 'https://edusphere-backend-0g9t.onrender.com/api/fees/'

function App() {
  const [page, setPage] = useState('Dashboard')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [students, setStudents] = useState([])
  const [teachers, setTeachers] = useState([])
  const [attendance, setAttendance] = useState([])
  const [exams, setExams] = useState([])
  const [results, setResults] = useState([])
  const [fees, setFees] = useState([])
  const [feeLoading, setFeeLoading] = useState(true)
  const [feeSaving, setFeeSaving] = useState(false)

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [showTeacherForm, setShowTeacherForm] = useState(false)

  const [loading, setLoading] = useState(true)
  const [teacherLoading, setTeacherLoading] = useState(true)
  const [attendanceLoading, setAttendanceLoading] = useState(true)
  const [examLoading, setExamLoading] = useState(true)
  const [resultLoading, setResultLoading] = useState(true)

  const [saving, setSaving] = useState(false)
  const [teacherSaving, setTeacherSaving] = useState(false)
  const [attendanceSaving, setAttendanceSaving] = useState(false)
  const [examSaving, setExamSaving] = useState(false)
  const [resultSaving, setResultSaving] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [form, setForm] = useState({ name: '', email: '', course: '' })
  const [teacherForm, setTeacherForm] = useState({ name: '', email: '', subject: '' })
  const [attendanceForm, setAttendanceForm] = useState({
    student: '',
    date: new Date().toLocaleDateString('en-CA'),
    status: 'Present'
  })
  const [examForm, setExamForm] = useState({
    name: '',
    subject: '',
    total_marks: '',
    exam_date: new Date().toLocaleDateString('en-CA')
  })
  const [resultForm, setResultForm] = useState({
    student: '',
    exam: '',
    marks_obtained: ''
  })
  const [feeForm, setFeeForm] = useState({
  student: '',
  total_amount: '',
  paid_amount: '0',
  due_date: new Date().toLocaleDateString('en-CA')
  })

  const menu = [
    'Dashboard',
    'Students',
    'Teachers',
    'Attendance',
    'Examinations',
    'Fees & Payments',
    'Reports'
  ]

  
async function loadStudents() {
  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(API_URL, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) throw new Error('Students load nahi hue.')

    setStudents(await response.json())
  } catch (err) {
    setError(err.message + ' Django server check karo.')
  } finally {
    setLoading(false)
  }
}


 
async function loadTeachers() {
  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(TEACHERS_API_URL, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) throw new Error('Teachers load nahi hue.')

    setTeachers(await response.json())
  } catch (err) {
    setError(err.message + ' Django server check karo.')
  } finally {
    setTeacherLoading(false)
  }
}


  
async function loadAttendance() {
  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(ATTENDANCE_API_URL, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) throw new Error('Attendance load nahi hui.')

    setAttendance(await response.json())
  } catch (err) {
    setError(err.message + ' Django server check karo.')
  } finally {
    setAttendanceLoading(false)
  }
}


  
async function loadExams() {
  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(EXAMS_API_URL, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) throw new Error('Exams load nahi hue.')

    setExams(await response.json())
  } catch (err) {
    setError(err.message + ' Django server check karo.')
  } finally {
    setExamLoading(false)
  }
}


  
async function loadResults() {
  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(RESULTS_API_URL, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) throw new Error('Results load nahi hue.')

    setResults(await response.json())
  } catch (err) {
    setError(err.message + ' Django server check karo.')
  } finally {
    setResultLoading(false)
  }
}


useEffect(() => {
  if (isLoggedIn) {
    loadStudents()
    loadTeachers()
    loadAttendance()
    loadExams()
    loadResults()
    loadFees()
  }
}, [isLoggedIn])

 
async function loadFees() {
  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(FEES_API_URL, {
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) throw new Error('Fees load nahi hui.')

    setFees(await response.json())
  } catch (err) {
    setError(err.message + ' Django server check karo.')
  } finally {
    setFeeLoading(false)
  }
}


  
async function addStudent(e) {
  e.preventDefault()
  setSaving(true)
  setError('')
  setSuccess('')

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        course: form.course,
        status: 'Active'
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.email?.[0] || data.name?.[0] || 'Student save nahi hua.')
    }

    setStudents(previous => [...previous, data])
    setForm({ name: '', email: '', course: '' })
    setShowForm(false)
    setSuccess('Student successfully added!')
  } catch (err) {
    setError(err.message)
  } finally {
    setSaving(false)
  }
}

 async function deleteStudent(id) {
  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(`${API_URL}${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    })

    if (!response.ok) throw new Error('Student delete nahi hua.')

    setStudents(students.filter(student => student.id !== id))
    setAttendance(attendance.filter(item => item.student !== id))
    setResults(results.filter(item => item.student !== id))
  } catch (err) {
    setError(err.message)
  }
}
  async function addFee() {
  if (!feeForm.student || !feeForm.total_amount || !feeForm.due_date) {
    setError('Please fill all required fee details.')
    return
  }

  const total = Number(feeForm.total_amount)
  const paid = Number(feeForm.paid_amount)

  if (total <= 0 || paid < 0 || paid > total) {
    setError('Please enter valid fee amounts.')
    return
  }

  setFeeSaving(true)

  try {
    const token = localStorage.getItem('authToken')
    const response = await fetch(FEES_API_URL, {
      method: 'POST',
      headers: {
  'Authorization': `Token ${token}`,
  'Content-Type': 'application/json',
},
      body: JSON.stringify({
        student: Number(feeForm.student),
        total_amount: total,
        paid_amount: paid,
        due_date: feeForm.due_date
      })
    })

    const data = await response.json()
    if (!response.ok) throw new Error(JSON.stringify(data))

    setFees(previous => [data, ...previous])
    setFeeForm({
      student: '',
      total_amount: '',
      paid_amount: '0',
      due_date: new Date().toLocaleDateString('en-CA')
    })
    setSuccess('Fee added successfully.')
    setError('')
  } catch (err) {
    setError('Fee add nahi hui. ' + err.message)
  } finally {
    setFeeSaving(false)
  }
}

async function deleteFee(id) {
  if (!window.confirm('Are you sure you want to delete this fee?')) return

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(`${FEES_API_URL}${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    })

    if (!response.ok) throw new Error('Delete failed.')

    setFees(previous => previous.filter(fee => fee.id !== id))
    setSuccess('Fee deleted successfully.')
    setError('')
  } catch (err) {
    setError(err.message)
  }
}

async function editFee(fee) {
  const paidAmount = window.prompt(
    'Enter updated paid amount:',
    fee.paid_amount
  )

  if (paidAmount === null) return

  const paid = Number(paidAmount)

  if (paid < 0 || paid > Number(fee.total_amount)) {
    alert('Please enter a valid paid amount.')
    return
  }

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(`${FEES_API_URL}${fee.id}/`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ paid_amount: paid })
    })

    if (!response.ok) throw new Error('Fee update failed.')

    const updatedFee = await response.json()

    setFees(previous =>
      previous.map(item =>
        item.id === fee.id ? updatedFee : item
      )
    )

    setSuccess('Fee updated successfully.')
    setError('')
  } catch (err) {
    setError(err.message)
  }
}

  async function addTeacher(e) {
  e.preventDefault()
  setTeacherSaving(true)
  setError('')
  setSuccess('')

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(TEACHERS_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: teacherForm.name.trim(),
        email: teacherForm.email.trim(),
        subject: teacherForm.subject.trim()
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.email?.[0] || data.name?.[0] || data.subject?.[0] || 'Teacher save nahi hua.')
    }

    setTeachers(previous => [...previous, data])
    setTeacherForm({ name: '', email: '', subject: '' })
    setShowTeacherForm(false)
    setSuccess('Teacher successfully added!')
  } catch (err) {
    setError(err.message)
  } finally {
    setTeacherSaving(false)
  }
}

 
async function deleteTeacher(id) {
  if (!window.confirm('Are you sure you want to delete this teacher?')) return

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(`${TEACHERS_API_URL}${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    })

    if (!response.ok) throw new Error('Teacher delete nahi hua.')

    setTeachers(previous => previous.filter(teacher => teacher.id !== id))
    setSuccess('Teacher deleted successfully!')
  } catch (err) {
    setError(err.message)
  }
}


async function markAttendance(e) {
  e.preventDefault()

  if (!attendanceForm.student) {
    setError('Please select a student.')
    return
  }

  setAttendanceSaving(true)
  setError('')
  setSuccess('')

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(ATTENDANCE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        student: Number(attendanceForm.student),
        date: attendanceForm.date,
        status: attendanceForm.status
      })
    })

    const data = await response.json()

    if (!response.ok) {
      const message = data.non_field_errors?.[0] ||
        data.student?.[0] || data.date?.[0] || data.status?.[0] ||
        'Attendance save nahi hui. Is student ki attendance is date par pehle se ho sakti hai.'
      throw new Error(message)
    }

    setSuccess('Attendance successfully saved!')
    await loadAttendance()
  } catch (err) {
    setError(err.message)
  } finally {
    setAttendanceSaving(false)
  }
}

 
async function deleteAttendance(id) {
  if (!window.confirm('Delete this attendance record?')) return

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(`${ATTENDANCE_API_URL}${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    })

    if (!response.ok) throw new Error('Attendance delete nahi hui.')

    setAttendance(previous => previous.filter(item => item.id !== id))
    setSuccess('Attendance record deleted!')
  } catch (err) {
    setError(err.message)
  }
}


  async function addExam(e) {
  e.preventDefault()
  setExamSaving(true)
  setError('')
  setSuccess('')

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(EXAMS_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: examForm.name.trim(),
        subject: examForm.subject.trim(),
        total_marks: Number(examForm.total_marks),
        exam_date: examForm.exam_date
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.name?.[0] || data.subject?.[0] ||
        data.total_marks?.[0] || data.exam_date?.[0] || 'Exam save nahi hua.')
    }

    setExams(previous => [...previous, data])
    setExamForm({
      name: '',
      subject: '',
      total_marks: '',
      exam_date: new Date().toLocaleDateString('en-CA')
    })
    setSuccess('Exam successfully created!')
  } catch (err) {
    setError(err.message)
  } finally {
    setExamSaving(false)
  }
}

  async function deleteExam(id) {
  if (!window.confirm('Delete this exam? Its saved results will also be deleted.')) return

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(`${EXAMS_API_URL}${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    })

    if (!response.ok) throw new Error('Exam delete nahi hua.')

    setExams(previous => previous.filter(exam => exam.id !== id))
    setResults(previous => previous.filter(result => result.exam !== id))
    setSuccess('Exam deleted successfully!')
  } catch (err) {
    setError(err.message)
  }
}
async function addResult(e) {
  e.preventDefault()

  const selectedExam = exams.find(exam => exam.id === Number(resultForm.exam))
  const marks = Number(resultForm.marks_obtained)

  if (!resultForm.student || !resultForm.exam) {
    setError('Please select a student and exam.')
    return
  }

  if (!selectedExam) {
    setError('Selected exam nahi mila. Please refresh karo.')
    return
  }

  if (marks < 0 || marks > selectedExam.total_marks) {
    setError(`Marks 0 se ${selectedExam.total_marks} ke beech hone chahiye.`)
    return
  }

  setResultSaving(true)
  setError('')
  setSuccess('')

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(RESULTS_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        student: Number(resultForm.student),
        exam: Number(resultForm.exam),
        marks_obtained: marks
      })
    })

    const data = await response.json()

    if (!response.ok) {
      const message = data.non_field_errors?.[0] ||
        data.student?.[0] || data.exam?.[0] ||
        data.marks_obtained?.[0] ||
        'Result save nahi hua. Is student ka result is exam mein pehle se ho sakta hai.'
      throw new Error(message)
    }

    setSuccess('Student result successfully saved!')
    setResultForm({ student: '', exam: '', marks_obtained: '' })
    await loadResults()
  } catch (err) {
    setError(err.message)
  } finally {
    setResultSaving(false)
  }
}
  async function deleteResult(id) {
  if (!window.confirm('Delete this result?')) return

  try {
    const token = localStorage.getItem('authToken')

    const response = await fetch(`${RESULTS_API_URL}${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    })

    if (!response.ok) throw new Error('Result delete nahi hua.')

    setResults(previous => previous.filter(result => result.id !== id))
    setSuccess('Result deleted successfully!')
  } catch (err) {
    setError(err.message)
  }
}

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.email} ${student.id} ${student.course}`
      .toLowerCase().includes(search.toLowerCase())
  )

  const filteredTeachers = teachers.filter(teacher =>
    `${teacher.name} ${teacher.email} ${teacher.id} ${teacher.subject}`
      .toLowerCase().includes(search.toLowerCase())
  )

  const activeStudents = students.filter(student => student.status === 'Active').length
  const inactiveStudents = students.filter(student => student.status === 'Inactive').length
  const presentCount = attendance.filter(item => item.status === 'Present').length
  const absentCount = attendance.filter(item => item.status === 'Absent').length
  const lateCount = attendance.filter(item => item.status === 'Late').length
  return (
  <div>
    {!isLoggedIn ? (
  <div className="login-page">
    <div className="login-card">
      <h1>EduSphere</h1>
      <div className="login-logo">
  <span>✦</span>
</div>
      <p>Institute Management System</p>
      <h2>Welcome Back!</h2>
      <p className="login-subtitle">
  Sign in to access your institute dashboard
</p>
     
<form onSubmit={async (e) => {
  e.preventDefault()

  try {
    const response = await fetch(LOGIN_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: loginEmail,
        password: loginPassword,
      }),
    })

    const data = await response.json()

    if (response.ok && data.success) {
      localStorage.setItem('authToken', data.token)
      setIsLoggedIn(true)
      setLoginPassword('')
      setError('')
    } else {
      setError(data.message || 'Invalid email or password')
    }
  } catch (error) {
    setError('Backend server connection failed')
  }
}}>
  <input
    type="text"
    placeholder="Enter your username"
    value={loginEmail}
    onChange={(e) => setLoginEmail(e.target.value)}
    required
  />

  <input
    type="password"
    placeholder="Enter your password"
    value={loginPassword}
    onChange={(e) => setLoginPassword(e.target.value)}
    required
  />

  <button type="submit">Login</button>
</form>

            <div className="login-footer">
        <span>Secure Institute Management</span>
        <span>© 2026 EduSphere</span>
      </div>
    </div>
  </div>
) : (
  <div className="app">
      <aside className="sidebar">
        <h2 className="logo">EduSphere<span>.</span></h2>
        <p className="menu-title">MAIN MENU</p>
        <nav>
          {menu.map(item => (
            <a
              key={item}
              className={page === item ? 'active' : ''}
              onClick={() => {
                setPage(item)
                setSearch('')
                setError('')
                setSuccess('')
              }}
            >
              {item === 'Dashboard' ? '▦' :
                item === 'Students' ? '♙' :
                  item === 'Teachers' ? '♧' :
                    item === 'Attendance' ? '▣' :
                      item === 'Examinations' ? '▤' :
                        item === 'Fees & Payments' ? '₹' : '▧'}
              {' '}{item}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
  className="logout-btn"
  onClick={() => {
    localStorage.removeItem('authToken')
    setIsLoggedIn(false)
    setLoginPassword('')
  }}
>
  ↪ Logout
</button>
          <a onClick={() => setPage('Settings')}>⚙ Settings</a>
          <div className="profile">
            <div className="avatar">SA</div>
            <div>
              <strong>Sumit Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h3>{page}</h3>
            <p>Welcome back! Here's what's happening today.</p>
          </div>
          <div className="top-actions">
            <button className="notification">♧</button>
            <div className="avatar">SA</div>
          </div>
        </header>

        {error && (
          <div style={{ background: '#fee2e2', color: '#991b1b', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px' }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{ background: '#dcfce7', color: '#166534', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px' }}>
            {success}
          </div>
        )}

        {page === 'Dashboard' && (
          <>
            <section className="welcome">
              <div>
                <span>INSTITUTE DASHBOARD</span>
                <h1>Good afternoon, Sumit 👋</h1>
                <p>Here's an overview of your institute's performance.</p>
              </div>
              <button className="primary-btn" onClick={() => { setPage('Students'); setShowForm(true) }}>
                ＋ Add Student
              </button>
            </section>

            <section className="stats">
              <StatCard title="Total Students" value={loading ? '...' : students.length} icon="♙" />
              <StatCard title="Total Teachers" value={teacherLoading ? '...' : teachers.length} icon="♧" />
              <StatCard title="Active Students" value={loading ? '...' : activeStudents} icon="✓" />
              <StatCard title="Attendance Records" value={attendanceLoading ? '...' : attendance.length} icon="▣" />
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Attendance Overview</h3>
                    <p>Saved attendance records</p>
                  </div>
                </div>
                <div className="overview-number">
                  <h2>{attendance.length}</h2>
                  <span>Total Attendance Records</span>
                </div>
                <div className="progress-item">
                  <div><span>Present</span><b>{presentCount}</b></div>
                  <div className="progress"><span style={{ width: `${attendance.length ? presentCount / attendance.length * 100 : 0}%` }} /></div>
                </div>
                <div className="progress-item">
                  <div><span>Absent</span><b>{absentCount}</b></div>
                  <div className="progress"><span style={{ width: `${attendance.length ? absentCount / attendance.length * 100 : 0}%` }} /></div>
                </div>
                <div className="progress-item">
                  <div><span>Late</span><b>{lateCount}</b></div>
                  <div className="progress"><span style={{ width: `${attendance.length ? lateCount / attendance.length * 100 : 0}%` }} /></div>
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Quick Overview</h3>
                    <p>Student distribution</p>
                  </div>
                </div>
                <div className="overview-number">
                  <h2>{students.length}</h2>
                  <span>Total Enrolled</span>
                </div>
                {['Science', 'Commerce', 'Computer Science'].map(course => {
                  const count = students.filter(student => student.course === course).length
                  return (
                    <div className="progress-item" key={course}>
                      <div><span>{course}</span><b>{count}</b></div>
                      <div className="progress">
                        <span style={{ width: `${students.length ? count / students.length * 100 : 0}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>


            {/* DASHBOARD ANALYTICS */}
            <section className="dashboard-bottom-grid">

              <div className="panel chart-card">
                <div className="panel-heading">
                  <div>
                    <h3>Attendance Analytics</h3>
                    <p>Attendance record distribution</p>
                  </div>
                  <span className="chart-badge">Live Data</span>
                </div>

                <div className="bar-chart">
                  {[
                    { name: 'Present', count: presentCount, color: '#625ce8' },
                    { name: 'Absent', count: absentCount, color: '#ef7777' },
                    { name: 'Late', count: lateCount, color: '#e9ad4c' }
                  ].map(item => (
                    <div className="bar-column" key={item.name}>
                      <strong>{item.count}</strong>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{
                            height: `${attendance.length ? Math.max(item.count / attendance.length * 100, item.count ? 8 : 0) : 0}%`,
                            background: item.color
                          }}
                        />
                      </div>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel chart-card">
                <div className="panel-heading">
                  <div>
                    <h3>Fee Analytics</h3>
                    <p>Institute fee collection overview</p>
                  </div>
                  <span className="chart-badge">Live Data</span>
                </div>

                <div className="fee-summary">
                  <span>Total Collection Target</span>
                  <h2>
                    ₹{fees.reduce((sum, fee) => sum + Number(fee.total_amount || 0), 0).toLocaleString('en-IN')}
                  </h2>
                </div>

                <div className="fee-progress-item">
                  <div>
                    <span>Collected Amount</span>
                    <strong>
                      ₹{fees.reduce((sum, fee) => sum + Number(fee.paid_amount || 0), 0).toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <div className="progress">
                    <span style={{
                      width: `${fees.reduce((sum, fee) => sum + Number(fee.total_amount || 0), 0) ? fees.reduce((sum, fee) => sum + Number(fee.paid_amount || 0), 0) / fees.reduce((sum, fee) => sum + Number(fee.total_amount || 0), 0) * 100 : 0}%`
                    }} />
                  </div>
                </div>

                <div className="fee-progress-item">
                  <div>
                    <span>Pending Amount</span>
                    <strong>
                      ₹{fees.reduce((sum, fee) => sum + Number(fee.pending_amount || 0), 0).toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <div className="progress pending-progress">
                    <span style={{
                      width: `${fees.reduce((sum, fee) => sum + Number(fee.total_amount || 0), 0) ? fees.reduce((sum, fee) => sum + Number(fee.pending_amount || 0), 0) / fees.reduce((sum, fee) => sum + Number(fee.total_amount || 0), 0) * 100 : 0}%`
                    }} />
                  </div>
                </div>
              </div>

            </section>

            <section className="panel students-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Students</h3>
                  <p>Latest student records</p>
                </div>
                <button className="text-btn" onClick={() => setPage('Students')}>View all →</button>
              </div>
              {loading ? <p>Loading students...</p> : <StudentTable students={students.slice(-3).reverse()} onDelete={deleteStudent} />}
            </section>
          </>
        )}

        {page === 'Students' && (
          <section className="students-page">
            <div className="welcome">
              <div>
                <span>STUDENT DIRECTORY</span>
                <h1>Students Management</h1>
                <p>Manage and organize all your student records.</p>
              </div>
              <button className="primary-btn" onClick={() => setShowForm(true)}>＋ Add Student</button>
            </div>
            <section className="stats">
              <StatCard title="Total Students" value={students.length} />
              <StatCard title="Active Students" value={activeStudents} />
              <StatCard title="Inactive Students" value={inactiveStudents} />
              <StatCard title="Courses" value={new Set(students.map(s => s.course)).size} />
            </section>
            <div className="panel students-panel">
              <div className="panel-heading">
                <div>
                  <h3>All Students</h3>
                  <p>{filteredStudents.length} student records found</p>
                </div>
                <input className="search-input" placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              {loading ? <p>Loading students...</p> : <StudentTable students={filteredStudents} onDelete={deleteStudent} />}
            </div>
          </section>
        )}

        {page === 'Teachers' && (
          <section className="students-page">
            <div className="welcome">
              <div>
                <span>TEACHER DIRECTORY</span>
                <h1>Teachers Management</h1>
                <p>Manage and organize all your teacher records.</p>
              </div>
              <button className="primary-btn" onClick={() => setShowTeacherForm(true)}>＋ Add Teacher</button>
            </div>
            <section className="stats">
              <StatCard title="Total Teachers" value={teachers.length} />
              <StatCard title="Subjects" value={new Set(teachers.map(t => t.subject)).size} />
            </section>
            <div className="panel students-panel">
              <div className="panel-heading">
                <div>
                  <h3>All Teachers</h3>
                  <p>{filteredTeachers.length} teacher records found</p>
                </div>
                <input className="search-input" placeholder="Search teachers..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              {teacherLoading ? <p>Loading teachers...</p> : <TeacherTable teachers={filteredTeachers} onDelete={deleteTeacher} />}
            </div>
          </section>
        )}

        {page === 'Attendance' && (
          <section className="students-page">
            <div className="welcome">
              <div>
                <span>ATTENDANCE MANAGEMENT</span>
                <h1>Student Attendance</h1>
                <p>Mark and manage daily student attendance.</p>
              </div>
            </div>
            <section className="stats">
              <StatCard title="Present" value={presentCount} />
              <StatCard title="Absent" value={absentCount} />
              <StatCard title="Late" value={lateCount} />
              <StatCard title="Total Records" value={attendance.length} />
            </section>
            <div className="panel" style={{ marginBottom: '24px' }}>
              <div className="panel-heading">
                <div>
                  <h3>Mark Attendance</h3>
                  <p>Select student, date and attendance status.</p>
                </div>
              </div>
              <form onSubmit={markAttendance} style={{ display: 'grid', gap: '14px', maxWidth: '600px' }}>
                <label>Student</label>
                <select required value={attendanceForm.student} onChange={e => setAttendanceForm({ ...attendanceForm, student: e.target.value })}>
                  <option value="">Select student</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name} - EDU-{String(student.id).padStart(4, '0')}
                    </option>
                  ))}
                </select>
                <label>Date</label>
                <input type="date" required value={attendanceForm.date} onChange={e => setAttendanceForm({ ...attendanceForm, date: e.target.value })} />
                <label>Status</label>
                <select value={attendanceForm.status} onChange={e => setAttendanceForm({ ...attendanceForm, status: e.target.value })}>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>
                <button className="primary-btn" type="submit" disabled={attendanceSaving || students.length === 0}>
                  {attendanceSaving ? 'Saving...' : 'Save Attendance'}
                </button>
                {students.length === 0 && <p>Add a student first to mark attendance.</p>}
              </form>
            </div>
            <div className="panel students-panel">
              <div className="panel-heading">
                <div>
                  <h3>Attendance History</h3>
                  <p>{attendance.length} saved records</p>
                </div>
                <button className="text-btn" onClick={loadAttendance}>↻ Refresh</button>
              </div>
              {attendanceLoading ? <p>Loading attendance...</p> : <AttendanceTable attendance={attendance} onDelete={deleteAttendance} />}
            </div>
          </section>
        )}

        {page === 'Examinations' && (
          <section className="students-page">
            <div className="welcome">
              <div>
                <span>EXAM & RESULT MANAGEMENT</span>
                <h1>Examinations</h1>
                <p>Create exams, enter student marks and manage results.</p>
              </div>
            </div>

            <section className="stats">
              <StatCard title="Total Exams" value={examLoading ? '...' : exams.length} icon="▤" />
              <StatCard title="Total Results" value={resultLoading ? '...' : results.length} icon="▧" />
              <StatCard title="Students" value={students.length} icon="♙" />
              <StatCard title="Subjects" value={new Set(exams.map(exam => exam.subject)).size} icon="▣" />
            </section>

            <div className="panel" style={{ marginBottom: '24px' }}>
              <div className="panel-heading">
                <div>
                  <h3>Create New Exam</h3>
                  <p>Add exam details to the institute database.</p>
                </div>
              </div>
              <form onSubmit={addExam} style={{ display: 'grid', gap: '14px', maxWidth: '650px' }}>
                <label>Exam Name</label>
                <input required maxLength="100" placeholder="e.g. Mid Term Examination" value={examForm.name} onChange={e => setExamForm({ ...examForm, name: e.target.value })} />
                <label>Subject</label>
                <input required maxLength="100" placeholder="e.g. Mathematics" value={examForm.subject} onChange={e => setExamForm({ ...examForm, subject: e.target.value })} />
                <label>Total Marks</label>
                <input required type="number" min="1" step="1" placeholder="e.g. 100" value={examForm.total_marks} onChange={e => setExamForm({ ...examForm, total_marks: e.target.value })} />
                <label>Exam Date</label>
                <input required type="date" value={examForm.exam_date} onChange={e => setExamForm({ ...examForm, exam_date: e.target.value })} />
                <button className="primary-btn" type="submit" disabled={examSaving}>
                  {examSaving ? 'Creating...' : '＋ Create Exam'}
                </button>
              </form>
            </div>

            <div className="panel students-panel" style={{ marginBottom: '24px' }}>
              <div className="panel-heading">
                <div>
                  <h3>All Examinations</h3>
                  <p>{exams.length} exams created</p>
                </div>
                <button className="text-btn" onClick={() => { loadExams(); loadResults() }}>↻ Refresh</button>
              </div>
              {examLoading ? <p>Loading exams...</p> : <ExamTable exams={exams} onDelete={deleteExam} />}
            </div>

            <div className="panel" style={{ marginBottom: '24px' }}>
              <div className="panel-heading">
                <div>
                  <h3>Enter Student Result</h3>
                  <p>Select a student and exam, then enter marks obtained.</p>
                </div>
              </div>
              <form onSubmit={addResult} style={{ display: 'grid', gap: '14px', maxWidth: '650px' }}>
                <label>Student</label>
                <select required value={resultForm.student} onChange={e => setResultForm({ ...resultForm, student: e.target.value })}>
                  <option value="">Select student</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>{student.name} - EDU-{String(student.id).padStart(4, '0')}</option>
                  ))}
                </select>
                <label>Exam</label>
                <select required value={resultForm.exam} onChange={e => setResultForm({ ...resultForm, exam: e.target.value })}>
                  <option value="">Select exam</option>
                  {exams.map(exam => (
                    <option key={exam.id} value={exam.id}>{exam.name} - {exam.subject} (Max: {exam.total_marks})</option>
                  ))}
                </select>
                <label>Marks Obtained</label>
                <input
                  required
                  type="number"
                  min="0"
                  step="1"
                  max={exams.find(exam => exam.id === Number(resultForm.exam))?.total_marks || undefined}
                  placeholder="Enter marks"
                  value={resultForm.marks_obtained}
                  onChange={e => setResultForm({ ...resultForm, marks_obtained: e.target.value })}
                />
                <button className="primary-btn" type="submit" disabled={resultSaving || students.length === 0 || exams.length === 0}>
                  {resultSaving ? 'Saving...' : 'Save Student Result'}
                </button>
                {students.length === 0 && <p>Add a student first to enter results.</p>}
                {exams.length === 0 && <p>Create an exam first to enter results.</p>}
              </form>
            </div>

            <div className="panel students-panel">
              <div className="panel-heading">
                <div>
                  <h3>Results History</h3>
                  <p>{results.length} saved student results</p>
                </div>
                <button className="text-btn" onClick={loadResults}>↻ Refresh</button>
              </div>
              {resultLoading ? <p>Loading results...</p> : <ResultTable results={results} onDelete={deleteResult} />}
            </div>
          </section>
        )}
                {page === 'Fees & Payments' && (
          <section className="students-page">
            <div className="panel">
              <div className="panel-heading">
                <h2>Fees & Payments</h2>
                <div className="grid grid-3">
              <div className="panel">
             <h3>Total Fees</h3>
            <h2>
            ₹{fees.reduce((sum, fee) => sum + Number(fee.total_amount), 0).toLocaleString('en-IN')}
          </h2>
       </div>

    <div className="panel">
    <h3>Collected Fees</h3>
    <h2>
      ₹{fees.reduce((sum, fee) => sum + Number(fee.paid_amount), 0).toLocaleString('en-IN')}
    </h2>
  </div>

  <div className="panel">
    <h3>Pending Fees</h3>
    <h2>
      ₹{fees.reduce((sum, fee) => sum + Number(fee.pending_amount), 0).toLocaleString('en-IN')}
    </h2>
            </div>
              </div>
                <p>Manage student fee records and payments.</p>
              </div>

              <div className="form-grid">
                <select
                  value={feeForm.student}
                  onChange={e => setFeeForm({ ...feeForm, student: e.target.value })}
                >
                  <option value="">Select Student</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Total Fee"
                  value={feeForm.total_amount}
                  onChange={e => setFeeForm({ ...feeForm, total_amount: e.target.value })}
                />

                <input
                  type="number"
                  placeholder="Paid Amount"
                  value={feeForm.paid_amount}
                  onChange={e => setFeeForm({ ...feeForm, paid_amount: e.target.value })}
                />

                <input
                  type="date"
                  value={feeForm.due_date}
                  onChange={e => setFeeForm({ ...feeForm, due_date: e.target.value })}
                />

                <button
                  className="primary-btn"
                  onClick={addFee}
                  disabled={feeSaving}
                >
                  {feeSaving ? 'Saving...' : 'Add Fee'}
                </button>
              </div>
            </div>

            <div className="panel">
              <div className="panel-heading">
                <h2>Fee Records</h2>
              </div>

              {feeLoading ? (
                <p>Loading fees...</p>
              ) : (
                <FeeTable fees={fees} onDelete={deleteFee} onEdit={editFee} />
              )}
            </div>
          </section>
        )}

        {page !== 'Dashboard' &&
          page !== 'Students' &&
          page !== 'Teachers' &&
          page !== 'Attendance' &&
          page !== 'Examinations' &&
          page !== 'Fees & Payments' && (
            <section className="panel placeholder-page">
              <h2>{page}</h2>
              <p>This module is coming soon. We will build it step by step.</p>
            </section>
          )}
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="panel-heading">
              <div><h3>Add New Student</h3><p>Enter the student's details below.</p></div>
              <button className="close-btn" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={addStudent}>
              <label>Student Name</label>
              <input required placeholder="Enter full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <label>Email Address</label>
              <input required type="text" placeholder="Enter your username" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <label>Course</label>
              <select required value={form.course} onChange={e => setForm({ ...form, course: e.target.value })}>
                <option value="">Select course</option>
                <option>Science</option>
                <option>Commerce</option>
                <option>Computer Science</option>
              </select>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="primary-btn" disabled={saving}>{saving ? 'Saving...' : 'Save Student'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showTeacherForm && (
        <div className="modal-backdrop" onClick={() => setShowTeacherForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="panel-heading">
              <div><h3>Add New Teacher</h3><p>Enter the teacher's details below.</p></div>
              <button className="close-btn" onClick={() => setShowTeacherForm(false)}>✕</button>
            </div>
            <form onSubmit={addTeacher}>
              <label>Teacher Name</label>
              <input required placeholder="Enter teacher name" value={teacherForm.name} onChange={e => setTeacherForm({ ...teacherForm, name: e.target.value })} />
              <label>Email Address</label>
              <input required type="email" placeholder="Enter email address" value={teacherForm.email} onChange={e => setTeacherForm({ ...teacherForm, email: e.target.value })} />
              <label>Subject</label>
              <input required placeholder="Enter subject" value={teacherForm.subject} onChange={e => setTeacherForm({ ...teacherForm, subject: e.target.value })} />
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowTeacherForm(false)}>Cancel</button>
                <button type="submit" className="primary-btn" disabled={teacherSaving}>{teacherSaving ? 'Saving...' : 'Save Teacher'}</button>
              </div>
            </form>
          </div>
        </div>
           )}
    </div>
  )}
  </div>
  )
}

function StatCard({ title, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon blue">{icon || '•'}</div>
      <p>{title}</p>
      <h2>{value}</h2>
      <small>Live database records</small>
    </div>
  )
}

function StudentTable({ students, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>STUDENT</th><th>STUDENT ID</th><th>COURSE</th><th>STATUS</th><th>ACTION</th></tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td><strong>{student.name}</strong><small>{student.email}</small></td>
              <td>EDU-{String(student.id).padStart(4, '0')}</td>
              <td>{student.course}</td>
              <td><span className={`status ${student.status === 'Inactive' ? 'pending' : ''}`}>{student.status}</span></td>
              <td><button className="delete-btn" onClick={() => onDelete(student.id)}>Delete</button></td>
            </tr>
          ))}
          {students.length === 0 && <tr><td colSpan="5">No students found.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

function TeacherTable({ teachers, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>TEACHER</th><th>TEACHER ID</th><th>SUBJECT</th><th>ACTION</th></tr>
        </thead>
        <tbody>
          {teachers.map(teacher => (
            <tr key={teacher.id}>
              <td><strong>{teacher.name}</strong><small>{teacher.email}</small></td>
              <td>TEA-{String(teacher.id).padStart(4, '0')}</td>
              <td>{teacher.subject}</td>
              <td><button className="delete-btn" onClick={() => onDelete(teacher.id)}>Delete</button></td>
            </tr>
          ))}
          {teachers.length === 0 && <tr><td colSpan="4">No teachers found.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

function AttendanceTable({ attendance, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>STUDENT</th><th>DATE</th><th>STATUS</th><th>ACTION</th></tr>
        </thead>
        <tbody>
          {attendance.map(item => (
            <tr key={item.id}>
              <td><strong>{item.student_name || `Student #${item.student}`}</strong></td>
              <td>{item.date}</td>
              <td><span className={`status ${item.status === 'Absent' ? 'pending' : ''}`}>{item.status}</span></td>
              <td><button className="delete-btn" onClick={() => onDelete(item.id)}>Delete</button></td>
            </tr>
          ))}
          {attendance.length === 0 && <tr><td colSpan="4">No attendance records found.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

function ExamTable({ exams, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>EXAM</th><th>SUBJECT</th><th>TOTAL MARKS</th><th>EXAM DATE</th><th>ACTION</th></tr>
        </thead>
        <tbody>
          {exams.map(exam => (
            <tr key={exam.id}>
              <td><strong>{exam.name}</strong><small>EXAM-{String(exam.id).padStart(4, '0')}</small></td>
              <td>{exam.subject}</td>
              <td>{exam.total_marks}</td>
              <td>{exam.exam_date}</td>
              <td><button className="delete-btn" onClick={() => onDelete(exam.id)}>Delete</button></td>
            </tr>
          ))}
          {exams.length === 0 && <tr><td colSpan="5">No exams created yet.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

function ResultTable({ results, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>STUDENT</th><th>EXAM</th><th>MARKS</th><th>PERCENTAGE</th><th>GRADE</th><th>ACTION</th></tr>
        </thead>
        <tbody>
          {results.map(result => (
            <tr key={result.id}>
              <td><strong>{result.student_name || `Student #${result.student}`}</strong></td>
              <td>{result.exam_name || `Exam #${result.exam}`}</td>
              <td>{result.marks_obtained}</td>
              <td>{result.percentage}%</td>
              <td><span className={`status ${result.grade === 'F' ? 'pending' : ''}`}>{result.grade}</span></td>
              <td><button className="delete-btn" onClick={() => onDelete(result.id)}>Delete</button></td>
            </tr>
          ))}
          {results.length === 0 && <tr><td colSpan="6">No results saved yet.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
function FeeTable({ fees, onDelete, onEdit }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredFees = fees.filter(fee => {
    const matchesName = (fee.student_name || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || fee.status === statusFilter

    return matchesName && matchesStatus
  })

  return (
    <div>
      <div className="fee-toolbar">
        <input
          type="text"
          placeholder="Search student..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Partial">Partial</option>
        </select>
      </div>

      {filteredFees.length === 0 ? (
        <p>No fee records found.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Total Fee</th>
                <th>Paid</th>
                <th>Pending</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredFees.map(fee => (
                <tr key={fee.id}>
                  <td>{fee.student_name}</td>
                  <td>₹{Number(fee.total_amount).toLocaleString('en-IN')}</td>
                  <td>₹{Number(fee.paid_amount).toLocaleString('en-IN')}</td>
                  <td>₹{Number(fee.pending_amount).toLocaleString('en-IN')}</td>
                  <td>{fee.due_date}</td>
                  <td>
                    <span className={`status ${fee.status === 'Paid' ? 'active' : 'pending'}`}>
                      {fee.status}
                    </span>
                  </td>
                  <td>
                   <button
                     className="primary-btn"
                      onClick={() => onEdit(fee)}
                      >
                      Edit
                    </button>

                   <button
                     className="delete-btn"
                     onClick={() => onDelete(fee.id)}
                    >
                     Delete
                  </button>
                </td>
                </tr>
              ))}
                       </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
export default App