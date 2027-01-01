import path from "path"
import { defineConfig } from "playwright/test"

// 真实浏览器端到端测试配置：只覆盖本模板实际保留的首页链路。
// 三维地图页面 WebGL 上下文重，workers 固定 1 串行执行，避免多实例争抢 GPU。
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  // trace/失败截图产物落在项目内 test-results（根 .gitignore 已忽略）
  outputDir: path.join(import.meta.dirname, "test-results"),
  use: {
    baseURL: "http://localhost:3003",
    viewport: { width: 414, height: 896 }, // 移动端 App 布局
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3003",
    reuseExistingServer: true,
    timeout: 180_000
  }
})
