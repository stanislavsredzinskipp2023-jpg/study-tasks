import { useEffect, useState } from 'react'
import { addTask, toggleTask, removeTask, countActive } from './tasks'
import { track, onFlag } from './analytics'
import { setMonitoringUser } from './monitoring'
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
  const [showProgress, setShowProgress] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  // Feature Flag: показ прогресу виконання без зміни коду
  useEffect(() => {
    onFlag('show-progress', setShowProgress)
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = addTask(tasks, title)
    if (next !== tasks) {
      track('task_added', { title_length: title.trim().length, total: next.length })
    }
    setTasks(next)
    setTitle('')
  }

  const handleToggle = (task) => {
    track('task_toggled', { done: !task.done })
    setTasks(toggleTask(tasks, task.id))
  }

  const handleDelete = (task) => {
    track('task_deleted', { was_done: task.done })
    setTasks(removeTask(tasks, task.id))
  }

  // Імітація входу: передаємо контекст користувача в Sentry
  const handleLogin = () => {
    const userData = { id: '46001', email: 'student@lpnu.ua', segment: 'student' }
    setUser(userData)
    setMonitoringUser(userData)
  }

  // Вихід: очищаємо контекст, щоб не змішувати сесії
  const handleLogout = () => {
    setUser(null)
    setMonitoringUser(null)
  }

  // Навмисна критична помилка для перевірки Sentry
  const throwTestError = () => {
    throw new Error('Sentry Test Error: критичний збій у компоненті App')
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
                  onChange={() => handleToggle(task)}
                />
                <span>{task.title}</span>
              </label>
              <button
                className="btn-delete"
                onClick={() => handleDelete(task)}
                aria-label={`Видалити ${task.title}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="counter">Залишилось: {countActive(tasks)}</p>

      {showProgress && tasks.length > 0 && (
        <div className="progress" aria-label="Прогрес">
          <div
            className="progress-bar"
            style={{
              width: `${Math.round(((tasks.length - countActive(tasks)) / tasks.length) * 100)}%`,
            }}
          />
          <span className="progress-text">
            Виконано {tasks.length - countActive(tasks)} з {tasks.length}
          </span>
        </div>
      )}
      <div className="dev-panel">
        <span className="dev-user">{user ? `Користувач: ${user.email}` : 'Гість'}</span>
        {user ? (
          <button className="btn btn-small" onClick={handleLogout}>
            Вийти
          </button>
        ) : (
          <button className="btn btn-small" onClick={handleLogin}>
            Увійти
          </button>
        )}
        <button className="btn btn-small btn-danger" onClick={throwTestError}>
          Break the World
        </button>
      </div>
    </main>
  )
}

export default App
