import { describe, it, expect, vi } from "vitest"
import { router } from "@mars/routes"
import { globalStore } from "@mars/common/store/global"

// 页面组件链依赖公共 UI 与接口模块，这里只测路由表结构与守卫，不挂载组件
vi.mock("@mars/common/api", () => ({
  getUserInformation: vi.fn()
}))

describe("routes 路由表结构", () => {
  it("注册首页路由", () => {
    const home = router.getRoutes().find((r) => r.name === "home")
    expect(home?.path).toBe("/")
  })

  it("未匹配路径重定向到首页", async () => {
    await router.push("/this-route-does-not-exist")
    expect(router.currentRoute.value.path).toBe("/")
  })
})

describe("routes 全局守卫", () => {
  it("导航到非来源页时清除 loginRedirect", async () => {
    globalStore.commit("updateLoginRedirect", "/user/login")
    await router.push({ path: "/", query: { from: "guard-case-1" } })
    expect(globalStore.state.loginRedirect).toBeNull()
  })

  it("无 loginRedirect 时守卫直接放行", async () => {
    globalStore.commit("updateLoginRedirect", null)
    await expect(router.push({ path: "/", query: { from: "guard-case-2" } })).resolves.toBeUndefined()
    expect(globalStore.state.loginRedirect).toBeNull()
  })
})
