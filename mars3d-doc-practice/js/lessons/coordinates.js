parkLessons.coordinates = async function ({ boundary, info, addButton }) {
  const [lng, lat, alt] = boundary[0]
  info.textContent = "厂界第一个点 · 经度 " + lng + "°，纬度 " + lat + "°，高程 " + alt + " 米"
  // 经纬度、空间直角坐标和屏幕坐标的用途不同。
  addButton("转为空间直角坐标", () => {
    const point = new mars3d.LngLatPoint(lng, lat, alt)
    const world = point.toCartesian()
    const check = mars3d.LngLatPoint.fromCartesian(world)
    console.log(check.lng, check.lat, check.alt)
    info.textContent =
      "空间坐标 " + [world.x, world.y, world.z].map((v) => v.toFixed(2)).join("，") + " 米。转回经纬度 " + check.lng + "°，" + check.lat + "°"
  })
  // 平面坐标使用 EPSG:3857，换其他投影时先核对 EPSG 编号和带号。
  addButton("转为平面坐标", () => {
    const { CRS, PointTrans } = mars3d
    const xy = PointTrans.crsTrans([lng, lat], CRS.EPSG4326, CRS.EPSG3857)
    console.log(PointTrans.crsTrans(xy, CRS.EPSG3857, CRS.EPSG4326))
    info.textContent = "EPSG:3857 平面坐标 " + xy.map((v) => v.toFixed(2)).join("，") + " 米"
  })
}
