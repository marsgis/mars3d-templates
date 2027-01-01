parkLessons.history = async function (context) {
  const { addButton, info, map } = context
  const { draft, parcel } = createDraft(context)
  info.textContent = "先拖动一个顶点，再点「完成修改」。可撤销、重做或下载修改后的厂界。"
  let review

  // 导出前先确认每条厂界都有唯一的业务编号。
  function exportBoundary() {
    const result = draft.toGeoJSON({ standard: true, closure: true, stopEdit: true })
    const codes = result.features.map((f) => f.properties?.code)
    if (!codes.length || codes.some((code) => !code) || new Set(codes).size !== codes.length) {
      throw new Error("请补齐并核对唯一厂界编号")
    }
    return result
  }

  addButton("继续编辑", () => {
    if (review) map.removeLayer(review, true)
    review = undefined
    draft.show = true
    parcel.startEditing()
  })
  addButton("完成修改", () => draft.stopEditing())
  if (typeof draft.undo === "function" && typeof draft.redo === "function") {
    addButton("撤销", () => {
      if (draft.hasUndo) draft.undo()
      else info.textContent = "还没有可撤销的修改"
    })
    addButton("重做", () => {
      if (draft.hasRedo) draft.redo()
      else info.textContent = "还没有可重做的修改"
    })
  } else {
    info.textContent = "当前 SDK 可编辑、保存和回读厂界，未提供图层撤销和重做。"
  }
  addButton("保存副本", () => {
    const result = exportBoundary()
    mars3d.Util.downloadFile("boundary-review.geojson", JSON.stringify(result))
  })
  addButton("回读检查", () => {
    const result = exportBoundary()
    if (review) map.removeLayer(review, true)
    // 把导出的数据放入一个空图层，模拟在其他页面重新加载。
    review = new mars3d.layer.GraphicLayer({ name: "回读检查" })
    map.addLayer(review)
    review.loadGeoJSON(structuredClone(result))
    draft.show = false
    info.textContent = "已回读 " + review.length + " 个面。点「继续编辑」回到原图层。"
  })
}
