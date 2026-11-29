import { test, expect } from "playwright/test"
import { trackPageErrors } from "./helpers"

// 本模板只保留首页（三维场景 + 图层快捷面板），e2e 也只覆盖这条实际链路
test.describe("首页 · 三维场景与图层面板", () => {
  test("打开首页渲染三维场景", async ({ page }) => {
    const pageErrors = trackPageErrors(page)
    await page.goto("/#/")
    await expect(page).toHaveTitle("Mars3D三维地球APP")
    await expect(page.locator("canvas").first()).toBeVisible()
    await expect(page.locator(".layer-shortcut .home-handle-item")).toBeVisible()
    expect(pageErrors).toEqual([])
  })

  test("图层面板可打开并渲染底图切换", async ({ page }) => {
    const pageErrors = trackPageErrors(page)
    await page.goto("/#/")
    await expect(page.locator("canvas").first()).toBeVisible()
    await page.locator(".layer-shortcut .home-handle-item").click()
    await expect(page.locator(".layers-title").first()).toHaveText("底图切换")
    await expect(page.locator(".basemap-card").first()).toBeVisible()
    expect(pageErrors).toEqual([])
  })
})
