import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  createTask,
  addTask,
  toggleTask,
  removeTask,
  countActive,
} from './tasks'

// Unit-тести бізнес-логіки (чисті функції з tasks.js)
describe('tasks.js — бізнес-логіка', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('createTask створює невиконане завдання з обрізаними пробілами', () => {
    const task = createTask('  Прочитати лекцію  ')
    expect(task.title).toBe('Прочитати лекцію')
    expect(task.done).toBe(false)
    expect(task.id).toBeTruthy()
  })

  it('createTask використовує crypto.randomUUID для id (Mock)', () => {
    const spy = vi.spyOn(crypto, 'randomUUID').mockReturnValue('test-id-1')
    const task = createTask('Здати лабу')
    expect(spy).toHaveBeenCalledTimes(1)
    expect(task.id).toBe('test-id-1')
  })

  it('addTask додає нове завдання в кінець списку', () => {
    const result = addTask([], 'Підготуватися до заліку')
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Підготуватися до заліку')
  })

  it('addTask ігнорує порожній рядок або пробіли', () => {
    const tasks = [createTask('Існуюче')]
    expect(addTask(tasks, '')).toBe(tasks)
    expect(addTask(tasks, '   ')).toBe(tasks)
  })

  it('addTask не змінює початковий масив (immutability)', () => {
    const tasks = []
    addTask(tasks, 'Нове')
    expect(tasks).toHaveLength(0)
  })

  it('toggleTask перемикає статус лише потрібного завдання', () => {
    const tasks = [
      { id: '1', title: 'A', done: false },
      { id: '2', title: 'B', done: false },
    ]
    const result = toggleTask(tasks, '1')
    expect(result[0].done).toBe(true)
    expect(result[1].done).toBe(false)
    expect(toggleTask(result, '1')[0].done).toBe(false)
  })

  it('removeTask видаляє завдання за id', () => {
    const tasks = [
      { id: '1', title: 'A', done: false },
      { id: '2', title: 'B', done: true },
    ]
    const result = removeTask(tasks, '1')
    expect(result).toEqual([{ id: '2', title: 'B', done: true }])
  })

  it('countActive рахує лише невиконані завдання', () => {
    const tasks = [
      { id: '1', title: 'A', done: false },
      { id: '2', title: 'B', done: true },
      { id: '3', title: 'C', done: false },
    ]
    expect(countActive(tasks)).toBe(2)
    expect(countActive([])).toBe(0)
  })
})
