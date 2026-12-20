// 仅当配置提供演示 Token 时请求受保护的影像、地形和模型。
async function createScene(options, stage) {
  const key = options.templateValues.server_token
  if (!key) options.basemaps = []
  if (key && stage >= 2) {
    options.terrain = {
      url: "{server_origin}/mars3d-server/terrain/dem12/?key={server_token}",
      show: true
    }
  }
  if (key && stage >= 3) {
    options.layers.push({
      name: "石化工厂",
      type: "tileset",
      url: "{server_origin}/mars3d-server/tileset/max-shihua/tileset.json?key={server_token}",
      position: { lng: 117.077158, lat: 31.659116, alt: 0 },
      maximumScreenSpaceError: 1,
      skipLevelOfDetail: true,
      loadSiblings: true,
      preferLeaves: true,
      dynamicScreenSpaceError: true,
      flyTo: false,
      show: true
    })
  }
  const map = new mars3d.Map("map", options)
  await map.readyPromise
  return map
}

// 第四步。保留原始要素供后面的坐标、编辑和导出练习使用。
async function addPark(map, options) {
  async function readPark(name) {
    const root = options.templateValues.server_origin + "/mars3d-server/file/vector/geojson/gcyq/"
    const response = await fetch(root + "gcyq-" + name + ".json")
    if (!response.ok) throw new Error(name + " 请求失败 " + response.status)
    const data = await response.json()
    if (data.type !== "FeatureCollection") throw new Error(name + " 需要 GeoJSON 要素集合")
    return data.features
  }
  const [areas, gates] = await Promise.all([readPark("boundary"), readPark("gates")])
  const boundary = areas[0].geometry.coordinates[0].slice(0, -1)
  const wallLayer = new mars3d.layer.GraphicLayer({ id: "WallLayer" })
  map.addLayer(wallLayer)
  wallLayer.addGraphic(
    new mars3d.graphic.WallPrimitive({
      positions: boundary,
      // 厂界只有五个角，直接在主线程创建，页面打开时就能看到围墙。
      asynchronous: false,
      style: { closure: true, diffHeight: 20, color: "#46aaff", opacity: 0.85 }
    })
  )

  const gateLayer = new mars3d.layer.GraphicLayer({ name: "门岗" })
  map.addLayer(gateLayer)
  for (const gate of gates) {
    const { door } = gate.properties
    // 仅接受本课五个门名，避免把外部传入的 HTML 写入页面。
    if (!/^[一二三四五]号门$/.test(door)) continue
    gateLayer.addGraphic(
      new mars3d.graphic.DivGraphic({
        position: gate.geometry.coordinates,
        attr: gate.properties,
        pointerEvents: true,
        style: {
          html:
            '<div style="background:#10364a;color:white;border:2px solid #46e3d3;border-radius:5px;padding:4px 10px;font: bold 15px system-ui;white-space:nowrap">' +
            door +
            "</div>",
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM
        }
      })
    )
  }
  return { readPark, boundary, areas, gates, wallLayer, gateLayer }
}

// 影像最多到第 12 级。前两步拉远看地貌，后两步压暗背景，让厂房和门岗更清楚。
async function showLessonView(map, center, stage) {
  if (stage < 3) {
    const view = stage === 1 ? { alt: 26500, pitch: -90 } : { alt: 12500, pitch: -55 }
    map.setCameraView({ ...center, ...view }, { duration: 0 })
    return
  }

  map.setCameraView({ lng: 117.076209, lat: 31.652432, alt: 569.3, heading: 22, pitch: -41 }, { duration: 0 })
  const factory = map.getLayerByAttr("石化工厂", "name")
  if (!factory) throw new Error("请检查模型图层名称")
  await factory.readyPromise
  const imagery = map.scene.globe.imageryLayers.get(0)
  if (imagery) imagery.brightness = 0.64
  map.scene.light = new Cesium.DirectionalLight({
    direction: new Cesium.Cartesian3(0.3, -0.68, -0.82),
    intensity: 3.3
  })
  factory.tileset.lightColor = new Cesium.Cartesian3(4.2, 4.1, 4)
  map.scene.requestRender()
}
