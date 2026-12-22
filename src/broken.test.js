import { it, expect } from 'vitest'
import { countActive } from './tasks'

// Навмисно зламаний тест для перевірки Quality Gate у CI
it('навмисно зламаний тест для CI', () => {
  expect(countActive([{ id: '1', title: 'A', done: false }])).toBe(5)
})
