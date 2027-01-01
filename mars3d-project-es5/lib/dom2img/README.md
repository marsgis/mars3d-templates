# 截图组件（dom2img）
DOM 截图组件，供地图快照与出图功能使用。

## 相关地址
- github地址：https://github.com/qq15725/modern-screenshot

## 本地文件说明
目录内文件：`modern-screenshot.js`、`LICENSE`、`README.md`

- `modern-screenshot.js` 是构建产物，运行时会挂载 `window.domtoimage`
  （方法名 toPng/toJpeg/toSvg/toBlob 与 dom-to-image 保持一致）。
  Mars3D 不内置也不嗅探任何截图库：需要在业务代码里把 `window.domtoimage.toPng` 注册成 `dom2img`
  （`mars3d.Util.registerFunction("dom2img", (el, options) => window.domtoimage.toPng(el, {...}))`），
  Div 截图类与 `map.expImage` 才会使用它；本项目统一在 `js/map.js` 启动时注册，脚本由 `map.html` 引入。请勿手工修改该文件。

## 第三方组件署名声明
> 著作权归上游权利人所有。请在复制、再分发时保留本声明及同目录许可证文件。
- **组件名称**：modern-screenshot
- **上游地址**：https://github.com/qq15725/modern-screenshot
- **版权归属**：modern-screenshot —— qq15725
- **许可证**：MIT（许可证全文见同目录 LICENSE）
