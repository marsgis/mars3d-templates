parkLessons.data = async function ({ map, gates, areas, info }) {
  // 先核对门岗数量、编号和名称，再继续画图。
  console.table(gates.map((item) => item.properties))
  const feature = areas.find((item) => item.properties.code === "WallLayer")
  if (!feature) throw new Error("没有找到厂界，请核对文件和编号")
  console.log(feature.geometry.coordinates[0])

  // GeoJsonLayer 直接读取 URL，用 symbol 统一设置线样式。
  const routes = new mars3d.layer.GeoJsonLayer({
    name: "巡检路线",
    url: "https://server.mars3d.cn/mars3d-server/file/vector/geojson/gcyq/gcyq-routes.json",
    symbol: { type: "polyline", styleOptions: { color: "#ffcb48", width: 4 } }
  })
  // 点击路线时，graphic.attr 就是对应的 GeoJSON properties。
  routes.on(mars3d.EventType.click, ({ graphic }) => {
    info.textContent = graphic.attr.name
  })
  map.addLayer(routes)
  await routes.readyPromise
  info.textContent = "已读到 " + gates.length + " 处门岗和 " + routes.length + " 条巡检路线。点击黄线查看路线名。"
}
