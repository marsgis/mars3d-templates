const info = document.querySelector("#info")
const selector = document.querySelector("#lesson")
const params = new URLSearchParams(location.search)
const current = lessons.find((item) => item.id === params.get("lesson")) ?? lessons[0]

for (const { id, name } of lessons) selector.add(new Option(name, id))
selector.value = current.id
selector.onchange = () => {
  // 每课都重新加载页面，回到原始数据和初始视角。
  location.search = new URLSearchParams({ lesson: selector.value }).toString()
}
document.title = current.name + " | Mars3D 文档实战 · 工厂园区"
document.querySelector("#guide").href = "http://mars3d.cn/docs/practice/" + (current.id === "scene" ? "" : current.id + "/")

function addButton(label, action) {
  const button = document.createElement("button")
  button.type = "button"
  button.textContent = label
  button.onclick = async () => {
    button.disabled = true
    try {
      await action()
    } catch (error) {
      info.textContent = "操作未完成，请检查输入和服务连接。"
      console.error(error)
    } finally {
      button.disabled = false
    }
  }
  document.querySelector("#tools").append(button)
}

async function readConfig() {
  const response = await fetch("./config/config.json", { cache: "no-store" })
  if (!response.ok) throw new Error("配置读取失败 " + response.status)
  return response.json()
}

async function start() {
  if (!window.Cesium || !window.mars3d) {
    info.textContent = "未能加载地图 SDK。请检查网络和 CDN 地址，恢复连接后刷新。"
    return
  }
  const options = await readConfig()
  if (current.id === "studio") {
    await parkLessons.studio({ addButton, info, options })
    return
  }

  const step = current.id === "scene" ? Number(params.get("step")) : 4
  const stage = [1, 2, 3, 4].includes(step) ? step : 4
  if (current.id === "edit") {
    options.snap = { enabled: true, types: ["vertex", "edge", "midpoint"], pixelTolerance: 12 }
  }
  const map = await createScene(options, stage)

  if (current.id === "scene") {
    const labels = ["影像", "地形", "模型", "厂界与门岗"]
    labels.forEach((text, index) => {
      addButton(index + 1 + " · " + text, () => {
        location.search = "?step=" + (index + 1)
      })
    })
    info.textContent = "第 " + stage + " 步 · " + labels[stage - 1]
    if (!options.templateValues.server_token) {
      info.textContent +=
        stage === 4
          ? "。点击门岗查看名称。影像、地形和厂房需要 config/config.json 中的 server_token。"
          : "。本步需要 config/config.json 中的 server_token，可先看第 4 步。"
    } else {
      const compare = () => showLessonView(map, options.scene.center, stage)
      addButton("对照截图", compare)
      compare().catch(() => {
        info.textContent = "对照视角加载不完整，请检查服务权限。仍可使用公开的门岗和厂界。"
      })
    }
    if (stage < 4) return
  }

  const park = await addPark(map, options)
  if (current.id !== "events") {
    park.gateLayer.on(mars3d.EventType.click, (event) => {
      info.textContent = "当前门岗 · " + event.graphic.attr.door
    })
  }
  if (current.id !== "scene") await parkLessons[current.id]({ ...park, map, info, addButton })
}

start().catch((error) => {
  info.textContent = "启动失败。按 F12 检查配置文件、服务地址和网络请求，确认资源可访问后刷新。"
  console.error(error)
})
