import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest'
import App from './App'

// Інтеграційні тести: компонент App + логіка tasks.js + localStorage
describe('App — інтеграційні тести', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  const addViaForm = (text) => {
    fireEvent.change(screen.getByLabelText('Нове завдання'), {
      target: { value: text },
    })
    fireEvent.click(screen.getByText('Додати'))
  }

  it('показує заголовок і порожній стан', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeDefined()
    expect(screen.getByText('Завдань поки немає')).toBeDefined()
    expect(screen.getByText('Залишилось: 0')).toBeDefined()
  })

  it('додає завдання через форму і очищає поле', () => {
    render(<App />)
    addViaForm('Написати звіт')
    expect(screen.getByText('Написати звіт')).toBeDefined()
    expect(screen.getByLabelText('Нове завдання').value).toBe('')
    expect(screen.getByText('Залишилось: 1')).toBeDefined()
  })

  it('позначає завдання виконаним і оновлює лічильник', () => {
    render(<App />)
    addViaForm('Повторити Git')
    fireEvent.click(screen.getByRole('checkbox'))
    expect(screen.getByRole('checkbox').checked).toBe(true)
    expect(screen.getByText('Залишилось: 0')).toBeDefined()
  })

  it('видаляє завдання', () => {
    render(<App />)
    addViaForm('Тимчасове')
    fireEvent.click(screen.getByLabelText('Видалити Тимчасове'))
    expect(screen.queryByText('Тимчасове')).toBeNull()
    expect(screen.getByText('Завдань поки немає')).toBeDefined()
  })

  it('зберігає завдання в localStorage (Mock setItem)', () => {
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')
    render(<App />)
    addViaForm('Зберегти мене')
    expect(setItemSpy).toHaveBeenCalledWith(
      'study-tasks',
      expect.stringContaining('Зберегти мене'),
    )
  })

  it('завантажує збережені завдання з localStorage при старті', () => {
    localStorage.setItem(
      'study-tasks',
      JSON.stringify([{ id: 'x1', title: 'Зі сховища', done: false }]),
    )
    render(<App />)
    expect(screen.getByText('Зі сховища')).toBeDefined()
  })

  it('не падає, якщо в localStorage пошкоджені дані', () => {
    localStorage.setItem('study-tasks', '{not valid json')
    render(<App />)
    expect(screen.getByText('Завдань поки немає')).toBeDefined()
  })

  /* "Зламаний" тест для звіту — розкоментуйте, щоб побачити падіння
  it('навмисно зламаний тест', () => {
    render(<App />)
    addViaForm('Завдання')
    expect(screen.getByText('Цей текст ніколи не з’явиться')).toBeDefined()
  })
  */
})
