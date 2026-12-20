// 使用普通脚本，无需构建，由 index.html 直接加载。
const parkLessons = Object.create(null)
const lessons = [
  { id: "scene", name: "01  搭建工厂园区场景" },
  { id: "data", name: "02  认识四份园区矢量数据" },
  { id: "coordinates", name: "03  核对厂界坐标与高程" },
  { id: "camera", name: "04  切换园区视角" },
  { id: "events", name: "05  点击门岗查看详情" },
  { id: "graphics", name: "06  添加门岗、路线和厂界" },
  { id: "edit", name: "07  绘制和修改厂区边界" },
  { id: "history", name: "08  撤销、导出和保存成果" },
  { id: "cluster", name: "09  聚合园区漫游点" },
  { id: "patrol", name: "10  量算厂区与回放巡检路线" },
  { id: "publish", name: "11  用 Server 发布厂界" },
  { id: "studio", name: "12  用 Studio 配置并导出场景" }
]
