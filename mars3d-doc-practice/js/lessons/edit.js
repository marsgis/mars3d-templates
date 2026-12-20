// 编辑和撤销练习共用同一份原始面。开始编辑前清空创建图形的操作记录。
function createDraft({ map, wallLayer, areas }) {
  wallLayer.show = false
  const source = areas[0]
  if (source.geometry.type !== "Polygon" || source.geometry.coordinates.length !== 1) {
    throw new Error("本练习仅处理单外环厂界")
  }
  const draft = new mars3d.layer.GraphicLayer({ name: "待提交厂界", history: true })
  map.addLayer(draft)
  // 外环的最后一个点与起点相同，传给编辑器时去掉，导出时再闭合。
  const parcel = new mars3d.graphic.PolygonEntity({
    positions: source.geometry.coordinates[0].slice(0, -1),
    attr: { ...source.properties },
    style: { color: "#ffb545", opacity: 0.6, outline: true, outlineColor: "#ffffff" }
  })
  draft.addGraphic(parcel)
  // 只记录接下来对厂界的修改。
  draft.clearHistory?.()
  parcel.startEditing()
  return { draft, parcel }
}

parkLessons.edit = async function (context) {
  const { addButton, info, map } = context
  const { draft, parcel } = createDraft(context)
  info.textContent = "拖动顶点修改厂界，点击完成修改。手绘范围时单击添加顶点，双击结束。"

  async function drawParcel() {
    draft.stopEditing()
    return await draft.startDraw({
      type: "polygon",
      style: { color: "#39cc96", opacity: 0.5 },
      attr: { name: "手绘范围" }
    })
  }
  addButton("完成修改", () => draft.stopEditing())
  addButton("编辑原厂界", () => parcel.startEditing())
  addButton("手绘范围", drawParcel)
  if (!map.snapManager) return
  addButton("切换捕捉", () => {
    const snap = map.snapManager
    snap.enabled = !snap.enabled
    info.textContent = snap.enabled ? "已开启捕捉" : "已关闭捕捉"
  })
}
