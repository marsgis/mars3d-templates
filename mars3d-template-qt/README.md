<p align="center">
<img src="./web/img/favicon/logo.png" width="100px" alt="Mars3D" />
</p>

<p align="center">基于 Qt Widgets + QWebEngineView 的 Mars3D🌎最简桌面项目模板</p>

<p align="center">
  <a target="_black" href="https://www.npmjs.com/package/mars3d">
    <img alt="Npm version" src="https://img.shields.io/npm/v/mars3d.svg?style=flat&logo=npm&label=版本号" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars3d">
    <img alt="Npm downloads" src="https://img.shields.io/npm/dt/mars3d.svg?style=flat&logo=npm&label=下载量" />
  </a>
  <a target="_black" href="https://github.com/marsgis/mars3d">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/marsgis/mars3d.svg?style=flat&logo=github" />
  </a>
  <a target="_black" href="https://gitee.com/marsgis/mars3d">
    <img src="https://gitee.com/marsgis/mars3d/badge/star.svg?theme=dark" alt="star" />
  </a>
</p>

Mars3D 平台基于 C++17、Qt 6.6+ 和 Qt WebEngine 的最简桌面端项目模板，可以使用该模板建立自己的 CS 桌面版三维地球程序。

> 本模板已收录于 [mars3d-templates](../README.md) 仓库的 `mars3d-template-qt/` 目录，下文命令均在该目录内执行；也可以只拷贝该目录，作为独立项目使用。

## 特点

- 单个 qmake 工程，要求 Qt 6.6 或更高版本（推荐 Qt 6.8 LTS 及以上），可直接用 Qt Creator 打开构建。
- C++17 编写，Qt Widgets 主窗口通过 `QWebEngineView` 承载 Mars3D 页面。
- 内置仅监听 `127.0.0.1` 随机端口的静态资源服务，避免 `file://` 下 Web Worker、WASM、fetch 的同源限制，也不需要额外配置端口或防火墙。
- Cesium、Mars3D、Turf 类库随模板放在 `web/lib/`，页面不依赖外网 CDN；底图、地形等业务数据仍按 `web/config/config.json` 中的地址请求网络。
- 提供原生菜单：重新加载（F5）、复位视角（Ctrl+Home，通过 `runJavaScript` 调用网页入口）、全屏（F11）。
- 页面自带加载遮罩与错误提示；缺少 `web/` 时由 C++ 层明确提示。

## 环境要求

- Qt 6.6 或更新版本（推荐 Qt 6.8 LTS 及以上），且安装时勾选 **Qt WebEngine** 组件（工程使用模块：Core、Gui、Widgets、Network、WebEngineWidgets）。随附 Cesium 1.148 使用了 ES2023 数组方法，需要 Chromium 110+；Qt 5.15 的 WebEngine（Chromium 87）无法运行当前类库，工程会在 qmake 阶段拒绝低于 Qt 6.6 的版本。
- 支持 C++17 的编译器：Windows 推荐 MSVC 2019/2022，Linux 使用 GCC/Clang，macOS 使用 Xcode Clang。
- Qt Creator 可用，也可以只使用命令行 qmake。
- **Windows 注意**：Qt 官方安装包中的 Qt WebEngine 只提供 MSVC 构建，请选择 MSVC Kit，不要使用 MinGW Kit；若列表中没有 WebEngine 组件，请先在 Qt Maintenance Tool 中安装。
- 显示在线底图和地形需要网络可访问 `server.mars3d.cn` 等配置中的服务地址；完全离线部署请替换为自有离线数据。

## 用 Qt Creator 运行

1. 打开 `mars3d-template-qt.pro`。
2. 选择带 Qt WebEngine 的构建套件（Kit），例如 `Desktop Qt 6.8.3 MSVC2022 64bit` 或本机较新的 Qt 6 Kit。
3. 点击构建并运行。构建规则会把 `web/` 目录复制到构建目录，程序启动后自动打开本地 Mars3D 页面。

