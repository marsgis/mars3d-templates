import * as mars3d from "mars3d"

// 通过Canvas绘制复杂或动态对象的图标点Graphic
export class CanvasBillboard extends mars3d.graphic.BillboardPrimitive {
  /**
   * 文字
   * @type {string}
   */
  get text() {
    return this.style.text
  }

  set text(val) {
    this.style.text = val

    this.label.text = val
  }

  /**
   * 对象添加到图层前创建一些对象的钩子方法，
   * 只会调用一次
   * @return {Promise<object>}  无
   * @private
   */
  _addedHook(style) {
    style.image = "./img/marker/bg/textPnl.png"
    style.label = {
      ...style,
      text: this.style.text,
      font_size: 55,
      color: style.textColor ?? "#ffffff",
      hasPixelOffset: true,
      pixelOffsetX: 0,
      pixelOffsetY: -36 * (style.scale ?? 1)
    }
    if (style.scaleByDistance) {
      style.label.pixelOffsetScaleByDistance = style.scaleByDistance
    }

    // @ts-expect-error SDK 内部生命周期钩子，未在公开 d.ts 中声明
    super._addedHook(style)
  }
}

// 注册下
mars3d.GraphicUtil.register("canvasBillboard", CanvasBillboard)
