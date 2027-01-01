<p align="center">
  <img src="./logo.png" width="100px" alt="Mars3D" />
</p>

<p align="center">Mars3D multi-stack project templates (Vanilla JS / Vue / React / Angular / Electron / Qt / uni-app)</p>

<p align="center">
  <a target="_black" href="https://github.com/marsgis/mars3d">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/marsgis/mars3d?style=flat&logo=github" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars3d">
    <img alt="Npm version" src="https://img.shields.io/npm/v/mars3d.svg?style=flat&logo=npm&label=version" />
  </a>
  <a target="_black" href="./LICENSE">
    <img alt="License" src="https://img.shields.io/badge/license-Apache--2.0-blue" />
  </a>
</p>

[**中文**](./README.md) | [**English**](./README_EN.md)

## Overview

This repository collects the official [Mars3D](http://mars3d.cn) project templates for different front-end stacks. They all share the same Mars3D SDK features and differ only in framework and project layout.

The directories fall into three groups.

- **`mars3d-doc-practice`** contains the source code for all 12 industrial park lessons in the Mars3D developer guide.
- **`mars3d-project-*`** — full-featured base projects (widget architecture, common map tools and demo pages). Good starting points for real applications.
- **`mars3d-template-*`** — minimal templates with a single 3D globe page and the smallest possible project configuration. Good for evaluating a stack or integrating Mars3D into an existing project.

## Projects

| Directory | Stack | Description | Dev command | URL |
| --- | --- | --- | --- | --- |
| [mars3d-doc-practice](./mars3d-doc-practice/README.md) | Vanilla JS | Developer guide · 12 hands-on industrial park lessons | `npm run dev` | <http://127.0.0.1:8082> |
| [mars3d-project-es5](./mars3d-project-es5/README.md) | Vanilla JS + gulp | Full base project (ES5 build) | `npm run serve` | <http://localhost:8080> |
| [mars3d-project-react](./mars3d-project-react/README.md) | React 19 + TypeScript + Vite 8 | Full base project | `npm run dev` | <http://localhost:4002> |
| [mars3d-project-vue](./mars3d-project-vue/README.md) | Vue 3 + TypeScript + Vite 8 | Full base project | `npm run dev` | <http://localhost:3002> |
| [mars3d-project-vue-app](./mars3d-project-vue-app/README.md) | Vue 3 + Vant + Vite 8 | Mobile H5 / APP project | `npm run dev` | <http://localhost:3003> |
| [mars3d-template-angular](./mars3d-template-angular/README.md) | Angular 22 | Minimal template | `npm run start` | <http://localhost:4200> |
| [mars3d-template-electron](./mars3d-template-electron/README.md) | Vue 3 + Electron 45 | Desktop (CS) template | `npm run dev` | Electron window |
| [mars3d-template-qt](./mars3d-template-qt/README.md) | C++17 + Qt 6.6+ (qmake + QWebEngineView) | Desktop (CS) template (Qt) | Qt Creator, or `qmake` + `nmake`/`make` | Qt window |
| [mars3d-template-es5](./mars3d-template-es5/README.md) | Vanilla JS (static) | Minimal template, no build step | `npm run serve` | <http://localhost:8081> |
| [mars3d-template-react](./mars3d-template-react/README.md) | React 19 + Vite 8 | Minimal template | `npm run dev` | <http://localhost:5174> |
| [mars3d-template-uni-app](./mars3d-template-uni-app/README.md) | uni-app | Mobile template (HBuilderX) | Run in HBuilderX | HBuilderX preview |
| [mars3d-template-vue](./mars3d-template-vue/README.md) | Vue 3 + TypeScript + Vite 8 | Minimal template | `npm run dev` | <http://localhost:5173> |

Ports are fixed per project so several templates can run at the same time. Change `server.port` in `vite.config.ts` (or the start command) if a port is already in use.

## Quick start

Requirements: **Node.js ^22.22.3, ^24.15.0 or >=26.0.0** (required by Angular 22; Node 24 LTS recommended. Vite 8 projects need 20.19+, ES5 projects 18+), npm 10+, and a WebGL 2.0 capable browser. The Qt template does not use Node.js: it requires Qt 6.6 or newer (Qt 6.8 LTS or newer recommended) with the Qt WebEngine module and a C++17 compiler (use an MSVC kit on Windows), plus Qt Creator optionally.

Get the code:

```bash
git clone https://github.com/marsgis/mars3d-templates.git
cd mars3d-templates
```

In mainland China you can use the Gitee mirror:

```bash
git clone https://gitee.com/marsgis/mars3d-templates.git
cd mars3d-templates
```

Then run any project:

```bash
cd mars3d-template-vue
npm install
npm run dev
```

Then open <http://localhost:5173>.

The Qt template does not use npm. Open `mars3d-template-qt/mars3d-template-qt.pro` in Qt Creator with a kit that provides Qt WebEngine, or build it with qmake; see the [Qt template README](./mars3d-template-qt/README.md) for command-line and packaging details.

Build a production bundle:

```bash
npm run build      # output: dist/
npm run preview    # preview the build locally (Vite projects)
```

The ES5 project uses `npm run build` (gulp) and outputs `dist/`; the Angular template outputs `dist/angular/`; the Electron template uses `npm run build:win` / `build:mac` / `build:linux`; the Qt template is built with `qmake` and packaged with `windeployqt` (or `macdeployqt` on macOS), as described in its README.

## Repository layout

```text
mars3d-templates/
├── LICENSE
├── README.md
├── README_EN.md
├── .gitignore
├── mars3d-doc-practice/
├── mars3d-project-es5/
├── mars3d-project-react/
├── mars3d-project-vue/
├── mars3d-project-vue-app/
├── mars3d-template-angular/
├── mars3d-template-electron/
├── mars3d-template-qt/
├── mars3d-template-es5/
├── mars3d-template-react/
├── mars3d-template-uni-app/
└── mars3d-template-vue/
```

Each sub-directory is a standalone project with its own build configuration (such as `package.json` or `.pro`), resources and README. A sub-project's `.gitignore` only covers its own special artifacts; shared rules live in the root `.gitignore`.

## FAQ

- **Blank globe / 404 on Cesium assets** — Vite projects copy Cesium assets automatically via `vite-plugin-mars3d`; the first dev start can take a while. The ES5 template loads the SDK from `http://mars3d.cn/lib/` and needs network access.
- **Qt template** — requires Qt 6.6 or newer with Qt WebEngine and a C++17 compiler; on Windows use an MSVC kit. The template README covers build, deployment and the local web asset layout.
- **Port already in use** — run `npm run dev -- --port 5180`, or edit `server.port` in the project's `vite.config.ts`.
- **uni-app** — open the directory with HBuilderX; there is no CLI dev script.

## Links

- Mars3D website: <http://mars3d.cn>
- Documentation: <http://mars3d.cn/docs/>
- API reference: <http://mars3d.cn/api/>
- Mars3D open-source repositories (three repositories in total):
  - [mars3d](https://github.com/marsgis/mars3d): SDK repository and open-source navigation
  - [mars3d-example](https://github.com/marsgis/mars3d-example): feature examples (Vue 3)
  - [mars3d-templates](https://github.com/marsgis/mars3d-templates): this repository, project templates for multiple stacks

## License

Project code in this repository (everything under the sub-directories such as `src/`, configs and demo pages) is licensed under the **Apache License 2.0**; see [LICENSE](./LICENSE).

The **Mars3D SDK** used at runtime is licensed separately:

- Free edition: Apache-2.0 plus additional terms — the page logo must be kept and the F12 console copyright notice must not be modified. Commercial use is allowed.
- Commercial edition: removes the logo and lets you replace the console notice; purchase at <http://mars3d.cn/buy.html>.

SDK files installed through npm (`node_modules/mars3d/`) or bundled under `mars3d-template-qt/web/lib/` are not part of this repository's open-source code and are governed by the SDK license. See each sub-project's README for details.
