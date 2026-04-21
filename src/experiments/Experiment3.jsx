import { useState } from 'react'
import './Experiment3.css'

function InfoSection() {
  return (
    <div className="info-grid">
      <div className="info-card">
        <h3>🎯 Aim</h3>
        <p>To implement a class hierarchy with inheritance for <strong>Person</strong>, <strong>Student</strong>, and <strong>Teacher</strong> entities.</p>
      </div>
      <div className="info-card">
        <h3>📋 Objectives</h3>
        <ul>
          <li>Create base Person class</li>
          <li>Extend with Student/Teacher subclasses</li>
          <li>Implement method overriding</li>
          <li>Demonstrate polymorphism</li>
          <li>Render class instances in UI</li>
        </ul>
      </div>
      <div className="info-card">
        <h3>💻 Requirements</h3>
        <p><strong>Software:</strong> React 18+, Modern Browser, VS Code</p>
        <p><strong>Hardware:</strong> i3+ CPU, 4GB RAM</p>
      </div>
      <div className="info-card">
        <h3>📖 About</h3>
        <p>Demonstrates OOP in JavaScript with ES6 classes, inheritance, and polymorphism.</p>
      </div>
    </div>
  )
}

// ── OOP Class Definitions ─────────────────────────────────────
class Person {
  constructor(name, age, email) {
    this.name = name
    this.age = age
    this.email = email
    this.type = 'Person'
  }
  getRole() { return 'Person' }
  getInfo() { return `Name: ${this.name} | Age: ${this.age} | Email: ${this.email}` }
  introduce() { return `Hi, I'm ${this.name}, ${this.age} years old.` }
  toJSON() {
    return { name: this.name, age: this.age, email: this.email, role: this.getRole(), type: this.type, intro: this.introduce(), info: this.getInfo() }
  }
}

class Student extends Person {
  constructor(name, age, email, rollNo, course, cgpa) {
    super(name, age, email)
    this.rollNo = rollNo
    this.course = course
    this.cgpa = cgpa
    this.type = 'Student'
  }
  getRole() { return 'Student' }
  introduce() { return `Hi, I'm ${this.name}, a ${this.course} student with CGPA ${this.cgpa}.` }
  study() { return `${this.name} is studying ${this.course}.` }
  toJSON() {
    return { ...super.toJSON(), rollNo: this.rollNo, course: this.course, cgpa: this.cgpa, extra: this.study() }
  }
}

class Teacher extends Person {
  constructor(name, age, email, employeeId, department, experience) {
    super(name, age, email)
    this.employeeId = employeeId
    this.department = department
    this.experience = experience
    this.type = 'Teacher'
  }
  getRole() { return 'Teacher' }
  introduce() { return `Hi, I'm ${this.name}, a ${this.department} teacher with ${this.experience} years of experience.` }
  teach() { return `${this.name} is teaching in ${this.department} department.` }
  toJSON() {
    return { ...super.toJSON(), employeeId: this.employeeId, department: this.department, experience: this.experience, extra: this.teach() }
  }
}

// ── Instances ─────────────────────────────────────────────────
const instances = [
  new Person('Alice Johnson', 30, 'alice@example.com'),
  new Student('Bob Kumar', 20, 'bob@college.edu', 'CS2021001', 'B.Tech CSE', 8.7),
  new Student('Priya Sharma', 21, 'priya@college.edu', 'CS2021042', 'B.Tech IT', 9.1),
  new Teacher('Dr. Ramesh Gupta', 45, 'ramesh@university.edu', 'EMP1001', 'Computer Science', 18),
  new Teacher('Prof. Anita Singh', 38, 'anita@university.edu', 'EMP1042', 'Mathematics', 12),
]

const TYPE_COLORS = { Person: '#7c6af7', Student: '#22d3ee', Teacher: '#f97316' }
const TYPE_ICONS = { Person: '👤', Student: '🎓', Teacher: '👨‍🏫' }

