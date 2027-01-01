(function () {
  "use strict";

  var CONFIG_URL = "config/config.json";
  var container = document.getElementById("mars3dContainer");
  var loading = document.getElementById("loading");
  var loadingText = document.getElementById("loadingText");
  var map = null;

  function hideLoading() {
    loading.classList.add("is-hidden");
  }

  function showError(error) {
    var message = error && error.message ? error.message : String(error || "未知错误");
    loading.classList.remove("is-hidden");
    loading.classList.add("is-error");
    loading.setAttribute("role", "alert");
    loadingText.textContent = "场景加载失败：" + message;
    console.error("[Mars3D] 场景初始化失败", error);
  }

  function assertRuntime() {
    if (!window.mars3d || !window.Cesium) {
      throw new Error("未加载到 Mars3D / Cesium 类库，请检查 web/lib 目录。");
    }
    if (!mars3d.Util.webglreport()) {
      throw new Error("当前环境不支持 WebGL，请检查显卡驱动或 Qt WebEngine 运行环境。");
    }
  }

  // Qt 原生菜单通过 runJavaScript 调用这个入口；需要更多交互时在此扩展。
  window.mars3dApp = {
    isReady: function () {
      return map !== null;
    },
    getMap: function () {
      return map;
    },
    resetView: function () {
      if (!map) {
        return false;
      }
      map.flyHome({ duration: 0.8 });
      return true;
    }
  };

  function init() {
    assertRuntime();
    if (!container) {
      throw new Error("页面缺少地图容器 #mars3dContainer。");
    }

    mars3d.Util.fetchJson({ url: CONFIG_URL })
      .then(function (config) {
        map = new mars3d.Map("mars3dContainer", config);
        // 地图构造完成后再淡出遮罩，避免加载阶段露出空白画布。
        window.requestAnimationFrame(hideLoading);
        console.log("[Mars3D] 场景初始化完成");
      })
      .catch(showError);
  }

  try {
    init();
  } catch (error) {
    showError(error);
  }
})();