> 不需要在浏览器中单独打开 `web/index.html`；页面由 Qt 内置的本地资源服务提供。

## 命令行构建

以下命令在 `mars3d-template-qt/` 目录执行；Windows 请在对应 Visual Studio 开发者命令行（或 Qt 命令行环境）中执行，并确保 `qmake`、`nmake`/`make`、`windeployqt` 来自同一个 Qt Kit。

```bash
# 生成 Makefile（按需追加 CONFIG+=debug 或 CONFIG+=release）
qmake mars3d-template-qt.pro CONFIG+=release

# Windows MSVC；Linux / macOS 使用 make
nmake
```

- 可执行文件名为 `mars3d-template-qt`（Windows 为 `mars3d-template-qt.exe`）。不同 Qt 版本和 qmake 多配置设置下，产物位于构建目录根或 `release/`、`debug/` 子目录。
- `web/` 会被复制到构建目录的 `web/`，程序启动时会在可执行文件同级、上级目录以及 macOS 的 `Contents/Resources/web` 中查找页面入口，因此 Qt Creator 的多种构建目录布局都可以直接运行。
- 如果使用影子构建（Shadow build），`qmake` 生成的构建产物与 `web/` 副本都在构建目录中，源码目录不会被写入。

## 目录结构

```text
mars3d-template-qt/
├── mars3d-template-qt.pro     # qmake 工程：源码、Qt 模块、资源复制规则
├── resources.qrc              # 运行时窗口图标
├── resources/                 # 应用图标（.ico / .icns / .png）
├── src/
│   ├── main.cpp               # 定位 web/、启动本地服务、创建窗口
│   ├── mainwindow.h/.cpp      # 主窗口、原生菜单、宿主调用网页
│   └── localwebserver.h/.cpp  # 仅回环地址的静态资源服务
├── web/
│   ├── index.html
│   ├── css/app.css
│   ├── js/app.js              # 读取 config.json，创建 mars3d.Map
│   ├── config/config.json     # Mars3D 场景、底图、地形与图层配置
│   ├── img/                   # 贴图及 img/favicon/（Logo 与 favicon 资源）
│   └── lib/                   # 随附 Cesium / Mars3D / Turf 类库
├── README.md
├── LICENSE
└── .gitignore
```

## 如何定制

### 1. 修改场景配置

编辑 `web/config/config.json` 中的 `scene.center`、`basemaps`、`terrain`、`layers` 等字段。它是 Mars3D 的标准地图配置，与仓库内其他模板保持一致。

### 2. 修改页面业务

- 页面结构与加载遮罩：`web/index.html`、`web/css/app.css`。
- 地图初始化：`web/js/app.js`，默认通过 `mars3d.Util.fetchJson({ url: "config/config.json" })` 读取配置并执行 `new mars3d.Map("mars3dContainer", config)`。
- 第三方依赖：`web/lib/` 下已随附 Cesium 1.148.1、Mars3D 4.0.0、Turf 7.4.0；替换为自有授权版本时保持目录与文件入口一致即可。
- 修改 `web/` 后重新构建会触发资源复制；也可以直接替换构建输出目录中的 `web/` 对应文件后刷新页面。

### 3. 原生层与网页交互

原生调用网页的示例在 `src/mainwindow.cpp` 的 `resetView()`：

```cpp
m_view->page()->runJavaScript(
    QStringLiteral("window.mars3dApp && window.mars3dApp.resetView();"));
```

网页侧在 `web/js/app.js` 暴露了 `window.mars3dApp.isReady()`、`window.mars3dApp.getMap()` 与 `window.mars3dApp.resetView()`；`getMap()` 返回当前 `mars3d.Map` 实例（未初始化时为 `null`），`resetView()` 调用 `map.flyHome({ duration: 0.8 })` 回到 `config.json` 配置的初始视角，场景未就绪时返回 `false`。

