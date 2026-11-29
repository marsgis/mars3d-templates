import { test, expect } from "playwright/test"
import { trackPageErrors } from "./helpers"

// 未知 hash 路由由 catch-all 重定向回首页，避免白屏
test.describe("路由兜底", () => {
  test("未知路由重定向首页", async ({ page }) => {
    const pageErrors = trackPageErrors(page)
    await page.goto("/#/this-route-not-exist")
    await expect(page).toHaveURL(/#\/$/)
    await expect(page.locator(".layer-shortcut .home-handle-item")).toBeVisible()
    expect(pageErrors).toEqual([])
  })
})
