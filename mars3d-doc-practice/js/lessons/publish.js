parkLessons.publish = async function ({ map, areas, info, addButton }) {
  info.textContent = "先保存原厂界，按教程在自己的 Server 发布服务，再复制 MVT 样式地址。"
  addButton("保存原厂界", () => {
    const data = { type: "FeatureCollection", features: areas }
    mars3d.Util.downloadFile("boundary-review.geojson", JSON.stringify(data))
  })

  if (!mars3d.layer.MvtLayer) {
    info.textContent = "请先保存厂界，按教程在 Server 发布，并在服务详情中预览。当前加载的 SDK 未提供 MvtLayer。"
    return
  }
  let previous
  addButton("加载已发布的 MVT", async () => {
    const input = window.prompt("粘贴服务详情中的 MVT 样式地址")
    if (!input) return
    // 只接受 http(s) 地址，避免加载其他协议的链接。
    const url = new URL(input)
    if (!["http:", "https:"].includes(url.protocol)) throw new Error("地址应以 http 或 https 开头")
    const serviceLayer = new mars3d.layer.MvtLayer({ name: "厂区边界", url: url.href })
    serviceLayer.on(mars3d.EventType.click, (event) => {
      const codes = (event.features ?? []).map((item) => item.properties?.code).filter(Boolean)
      info.textContent = [...new Set(codes)].join("、") || "未找到编号"
    })
    map.addLayer(serviceLayer)
    try {
      await serviceLayer.readyPromise
      if (previous) map.removeLayer(previous, true)
      previous = serviceLayer
      info.textContent = "点击刚发布的要素核对编号。"
    } catch (error) {
      map.removeLayer(serviceLayer, true)
      throw error
    }
  })
}