如果业务需要网页主动通知原生层（例如保存文件、打开系统窗口），可在当前结构上增加 Qt WebChannel：`QT += webchannel`、注册 QObject、向页面提供 `qt.webChannelTransport`。模板为保持最简，只演示了原生到网页的单向调用。

### 4. 调试

- 调试版本可使用 Chromium 远程调试查看页面控制台与网络请求：启动程序前设置环境变量 `QTWEBENGINE_REMOTE_DEBUGGING=9222`，再用 Chrome / Edge 访问 `http://127.0.0.1:9222`。
- 网页加载了本地类库但底图空白时，优先检查网络是否可访问 `web/config/config.json` 中配置的底图/地形地址。

## 发布打包

发布时必须同时带上可执行文件、Qt 运行库和 `web/` 目录。Windows 示例（假设发布目录为 `deploy`）：

```bat
mkdir deploy
copy release\mars3d-template-qt.exe deploy\
xcopy web deploy\web /E /I /Y
windeployqt --release deploy\mars3d-template-qt.exe
```

- Debug 构建请把 `--release` 改为 `--debug`，并从对应的 `debug\` 目录复制 exe。
- `windeployqt` 会复制 Qt 运行库、平台插件、`QtWebEngineProcess`、locales 与 resources；不要手工删除其中的 Qt WebEngine 文件。
- macOS 默认生成 app bundle，qmake 会把 `web/` 复制到 `mars3d-template-qt.app/Contents/Resources/web/`，可使用 `macdeployqt` 继续打包。
- 发布目录可整体复制到未安装 Qt 的机器上运行（仍需系统具备可用的 WebGL 图形环境）。

## 常见问题

### 1. 构建提示 `Unknown module(s) in QT: webenginewidgets`

当前 Qt Kit 没有安装 Qt WebEngine。使用 Qt Maintenance Tool 勾选 Qt WebEngine 组件，Windows 上选择 MSVC Kit 后重新配置工程。

### 2. 启动提示未找到 `web/index.html`

程序需要可执行文件旁（或上级目录、macOS 资源目录）存在 `web/index.html`。用 qmake 构建会自动复制；手工拷贝 exe 时请一并复制 `web/` 目录，不要只移动可执行文件。

### 3. 窗口打开了但没有三维地球

先确认 `web/` 与 `web/lib/` 完整且在构建输出目录中；再检查网络是否可访问 `config/config.json` 中的在线服务地址，以及显卡/WebGL 是否可用。页面加载失败时窗口内会显示错误原因。

### 4. 中文菜单在 MSVC 下乱码

工程已为 MSVC 添加 `/utf-8` 编译选项；如自行新增源文件，请保持 UTF-8 编码并沿用该选项。

### 5. 为什么不用 `file://` 直接加载页面

Chromium 对 `file://` 下的 Web Worker、WASM 与 fetch 有额外同源限制，Cesium 的 Worker 在部分 Qt WebEngine 版本中会因此加载失败。模板改由内置回环 HTTP 服务提供本地文件，不占用固定端口，也不暴露到局域网。

### 6. 页面提示 `t.toSorted is not a function` 或 `场景初始化失败`

当前随附的 Cesium 1.148 需要 Chromium 110 及以上。Qt 5.15 的 Qt WebEngine（Chromium 87）不支持该 API；请改用 Qt 6.6 或更新版本（推荐 Qt 6.8 LTS 及以上）并安装 Qt WebEngine。本工程的 qmake 配置也会在低于 Qt 6.6 时直接报错，避免构建出无法运行的程序。

## 参考

