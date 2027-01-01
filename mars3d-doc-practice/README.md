<p align="center">
<img src="./logo.png" width="100px" alt="Mars3D" />
</p>

# Mars3D 文档实战 · 工厂园区

本目录的源码与 [项目实战](http://mars3d.cn/docs/practice/) 的 12 课一一对应。网页通过 CDN 读取 Cesium、Mars3D 和配套样式，通过 Mars3D Server 读取园区数据。运行时保持联网，页面无需构建。

## 本地运行

浏览器会限制 `file://` 页面读取相邻的 JSON，请用本地 HTTP 服务打开本目录。用编辑器的本地预览服务也可以，或在安装了 Node.js 的目录中执行：

```sh
npm install
npm run dev
```

访问 http://127.0.0.1:8082/ 。页面显示第 4 步，能看到蓝色厂界和 5 处门岗。单击「三号门」，左下角应显示门名。用顶部下拉框切换练习，点「阅读教程」查看对应章节。每次切换都从原始数据开始，请先导出需要保留的修改。

`config/config.json` 已填好公开演示用的 `server_token` 和 `server_origin`，可直接使用。使用自己部署的 Server 时，替换这两个值；浏览器能看到配置，不要填写管理密码或私有 Key。

在第一课依次点「影像」「地形」「模型」「厂界与门岗」。前两步拉远看地貌，后两步回到厂区。移动地图后可点「对照截图」复位。修改配置后刷新页面。关闭本地服务可在终端按 Ctrl+C。

`server_token` 留空时只读公开数据。此时仍可练习门岗、厂界、漫游点和巡检路线。

## 按章节找代码

[网页入口](index.html) 中有 CDN 地址、地图容器和页面样式。[main.js](js/main.js) 负责读取配置、切换练习和创建按钮。教程在一个网页中逐段添加代码，模板将每课内容放入独立文件，修改后刷新即可对照结果。

| 教程 | 源码 |
| --- | --- |
| [01 搭建工厂园区场景](http://mars3d.cn/docs/practice/) | [scene.js](js/lessons/scene.js) |
| [02 认识四份园区矢量数据](http://mars3d.cn/docs/practice/data/) | [data.js](js/lessons/data.js) |
| [03 核对厂界坐标与高程](http://mars3d.cn/docs/practice/coordinates/) | [coordinates.js](js/lessons/coordinates.js) |
| [04 切换园区视角](http://mars3d.cn/docs/practice/camera/) | [camera.js](js/lessons/camera.js) |
| [05 点击门岗查看详情](http://mars3d.cn/docs/practice/events/) | [events.js](js/lessons/events.js) |
| [06 添加门岗、路线和厂界](http://mars3d.cn/docs/practice/graphics/) | [graphics.js](js/lessons/graphics.js) |
| [07 绘制和修改厂区边界](http://mars3d.cn/docs/practice/edit/) | [edit.js](js/lessons/edit.js) |
| [08 撤销、导出和保存成果](http://mars3d.cn/docs/practice/history/) | [history.js](js/lessons/history.js) |
| [09 聚合园区漫游点](http://mars3d.cn/docs/practice/cluster/) | [cluster.js](js/lessons/cluster.js) |
| [10 量算厂区与回放巡检路线](http://mars3d.cn/docs/practice/patrol/) | [patrol.js](js/lessons/patrol.js) |
| [11 用 Server 发布厂界](http://mars3d.cn/docs/practice/publish/) | [publish.js](js/lessons/publish.js) |
| [12 用 Studio 配置并导出场景](http://mars3d.cn/docs/practice/studio/) | [studio.js](js/lessons/studio.js) |

## 操作提示

- 如果看不到地图，按 F12 打开「网络」，依次检查 `Cesium.js`、`mars3d.js`、`gcyq-gates.json` 和 `gcyq-boundary.json`。如果 `server_token` 已填仍是纯色地面，先确认地址栏以 `http://` 或 `https://` 开头，再检查 `config/config.json` 和服务响应。
- 第 11 课先导出厂界，再在自己的 [Mars3D Server](https://server.mars3d.cn/docs/deploy/) 中发布。第 12 课打开自己从 Studio 导出的完整配置，或追加单个图层。只使用可信文件和可访问的资源地址。模板不会自动上传数据。
- 维护者可在本目录执行 `node --test` 检查章节、CDN 引用和配置。静态部署时保留 `index.html`、`config/` 和 `js/`。
