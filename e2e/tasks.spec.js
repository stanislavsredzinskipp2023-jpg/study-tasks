import { test, expect } from '@playwright/test'

// E2E: критичний шлях користувача — додати, виконати, видалити завдання
test.describe('Study Tasks — критичний шлях', () => {
  test('користувач керує списком завдань, і він зберігається після перезавантаження', async ({
    page,
  }) => {
    await page.goto('/')

    // 1. Початковий стан
    await expect(page.locator('h1.title')).toBeVisible()
    await expect(page.getByText('Завдань поки немає')).toBeVisible()

    // 2. Додаємо два завдання
    const input = page.getByLabel('Нове завдання')
    await input.fill('Здати ЛР2')
    await page.getByRole('button', { name: 'Додати' }).click()
    await input.fill('Підготувати звіт')
    await input.press('Enter')

    await expect(page.locator('.task')).toHaveCount(2)
    await expect(page.locator('.counter')).toHaveText('Залишилось: 2')

    // 3. Позначаємо перше виконаним
    await page.locator('.task').first().getByRole('checkbox').check()
    await expect(page.locator('.task').first()).toHaveClass(/done/)
    await expect(page.locator('.counter')).toHaveText('Залишилось: 1')

    // 4. Перезавантаження — дані з localStorage
    await page.reload()
    await expect(page.locator('.task')).toHaveCount(2)

    // 5. Видаляємо друге завдання
    await page.getByRole('button', { name: 'Видалити Підготувати звіт' }).click()
    await expect(page.locator('.task')).toHaveCount(1)
    await expect(page.getByText('Здати ЛР2')).toBeVisible()
  })
})
