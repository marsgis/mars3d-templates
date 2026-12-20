import test from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { createContext, runInContext } from "node:vm"

const read = (name) => readFile(new URL("../" + name, import.meta.url), "utf8")
const html = await read("index.html")
const config = JSON.parse(await read("config/config.json"))
const scripts = [...html.matchAll(/<script src="\.\/(.+?)"><\/script>/g)].map((match) => match[1])
const context = createContext({
  location: { protocol: "http:" },
  mars3d: {
    Map: class {
      constructor(id, options) {
        this.options = options
      }
    }
  }
})
for (const script of scripts) {
  if (script !== "js/main.js") runInContext(await read(script), context, { filename: script })
}

test("CDN 资源齐全，本地入口使用普通脚本", async () => {
  for (const file of ["Cesium.js", "Widgets/widgets.css", "mars3d.js", "mars3d.css"]) {
    assert.ok(html.includes("/" + file + '"'))
  }
  assert.equal(html.match(/https:\/\/registry\.npmmirror\.com\/mars3d(?:-cesium)?\/latest\/files\//g)?.length, 5)
  assert.doesNotMatch(html, /type="module"|\.\/lib\/|type="password"/)
  assert.doesNotMatch(await read("js/main.js"), /sessionStorage|localStorage|import\(/)
  assert.equal(config.templateValues.server_origin, "https://server.mars3d.cn")
  assert.ok(config.templateValues.server_token, "示例配置应带演示 Token")
  for (const script of scripts) assert.match(script, /^js\/(?:main|lessons\/[a-z]+)\.js$/)
})

test("12 课的入口与文件一一对应", () => {
  const lessons = runInContext("lessons", context)
  assert.equal(lessons.length, 12)
  assert.equal(new Set(lessons.map((item) => item.id)).size, lessons.length)
  for (const { id } of lessons) {
    assert.ok(scripts.includes("js/lessons/" + id + ".js"))
    if (id !== "scene") assert.equal(typeof runInContext("parkLessons", context)[id], "function")
  }
})

test("分步加载时只启用已选服务，公开练习不请求受限资源", async () => {
  for (const key of ["", "test"]) {
    for (let stage = 1; stage <= 4; stage++) {
      const settings = structuredClone(config)
      settings.templateValues.server_token = key
      const { options } = await context.createScene(settings, stage)
      assert.equal(options.basemaps.length, key ? 1 : 0)
      assert.equal(options.terrain.show, Boolean(key) && stage >= 2)
      assert.equal(options.layers.length, key && stage >= 3 ? 1 : 0)
    }
  }
})
test("npm run dev 用 http-server 提供本地 HTTP 访问", async () => {
  const pkg = JSON.parse(await read("package.json"))
  assert.equal(pkg.scripts.dev, "http-server -a 127.0.0.1 -p 8082 -c-1")
  assert.ok(pkg.devDependencies["http-server"])
})
