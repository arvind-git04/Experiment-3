import './Header.css'

export default function Header({ experiments, active, setActive }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">ReactLab</span>
          <span className="logo-bracket">/&gt;</span>
        </div>
        <nav className="nav">
          {experiments.map(exp => (
            <button
              key={exp.id}
              className={`nav-btn ${active === exp.id ? 'active' : ''}`}
              onClick={() => setActive(exp.id)}
            >
              <span className="nav-label">{exp.label}</span>
              <span className="nav-desc">{exp.title}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
