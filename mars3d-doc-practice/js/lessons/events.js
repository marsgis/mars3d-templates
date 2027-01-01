parkLessons.events = async function ({ map, gateLayer, gates, info }) {
  info.textContent = "请选择门岗。点击地图空白处取消选择。"
  function bindDetails(map, layer, output, lookup) {
    // 每次选择都让旧版本失效，迟到的异步结果不会覆盖新选择。
    let revision = 0
    function reset() {
      revision++
      output.textContent = "请选择门岗"
    }
    async function select({ graphic }) {
      const code = graphic?.attr?.code
      if (!code) return reset()
      const current = ++revision
      output.textContent = "查询中…"
      try {
        const record = await lookup(code)
        if (current === revision) output.textContent = record?.name ?? "没有匹配的台账"
      } catch (error) {
        if (current === revision) output.textContent = "查询失败，请重新选择"
        console.error(error)
      }
    }
    layer.on(mars3d.EventType.click, select)
    // 点击地图空白处取消选择。
    map.on(mars3d.EventType.clickMap, reset)
    return () => {
      revision++
      layer.off(mars3d.EventType.click, select)
      map.off(mars3d.EventType.clickMap, reset)
    }
  }
  const records = Object.fromEntries(gates.map((f) => [f.properties.code, f.properties]))
  const unbind = bindDetails(map, gateLayer, info, async (code) => records[code])
  window.addEventListener(
    "pagehide",
    (event) => {
      if (!event.persisted) unbind()
    },
    { once: true }
  )
}
