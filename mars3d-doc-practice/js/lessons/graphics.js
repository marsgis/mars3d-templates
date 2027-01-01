parkLessons.graphics = async function ({ map, gateLayer, wallLayer, gates, areas, boundary, readPark, info, addButton }) {
  // 隐藏原门岗和围墙，在单独的图层上核对点、线、面的画法。
  gateLayer.show = false
  wallLayer.show = false
  const work = new mars3d.layer.GraphicLayer({ name: "园区巡检" })
  map.addLayer(work)
  const third = gates.find((f) => f.properties.door === "三号门")
  if (!third) throw new Error("没有查到三号门")
  const gate = new mars3d.graphic.PointEntity({
    position: third.geometry.coordinates,
    style: { color: "#ffcd44", pixelSize: 16, visibleDepth: false },
    attr: third.properties
  })
  work.addGraphic(gate)

  const lines = await readPark("routes")
  const lineA = lines.find((f) => f.properties.code === "A")
  if (!lineA) throw new Error("请检查路线 A 是否已发布")
  work.addGraphic(
    new mars3d.graphic.PolylineEntity({
      positions: lineA.geometry.coordinates,
      style: { color: "#ffee88", width: 4 },
      attr: lineA.properties
    })
  )
  work.addGraphic(
    new mars3d.graphic.PolygonEntity({
      positions: boundary,
      style: { color: "#21d0b2", opacity: 0.35, outline: true },
      attr: areas[0].properties
    })
  )
  addButton("显示或隐藏巡检", () => {
    work.show = !work.show
  })
  info.textContent = "黄点是三号门，黄线是巡检路线 A，青色面是厂区。点击下方按钮对比显示效果。"
}
