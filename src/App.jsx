import { useEffect, useState } from 'react'
import { addTask, toggleTask, removeTask, countActive } from './tasks'
import './App.css'

const STORAGE_KEY = 'study-tasks'
const APP_STATUS = import.meta.env.VITE_APP_STATUS

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const handleSubmit = (event) => {
    event.preventDefault()
    setTasks(addTask(tasks, title))
    setTitle('')
  }

  return (
    <main className="app">
      <div className="app-badge">Mode: {APP_STATUS}</div>
      <h1 className="title">Мій план навчання</h1>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          className="task-input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Нове завдання..."
          aria-label="Нове завдання"
        />
        <button type="submit" className="btn">
          Додати
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">Завдань поки немає</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'task done' : 'task'}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => setTasks(toggleTask(tasks, task.id))}
                />
                <span>{task.title}</span>
              </label>
              <button
                className="btn-delete"
                onClick={() => setTasks(removeTask(tasks, task.id))}
                aria-label={`Видалити ${task.title}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="counter">Залишилось: {countActive(tasks)}</p>
    </main>
  )
}

export default App
