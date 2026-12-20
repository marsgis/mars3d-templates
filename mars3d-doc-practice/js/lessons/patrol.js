parkLessons.patrol = async function ({ map, readPark, info, addButton }) {
  info.textContent = "量面积时逐个点选拐角，双击结束。播放路线时，黄点沿园区巡检线路移动。"
  const measure = new mars3d.thing.Measure()
  map.addThing(measure)
  addButton("量面积", async () => {
    await measure.area()
  })
  addButton("清除结果", () => measure.clear())

  const routes = await readPark("routes")
  const routeLayer = new mars3d.layer.GraphicLayer({ name: "巡检" })
  map.addLayer(routeLayer)
  let currentRoute

  // FixedRoute 按 list 顺序移动当前位置，autoStop 到达终点后停止。
  function playRoute(feature) {
    currentRoute?.stop()
    routeLayer.clear()
    currentRoute = new mars3d.graphic.FixedRoute({
      name: feature.properties.name,
      position: {
        type: "time",
        list: feature.geometry.coordinates,
        speed: 20,
        offsetHeight: 4
      },
      point: { color: "#ffce47", pixelSize: 15 },
      path: { color: "#ffce47", width: 3, leadTime: 0 },
      autoStop: true
    })
    routeLayer.addGraphic(currentRoute)
    currentRoute.start()
    info.textContent = "巡检 · " + feature.properties.name
  }
  for (const feature of routes) {
    addButton("播放" + feature.properties.name, () => playRoute(feature))
  }
  addButton("停止巡检", () => {
    currentRoute?.stop()
    routeLayer.clear()
    currentRoute = undefined
    info.textContent = "巡检已停止"
  })
}