function PersonCard({ data }) {
  const [expanded, setExpanded] = useState(false)
  const color = TYPE_COLORS[data.type]

  return (
    <div className="person-card" style={{ '--card-accent': color }}>
      <div className="pc-header" onClick={() => setExpanded(!expanded)}>
        <div className="pc-icon">{TYPE_ICONS[data.type]}</div>
        <div className="pc-meta">
          <h3 className="pc-name">{data.name}</h3>
          <p className="pc-intro">{data.intro}</p>
        </div>
        <div className="pc-right">
          <span className="pc-role-badge">{data.role}</span>
          <button className="pc-toggle">{expanded ? '▲' : '▼'}</button>
        </div>
      </div>
      {expanded && (
        <div className="pc-details">
          <div className="detail-row"><span>📧 Email</span><strong>{data.email}</strong></div>
          <div className="detail-row"><span>🎂 Age</span><strong>{data.age}</strong></div>
          {data.rollNo && <div className="detail-row"><span>🪪 Roll No</span><strong>{data.rollNo}</strong></div>}
          {data.course && <div className="detail-row"><span>📚 Course</span><strong>{data.course}</strong></div>}
          {data.cgpa && <div className="detail-row"><span>⭐ CGPA</span><strong>{data.cgpa}</strong></div>}
          {data.employeeId && <div className="detail-row"><span>🪪 Emp ID</span><strong>{data.employeeId}</strong></div>}
          {data.department && <div className="detail-row"><span>🏛️ Dept</span><strong>{data.department}</strong></div>}
          {data.experience && <div className="detail-row"><span>⏳ Exp</span><strong>{data.experience} years</strong></div>}
          {data.extra && (
            <div className="detail-extra">💬 {data.extra}</div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Code Snippet Section ──────────────────────────────────────
const codeSnippet = `class Person {
  constructor(name, age, email) {
    this.name = name; this.age = age;
  }
  getRole() { return 'Person' }
  introduce() { return \`Hi, I'm \${this.name}\` }
}

class Student extends Person {
  constructor(name, age, email, rollNo, course) {
    super(name, age, email) // ← calls Person()
    this.rollNo = rollNo
    this.course = course
  }
  getRole() { return 'Student' }  // override
  study() { return \`\${this.name} is studying\` }
}

class Teacher extends Person {
  constructor(name, age, email, dept, exp) {
    super(name, age, email)
    this.department = dept
    this.experience = exp
  }
  getRole() { return 'Teacher' }  // override
  teach() { return \`Teaching \${this.department}\` }
}`

export default function Experiment3() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filtered = activeFilter === 'All' ? instances : instances.filter(i => i.type === activeFilter)

  return (
    <div className="exp3">
      <InfoSection />

      {/* Code Diagram */}
      <div className="code-section">
        <h3 className="code-heading">📐 Class Hierarchy</h3>
        <div className="hierarchy-diagram">
          <div className="hier-node person-node">Person<br /><small>base class</small></div>
          <div className="hier-arrows">
            <div className="arrow-line" />
            <div className="arrow-fork">
              <div className="fork-arrow left" />
              <div className="fork-arrow right" />
            </div>
          </div>
          <div className="hier-children">
            <div className="hier-node student-node">Student<br /><small>extends Person</small></div>
            <div className="hier-node teacher-node">Teacher<br /><small>extends Person</small></div>
          </div>
        </div>
        <pre className="code-block"><code>{codeSnippet}</code></pre>
      </div>

      {/* Output */}
      <div className="output-section">
        <div className="out-header">
          <h2 className="output-heading"><span className="tag">&lt;OOP Demo /&gt;</span> Output</h2>
          <div className="type-filters">
            {['All', 'Person', 'Student', 'Teacher'].map(t => (
              <button
                key={t}
                className={`type-btn ${activeFilter === t ? 'active' : ''}`}
                style={activeFilter === t && t !== 'All' ? { '--btn-color': TYPE_COLORS[t] } : {}}
                onClick={() => setActiveFilter(t)}
              >{t === 'All' ? t : `${TYPE_ICONS[t]} ${t}`}</button>
            ))}
          </div>
        </div>
        <div className="persons-list">
          {filtered.map((inst, i) => <PersonCard key={i} data={inst.toJSON()} />)}
        </div>
      </div>
    </div>
  )
}
