parkLessons.camera = async function ({ map, wallLayer, info, addButton }) {
  // 进入本课时记下视角，供「回到全园」恢复。
  const overview = map.getCameraView()
  function showHomeView() {
    map.setCameraView(
      {
        lng: 117.085214,
        lat: 31.652328,
        alt: 714.3,
        heading: 317.1,
        pitch: -37.6
      },
      { duration: 1.5 }
    )
  }
  function restoreView() {
    map.setCameraView(overview, { duration: 1 })
  }

  info.textContent = "试着切换方向、回到全园，或让镜头对准围墙。"
  addButton("切换到首页视角", showHomeView)
  addButton("回到全园", restoreView)
  addButton("定位到围墙", () => wallLayer.flyTo())
}
