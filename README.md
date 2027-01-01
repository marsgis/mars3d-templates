<p align="center">
  <img src="./logo.png" width="100px" alt="Mars3D" />
</p>

<p align="center">Mars3D 多技术栈项目模板合集（原生 JS / Vue / React / Angular / Electron / Qt / uni-app）</p>

<p align="center">
  <a target="_black" href="https://github.com/marsgis/mars3d">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/marsgis/mars3d?style=flat&logo=github" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars3d">
    <img alt="Npm version" src="https://img.shields.io/npm/v/mars3d.svg?style=flat&logo=npm&label=version" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars3d">
    <img alt="Npm downloads" src="https://img.shields.io/npm/dt/mars3d?style=flat&logo=npm" />
  </a>
  <a target="_black" href="./LICENSE">
    <img alt="License" src="https://img.shields.io/badge/license-Apache--2.0-blue" />
  </a>
</p>

[**English**](./README_EN.md) | [**中文**](./README.md)

## 简介

本仓库汇总了 [Mars3D 平台](http://mars3d.cn) 在不同前端技术栈下的项目模板，用于快速搭建三维地球 / 三维 GIS 应用。所有模板共用同一套 Mars3D SDK 能力，区别只在技术栈与工程组织方式。

仓库中的目录分为三类。

- **`mars3d-project-*`**：功能完整的基础项目，包含 widget 模块化架构、常用地图工具与业务示例，适合作为实际项目的起点。
- **`mars3d-template-*`**：最简模板，只保留一个三维地球页面和最小工程配置，适合快速验证技术栈、或集成到已有项目中。
- **`mars3d-doc-practice`** 是开发文档「项目实战」的配套源码，按工厂园区案例的 12 课组织。

## 目录一览

| 目录 | 技术栈 | 说明 | 开发启动 | 访问地址 |
| --- | --- | --- | --- | --- |
| [mars3d-doc-practice](./mars3d-doc-practice/README.md) | 原生 JS | 文档实战 · 工厂园区 12 课 | `npm run dev` | <http://127.0.0.1:8082> |
| [mars3d-project-es5](./mars3d-project-es5/README.md) | 原生 JS + gulp | 基础项目（widget 模块化，ES5 构建） | `npm run serve` | <http://localhost:8080> |
| [mars3d-project-react](./mars3d-project-react/README.md) | React 19 + TypeScript + Vite 8 | 基础项目（React 版） | `npm run dev` | <http://localhost:4002> |
| [mars3d-project-vue](./mars3d-project-vue/README.md) | Vue 3 + TypeScript + Vite 8 | 基础项目（Vue 版） | `npm run dev` | <http://localhost:3002> |
| [mars3d-project-vue-app](./mars3d-project-vue-app/README.md) | Vue 3 + Vant + Vite 8 | 移动端 H5 / APP 项目 | `npm run dev` | <http://localhost:3003> |
| [mars3d-template-angular](./mars3d-template-angular/README.md) | Angular 22 | 最简模板 | `npm run start` | <http://localhost:4200> |
| [mars3d-template-electron](./mars3d-template-electron/README.md) | Vue 3 + Electron 45 | 桌面端 CS 程序模板 | `npm run dev` | Electron 窗口 |
| [mars3d-template-qt](./mars3d-template-qt/README.md) | C++17 + Qt 6.6+（qmake + QWebEngineView） | 桌面端 CS 程序模板（Qt 版） | Qt Creator 构建运行 / `qmake` + `nmake`/`make` | Qt 窗口 |
| [mars3d-template-es5](./mars3d-template-es5/README.md) | 原生 JS（静态页面） | 最简模板，无需构建 | `npm run serve` | <http://localhost:8081> |
| [mars3d-template-react](./mars3d-template-react/README.md) | React 19 + Vite 8 | 最简模板 | `npm run dev` | <http://localhost:5174> |
| [mars3d-template-uni-app](./mars3d-template-uni-app/README.md) | uni-app | 移动端模板（HBuilderX） | HBuilderX 运行 | HBuilderX 内置浏览器 / 手机 |
| [mars3d-template-vue](./mars3d-template-vue/README.md) | Vue 3 + TypeScript + Vite 8 | 最简模板 | `npm run dev` | <http://localhost:5173> |

> 端口在各项目配置中固定，便于同时启动多个模板做对比。若端口被占用，可修改对应 `vite.config.ts` / 启动命令中的端口。

## 快速开始

### 1. 准备环境

- Node.js：**推荐 Node 24 LTS**（Angular 22 要求 ^22.22.3、^24.15.0 或 >=26.0.0；Vite 8 项目要求 20.19+，ES5 项目 18+ 即可）
- npm 10 及以上（或 pnpm / yarn）
- 浏览器：Chrome / Edge 等支持 WebGL 2.0 的现代浏览器
- Qt 模板：Qt 6.6 或更新版本（推荐 Qt 6.8 LTS 及以上，需安装 Qt WebEngine 组件）、支持 C++17 的编译器（Windows 推荐 MSVC Kit）、Qt Creator（可选），不需要 Node.js

### 2. 获取代码

```bash
git clone https://github.com/marsgis/mars3d-templates.git
cd mars3d-templates
```

国内可使用 Gitee 镜像：

```bash
git clone https://gitee.com/marsgis/mars3d-templates.git
cd mars3d-templates
```

### 3. 运行任意一个项目

以 Vue 最简模板为例：

```bash
cd mars3d-template-vue
npm install
npm run dev
```

浏览器打开 <http://localhost:5173> 即可看到三维地球。

Qt 模板不使用 npm：用 Qt Creator 打开 `mars3d-template-qt/mars3d-template-qt.pro`，选择带 Qt WebEngine 的 Kit 后构建运行；命令行方式与打包说明见 [Qt 模板 README](./mars3d-template-qt/README.md)。

其他项目同理，只需替换目录名与启动命令（见上表）。

### 4. 构建生产包

```bash
cd mars3d-template-vue
npm run build      # 产物默认输出到 dist/
npm run preview    # 本地预览构建产物（Vite 项目）
```

`mars3d-project-es5` 使用 `npm run build`（gulp）生成 `dist/`；`mars3d-template-angular` 使用 `npm run build` 生成 `dist/angular/`；Electron 模板使用 `npm run build:win` / `build:mac` / `build:linux` 生成安装包；Qt 模板使用 `qmake` 构建，并通过 `windeployqt` 打包，详见其 README。

## 仓库结构

```text
mars3d-templates/
├── LICENSE                        # Apache-2.0（本仓库项目代码）
├── README.md                      # 中文说明（本文件）
├── README_EN.md                   # English README
├── .gitignore                     # 跨子项目通用的依赖 / 产物忽略规则
├── mars3d-doc-practice/           # 文档实战 · 工厂园区
├── mars3d-project-es5/            # 原生 JS 基础项目
├── mars3d-project-react/          # React 基础项目
├── mars3d-project-vue/            # Vue 基础项目
├── mars3d-project-vue-app/        # 移动端 H5 / APP 项目
├── mars3d-template-angular/       # Angular 最简模板
├── mars3d-template-electron/      # Electron 桌面端模板
├── mars3d-template-qt/            # Qt + QWebEngineView 桌面端模板
├── mars3d-template-es5/           # 原生 JS 最简模板（静态页面）
├── mars3d-template-react/         # React 最简模板
├── mars3d-template-uni-app/       # uni-app 移动端模板
└── mars3d-template-vue/           # Vue 最简模板
```

每个子目录都是一份可独立使用的工程，包含自己的构建配置（如 `package.json` 或 `.pro`）、资源与 README；子目录的 `.gitignore` 只负责该项目自身的特殊产物，通用规则由根目录 `.gitignore` 兜底。

## 环境与常见问题

### Node 版本

| 项目 | 建议 Node 版本 | 说明 |
| --- | --- | --- |
| mars3d-project-vue / vue-app | 20.19+ | Vite 8 要求 |
| mars3d-project-react | 20.19+ | Vite 8 要求 |
| mars3d-template-vue / react / electron | 20.19+ | Vite 8 要求 |
| mars3d-template-angular | 22.22.3+ / 24.15+ / 26+ | Angular 22 的 engines 要求 |
| mars3d-project-es5 / template-es5 | 18+ | gulp 5 / http-server |

Qt 模板不依赖 Node.js，要求 Qt 6.6 或更新版本（推荐 Qt 6.8 LTS 及以上，带 Qt WebEngine 组件）与 C++17 编译器；Windows 请使用 MSVC Kit，详见 [Qt 模板 README](./mars3d-template-qt/README.md)。

### 端口被占用

各项目端口见「目录一览」。可 `npm run dev -- --port 5180` 临时换端口，或修改 `vite.config.ts` 中的 `server.port`。

### 地图不显示 / 资源 404

- 三维地球依赖 Cesium 静态资源（地形、影像、Web Worker）。Vite 项目由 `vite-plugin-mars3d` 自动拷贝，首次启动稍慢属正常。
- ES5 模板通过 `http://mars3d.cn/lib/` 引入 SDK，需能访问外网；离线部署请参考各项目 README 中的离线资源说明。
- uni-app 模板请使用 HBuilderX 打开运行，暂不支持直接 `npm run dev`。

## 相关链接

- Mars3D 官网：<http://mars3d.cn>
- 开发教程：<http://mars3d.cn/docs/>
- API 文档：<http://mars3d.cn/api/>
- Mars3D 开源仓库（当前共 3 个）：
  - [mars3d](https://github.com/marsgis/mars3d)：SDK 主仓库与开源仓库导航
  - [mars3d-example](https://github.com/marsgis/mars3d-example)：功能示例（Vue 3 版）
  - [mars3d-templates](https://github.com/marsgis/mars3d-templates)：本仓库，多技术栈项目模板
- 在线示例：<http://mars3d.cn/example.html>

## 📄 开源协议 / License

本仓库内的项目代码（各子目录下的 `src/`、配置、示例页面等）基于 **Apache License 2.0** 开源，可自由使用、修改、分发，包括商业用途，详见根目录 [LICENSE](./LICENSE)。

运行时所依赖的 **Mars3D SDK** 是独立授权的产品，与本仓库代码的 Apache-2.0 授权相互独立：

- 免费版 SDK：Apache-2.0 + 附加条款，**必须保留页面 Logo，不得修改 F12 控制台版权信息**，可商用。
- 商业授权版：可去除 Logo、替换控制台版权信息，需购买授权：<http://mars3d.cn/buy.html>。

通过 npm 安装的 `node_modules/mars3d/` 不属于本仓库开源代码，适用 SDK 自身授权协议。各子项目 README 中有更详细的授权说明。
