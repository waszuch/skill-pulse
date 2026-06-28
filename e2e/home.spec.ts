import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test('should load home page successfully', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('Zarządzaj umiejętnościami i projektami')
  })

  test('should display all features', async ({ page }) => {
    await page.goto('/')
    
    await expect(page.locator('text=Zarządzanie umiejętnościami')).toBeVisible()
    await expect(page.locator('text=Portfolio projektów')).toBeVisible()
    await expect(page.locator('text=Wizualny dashboard')).toBeVisible()
    await expect(page.locator('text=Bezpieczne logowanie')).toBeVisible()
    await expect(page.locator('text=Synchronizacja na żywo')).toBeVisible()
    await expect(page.locator('text=Nowoczesny interfejs')).toBeVisible()
  })

  test('should navigate to sign-up page', async ({ page }) => {
    await page.goto('/')
    
    const getStartedButton = page.locator('a:has-text("Zacznij za darmo")').first()
    await getStartedButton.click()
    
    await expect(page).toHaveURL(/.*sign-up/)
  })

  test('should navigate to features section on learn more click', async ({ page }) => {
    await page.goto('/')
    
    const learnMoreButton = page.locator('a:has-text("Zobacz funkcje")').first()
    await learnMoreButton.click()
    
    await expect(page).toHaveURL('/#features')
  })

  test('should display technology stack badges', async ({ page }) => {
    await page.goto('/')
    
    await expect(page.locator('[data-slot="badge"]:has-text("Next.js 15")')).toBeVisible()
    await expect(page.locator('[data-slot="badge"]:has-text("React 19")')).toBeVisible()
    await expect(page.locator('[data-slot="badge"]:has-text("TypeScript")')).toBeVisible()
    await expect(page.locator('[data-slot="badge"]:has-text("Convex")')).toBeVisible()
    await expect(page.locator('[data-slot="badge"]:has-text("Clerk")')).toBeVisible()
  })

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('text=Zacznij za darmo')).toBeVisible()
  })
})

