#pragma once

#include <QMainWindow>
#include <QUrl>

class QAction;
class QEvent;
class QWebEngineView;

/**
 * 桌面主窗口：承载 QWebEngineView，并提供少量原生菜单动作。
 *
 * 原生调用网页统一走 QWebEnginePage::runJavaScript；模板只暴露了
 * window.mars3dApp.resetView()，需要更多桥接能力时可按业务继续扩展。
 */
class MainWindow final : public QMainWindow
{
    Q_OBJECT

public:
    explicit MainWindow(const QUrl &entryUrl, QWidget *parent = nullptr);

protected:
    void changeEvent(QEvent *event) override;

private slots:
    void handleLoadStarted();
    void handleLoadFinished(bool ok);
    void resetView();
    void setFullScreenEnabled(bool enabled);

private:
    QWebEngineView *m_view = nullptr;
    QAction *m_resetViewAction = nullptr;
    QAction *m_fullScreenAction = nullptr;
};