- 设计参考：[Qt开发飞行仿真模拟系统介绍—V1.0](https://mp.weixin.qq.com/s/TVu91CBAe8bVtXMP2-l3mA)（Qt 5.15/6.x 兼容思路、qmake、QWebEngineView、本地离线资源、内置本地服务与 windeployqt 发布思路）。本模板只保留 Mars3D 最简桌面壳层，不包含文章中的飞行仿真业务；因随附 Mars3D 4.0 / Cesium 1.148 需要现代 Chromium，本模板要求 Qt 6.6+。
- Qt WebEngine 文档：<https://doc.qt.io/qt-6/qtwebengine-overview.html>

## Mars3D 是什么

> `Mars3D平台` 是一款基于 WebGL 技术实现的三维客户端开发平台，基于[Cesium](https://cesium.com/cesiumjs/)优化提升与 B/S 架构设计，支持多行业扩展的轻量级高效能 GIS 开发平台，能够免安装、无插件地在浏览器中高效运行，并可快速接入与使用多种 GIS 数据和三维模型，呈现三维空间的可视化，完成平台在不同行业的灵活应用。

> Mars3D 平台可用于构建无插件、跨操作系统、跨浏览器的三维 GIS 应用程序。平台使用 WebGL 来进行硬件加速图形化，跨平台、跨浏览器来实现真正的动态大数据三维可视化。通过 Mars3D 产品可快速实现浏览器和移动端上美观、流畅的三维地图呈现与空间分析。

### 相关网站

- Mars3D 官网：[http://mars3d.cn](http://mars3d.cn)
- Mars3D 开源项目列表：[https://github.com/marsgis/mars3d](https://github.com/marsgis/mars3d)

## 📄 开源协议 / License

### 1. 本项目的授权

**mars3d-template-qt** 的项目源代码（包括但不限于 `src/` 目录下的页面、组件、配置及项目模板代码）基于 **Apache License 2.0** **完全开源**。在遵守协议的前提下，您可以自由地使用、复制、修改、合并、发布、分发和再授权，**包括用于商业目的**。

### 2. 请注意：项目与 SDK 是两层相互独立的授权

本项目是 Mars3D SDK 的**示例工程 / 项目模板**，运行时依赖 **Mars3D SDK 核心类库**（通常位于 `web/lib/mars3d/` 目录，或通过 npm / CDN 引入）。Mars3D SDK 是独立授权的产品，其授权条款与本项目**相互独立**：

| 对比项 | 本项目（mars3d-template-qt） | Mars3D SDK |
| --- | --- | --- |
| 授权方式 | **Apache License 2.0** | 免费版：Apache-2.0 ＋ 附加条款；商业版：商业授权 |
| 是否开源 | 完全开源 | 以编译后的类库形式分发 |
| 页面 Logo |  | 免费版**必须保留**，不得移除 / 遮挡 / 规避；商业授权版可去除 |
| F12 控制台版权信息 |  | 免费版不得修改；商业授权版替换为被授权方单位名称 |
| 商业用途 | 自由使用 | 免费版可商用（须保留署名）；去除 Logo 需购买商业授权 |
| 协议依据 | 本目录 `LICENSE` | SDK 随附授权文件，或见 <http://mars3d.cn> |

**特别说明：**

- 本项目源代码的 Apache-2.0 授权**仅覆盖项目自身代码，不覆盖、不改变 Mars3D SDK 的授权条款**，也不构成对 SDK 附加条款（Logo、F12 控制台信息保留义务）的豁免。
- 您基于本项目进行二次开发、打包、部署或对外交付时，只要运行时使用了 Mars3D SDK，即应同时遵守 SDK 的授权条款。
- 仓库内随附的 SDK 类库文件（如 `web/lib/mars3d/`、`web/lib/Cesium/` 目录）**不属于本项目的开源代码**，其著作权归 mars3d 团队及相应权利人所有，适用 SDK 自身的授权协议。

### 3. 购买 SDK 商业授权

如您需要：去除页面周边的 Mars3D Logo；将 F12 控制台版权信息替换为贵单位 / 项目名称；或在对外商业交付、政企招投标中取得盖章授权文件，请购买 Mars3D SDK 商业授权 👉 <http://mars3d.cn/buy.html>

购买后只需用授权版 SDK 覆盖项目中的类库文件，**项目代码无需任何修改**。
