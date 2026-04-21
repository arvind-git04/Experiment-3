import { useState, useMemo } from 'react'
import './Experiment2.css'

function InfoSection() {
  return (
    <div className="info-grid">
      <div className="info-card">
        <h3>🎯 Aim</h3>
        <p>To build a library management system with book search, add, and remove functionality.</p>
      </div>
      <div className="info-card">
        <h3>📋 Objectives</h3>
        <ul>
          <li>Create responsive book listing</li>
          <li>Implement search functionality</li>
          <li>Add form for new book entries</li>
          <li>Enable book removal</li>
          <li>Manage state with React hooks</li>
        </ul>
      </div>
      <div className="info-card">
        <h3>💻 Requirements</h3>
        <p><strong>Software:</strong> Node.js 18+, React 18+, VS Code</p>
        <p><strong>Hardware:</strong> i5+ CPU, 8GB RAM</p>
      </div>
      <div className="info-card">
        <h3>📖 About</h3>
        <p>Demonstrates CRUD operations, state management with hooks, and form handling in React.</p>
      </div>
    </div>
  )
}

const initialBooks = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', genre: 'Programming', year: 2008, available: true },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', genre: 'Programming', year: 1999, available: true },
  { id: 3, title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', genre: 'JavaScript', year: 2008, available: false },
  { id: 4, title: 'You Don\'t Know JS', author: 'Kyle Simpson', genre: 'JavaScript', year: 2015, available: true },
  { id: 5, title: 'Design Patterns', author: 'Gang of Four', genre: 'Architecture', year: 1994, available: true },
  { id: 6, title: 'Structure & Interpretation', author: 'Abelson & Sussman', genre: 'CS Theory', year: 1996, available: false },
]

const GENRE_EMOJIS = {
  Programming: '⚙️', JavaScript: '🟨', Architecture: '🏗️', 'CS Theory': '🧮', Other: '📚'
}

export default function Experiment2() {
  const [books, setBooks] = useState(initialBooks)
  const [search, setSearch] = useState('')
  const [filterGenre, setFilterGenre] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', author: '', genre: '', year: '' })
  const [errors, setErrors] = useState({})

  const genres = ['All', ...new Set(books.map(b => b.genre))]

  const filtered = useMemo(() => {
    return books.filter(b => {
      const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
      const matchGenre = filterGenre === 'All' || b.genre === filterGenre
      return matchSearch && matchGenre
    })
  }, [books, search, filterGenre])

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title required'
    if (!form.author.trim()) e.author = 'Author required'
    if (!form.genre.trim()) e.genre = 'Genre required'
    if (!form.year || isNaN(form.year) || form.year < 1000 || form.year > 2099) e.year = 'Valid year required'
    return e
  }

  const handleAdd = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setBooks(prev => [...prev, {
      id: Date.now(),
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim(),
      year: parseInt(form.year),
      available: true
    }])
    setForm({ title: '', author: '', genre: '', year: '' })
    setErrors({})
    setShowForm(false)
  }

  const handleRemove = (id) => setBooks(prev => prev.filter(b => b.id !== id))

  const toggleAvailability = (id) =>
    setBooks(prev => prev.map(b => b.id === id ? { ...b, available: !b.available } : b))

  return (
    <div className="exp2">
      <InfoSection />

      <div className="output-section">
        <div className="lib-header">
          <h2 className="output-heading"><span className="tag">&lt;Library /&gt;</span> Output</h2>
          <div className="lib-stats">
            <span className="stat"><strong>{books.length}</strong> Total</span>
            <span className="stat avail"><strong>{books.filter(b => b.available).length}</strong> Available</span>
          </div>
        </div>

        {/* Controls */}
        <div className="controls">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by title or author..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && <button className="clear-btn" onClick={() => setSearch('')}>✕</button>}
          </div>
          <div className="genre-filters">
            {genres.map(g => (
              <button
                key={g}
                className={`genre-btn ${filterGenre === g ? 'active' : ''}`}
                onClick={() => setFilterGenre(g)}
              >{g}</button>
            ))}
          </div>
          <button className="add-book-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '+ Add Book'}
          </button>
        </div>

        {/* Add Form */}
        {showForm && (
          <div className="add-form">
            <h3 className="form-title">Add New Book</h3>
            <div className="form-grid">
              {['title', 'author', 'genre', 'year'].map(field => (
                <div key={field} className="form-field">
                  <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  <input
                    type={field === 'year' ? 'number' : 'text'}
                    placeholder={field === 'year' ? '2024' : `Enter ${field}`}
                    value={form[field]}
                    onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                    className={errors[field] ? 'error' : ''}
                  />
                  {errors[field] && <span className="err-msg">{errors[field]}</span>}
                </div>
              ))}
            </div>
            <button className="submit-btn" onClick={handleAdd}>Add to Library</button>
          </div>
        )}

        {/* Book List */}
        {filtered.length === 0 ? (
          <div className="empty-state">📭 No books found. Try a different search.</div>
        ) : (
          <div className="book-list">
            {filtered.map(book => (
              <div key={book.id} className={`book-row ${!book.available ? 'unavailable' : ''}`}>
                <div className="book-emoji">{GENRE_EMOJIS[book.genre] || '📚'}</div>
                <div className="book-info">
                  <h4 className="book-title">{book.title}</h4>
                  <span className="book-author">{book.author} · {book.year}</span>
                </div>
                <span className="book-genre">{book.genre}</span>
                <button
                  className={`avail-btn ${book.available ? 'yes' : 'no'}`}
                  onClick={() => toggleAvailability(book.id)}
                  title="Toggle availability"
                >
                  {book.available ? '✓ Available' : '✗ Issued'}
                </button>
                <button className="remove-btn" onClick={() => handleRemove(book.id)} title="Remove book">🗑</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
