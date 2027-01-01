<p align="center">
<img src="./logo.png" width="100px" alt="Mars3D" />
</p>

<p align="center">Mars3D development template based on React + Vite</p>

<p align="center">
  <a target="_black" href="https://www.npmjs.com/package/mars3d">
    <img alt="Npm version" src="https://img.shields.io/npm/v/mars3d.svg?style=flat&logo=npm&label=version" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars3d">
    <img alt="Npm downloads" src="https://img.shields.io/npm/dt/mars3d?style=flat&logo=npm" />
  </a>
  <a target="_black" href="https://github.com/marsgis/mars3d">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/marsgis/mars3d?style=flat&logo=github" />
  </a>
  <a target="_black" href="https://gitee.com/marsgis/mars3d">
    <img src="https://gitee.com/marsgis/mars3d/badge/star.svg?theme=dark" alt="star" />
  </a>
</p>

[**English**](./README_EN.md) | [**中文**](./README.md)

> This template lives in the [mars3d-templates](../README.md) repository under `mars3d-template-react/`; run the commands below inside that directory. You can also copy the directory out as a standalone project.

## Recommended environment

1. Visual Studio Code is recommended.
2. Install the ESlint and Prettier extensions and enable format on save:

```json
{
  "eslint.format.enable": true,
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[html]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[react]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

## Commands

Node.js 20.19+ is required.

### Install dependencies

```bash
npm install
```

### Start the dev server

```bash
npm run dev        # http://localhost:5174
```

### Build for production

```bash
npm run build      # output: dist/
npm run preview    # preview the build locally
```

## Integrate into an existing project

1. Install the SDK:

```bash
npm install mars3d
```

2. Copy the scene configuration file `public/config/config.json` into your project.

3. Import the SDK:

```javascript
import "mars3d/mars3d.css";
import * as mars3d from "mars3d";
```

See `src/App.jsx` for the complete example.

## Links

- Mars3D website: <http://mars3d.cn>
- Documentation: <http://mars3d.cn/docs/>
- Open-source projects: <https://github.com/marsgis/mars3d>

## License

The template code is licensed under the **Apache License 2.0** (see the repository [LICENSE](../LICENSE)). The Mars3D SDK is licensed separately: the free edition requires keeping the page logo and the F12 console copyright notice; a commercial edition is available at <http://mars3d.cn/buy.html>.
