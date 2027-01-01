// Studio 文件只在当前浏览器解析。请使用自己导出、信任的配置和数据地址。
parkLessons.studio = async function ({ info, addButton, options }) {
  let map

  async function openScene(options) {
    if (!options?.scene) throw new Error("请导出完整场景配置")
    map?.destroy()
    map = new mars3d.Map("map", options)
    await map.readyPromise
    const center = map.getCameraView()
    info.textContent = "开场位置 " + center.lng + "°，" + center.lat + "°。可打开自己的 Studio 场景或追加单个图层。"
  }

  function addFile(label, action) {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json,application/json"
    input.onchange = async () => {
      const [file] = input.files
      if (!file) return
      try {
        await action(JSON.parse(await file.text()))
      } catch (error) {
        info.textContent = "请核对导出类型、JSON 格式和服务地址，检查后重新打开。"
        console.error(error)
      } finally {
        input.value = ""
      }
    }
    addButton(label, () => input.click())
  }

  addFile("打开完整 config.json", openScene)
  addFile("追加 layer.json", async (layerOptions) => {
    if (!layerOptions?.type) throw new Error("请选择单个图层的配置")
    const layer = mars3d.LayerUtil.create(layerOptions)
    map.addLayer(layer)
    await layer.readyPromise
    info.textContent = "已添加图层 " + (layer.name || layerOptions.type)
  })
  // 不向外部配置注入演示 Token。本课先保留初始相机，待用户导入自己的场景。
  await openScene({ scene: options.scene, basemaps: [], layers: [], terrain: { show: false } })
}
