# Mars3D Qt 桌面模板（Qt 6.6+，qmake + QWebEngineView）

TEMPLATE = app
TARGET = mars3d-template-qt
VERSION = 1.0.0

# 随附 Cesium 1.148 使用 ES2023 的 Array.prototype.toSorted，需要 Chromium 110+。
# Qt 6.6（Chromium 112）是可用最低版本；Qt 5.15 的 WebEngine（Chromium 87）无法运行。
!versionAtLeast(QT_VERSION, 6.6.0) {
    error("mars3d-template-qt requires Qt 6.6 or newer with Qt WebEngine. See README.md.")
}

QT += core gui widgets network webenginewidgets

CONFIG += c++17 warn_on

INCLUDEPATH += $$PWD/src

SOURCES += \
    src/main.cpp \
    src/mainwindow.cpp \
    src/localwebserver.cpp

HEADERS += \
    src/mainwindow.h \
    src/localwebserver.h

RESOURCES += resources.qrc

win32 {
    RC_ICONS = resources/app.ico
    # MSVC 默认按系统代码页解析源码，显式指定 UTF-8 以保证中文界面文案正确。
    msvc: QMAKE_CXXFLAGS += /utf-8
}

macx {
    ICON = resources/app.icns
}

# 构建前把 web/ 同步到产物旁。qmake -install qinstall 会合并目录并覆盖同名文件，
# 每次构建都执行，保证修改页面、配置或类库后构建输出不会残留旧文件。
macx:contains(CONFIG, app_bundle) {
    WEB_COPY_PATH = $$OUT_PWD/$${TARGET}.app/Contents/Resources/web
} else {
    WEB_COPY_PATH = $$OUT_PWD/web
}
webCopy.target = copy_web_assets
webCopy.commands = $(QINSTALL) $$quote($$PWD/web) $$quote($$WEB_COPY_PATH)
QMAKE_EXTRA_TARGETS += webCopy
PRE_TARGETDEPS += copy_web_assets
