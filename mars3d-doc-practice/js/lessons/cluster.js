parkLessons.cluster = async function ({ map, gateLayer, readPark, info, addButton }) {
  gateLayer.show = false
  const buildings = await readPark("buildings")
  // 聚合只影响显示，原始点位数仍是 14。
  const devices = new mars3d.layer.GraphicLayer({
    name: "园区漫游点",
    cluster: { enabled: true, pixelRange: 20 }
  })
  map.addLayer(devices)
  for (const item of buildings) {
    devices.addGraphic(
      new mars3d.graphic.PointEntity({
        position: item.geometry.coordinates,
        style: { pixelSize: 12, color: "#ffc247", visibleDepth: false },
        attr: item.properties
      })
    )
  }
  console.log("原始点位数", buildings.length)
  info.textContent = "当前有 " + buildings.length + " 个漫游点。滚轮拉远后查看聚合数量。"
  addButton("显示或隐藏门岗", () => {
    gateLayer.show = !gateLayer.show
  })
  addButton("拉远查看聚合", () => {
    map.setCameraView({ lng: 117.0788, lat: 31.658, alt: 5500, heading: 0, pitch: -90 }, { duration: 1 })
  })
  addButton("回到园区", () => map.flyHome())
}
