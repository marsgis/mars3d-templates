#include "mainwindow.h"

#include <QAction>
#include <QColor>
#include <QEvent>
#include <QIcon>
#include <QKeySequence>
#include <QMenu>
#include <QMenuBar>
#include <QMessageBox>
#include <QSignalBlocker>
#include <QStatusBar>
#include <QWebEnginePage>
#include <QWebEngineSettings>
#include <QWebEngineView>

MainWindow::MainWindow(const QUrl &entryUrl, QWidget *parent)
    : QMainWindow(parent)
{
    setWindowTitle(tr("Mars3D Qt Template"));
    setWindowIcon(QIcon(QStringLiteral(":/resources/app.png")));
    resize(1280, 800);
    setMinimumSize(800, 500);

    m_view = new QWebEngineView(this);
    m_view->page()->setBackgroundColor(QColor(0x0b, 0x14, 0x26));
    m_view->settings()->setAttribute(QWebEngineSettings::JavascriptCanOpenWindows, false);
    setCentralWidget(m_view);

    QMenu *fileMenu = menuBar()->addMenu(tr("文件(&F)"));
    QAction *reloadAction = fileMenu->addAction(tr("重新加载(&R)"));
    reloadAction->setShortcut(QKeySequence::Refresh);
    reloadAction->setStatusTip(tr("重新加载页面（F5）"));
    connect(reloadAction, &QAction::triggered, m_view, &QWebEngineView::reload);
    fileMenu->addSeparator();
    QAction *exitAction = fileMenu->addAction(tr("退出(&X)"));
    exitAction->setShortcut(QKeySequence::Quit);
    exitAction->setMenuRole(QAction::QuitRole);
    connect(exitAction, &QAction::triggered, this, &QWidget::close);

    QMenu *viewMenu = menuBar()->addMenu(tr("视图(&V)"));
    m_resetViewAction = viewMenu->addAction(tr("复位视角(&H)"));
    m_resetViewAction->setShortcut(QKeySequence(Qt::CTRL | Qt::Key_Home));
    m_resetViewAction->setEnabled(false);
    m_resetViewAction->setStatusTip(tr("回到 config.json 配置的初始视角（Ctrl+Home）"));
    connect(m_resetViewAction, &QAction::triggered, this, &MainWindow::resetView);

    m_fullScreenAction = viewMenu->addAction(tr("全屏(&F)"));
    m_fullScreenAction->setCheckable(true);
    m_fullScreenAction->setShortcut(QKeySequence(Qt::Key_F11));
    m_fullScreenAction->setStatusTip(tr("切换全屏（F11）"));
    connect(m_fullScreenAction, &QAction::toggled, this, &MainWindow::setFullScreenEnabled);

    statusBar()->showMessage(tr("正在启动本地资源服务…"));
    connect(m_view, &QWebEngineView::loadStarted, this, &MainWindow::handleLoadStarted);
    connect(m_view, &QWebEngineView::loadFinished, this, &MainWindow::handleLoadFinished);
    connect(m_view->page(), &QWebEnginePage::renderProcessTerminated, this,
            [this](auto, int exitCode) {
                m_resetViewAction->setEnabled(false);
                statusBar()->showMessage(
                    tr("页面渲染进程异常退出（错误码 %1），按 F5 重新加载").arg(exitCode));
            });

    m_view->load(entryUrl);
}

void MainWindow::changeEvent(QEvent *event)
{
    QMainWindow::changeEvent(event);
    if (event->type() != QEvent::WindowStateChange) {
        return;
    }

    const bool fullScreen = isFullScreen();
    if (m_fullScreenAction && m_fullScreenAction->isChecked() != fullScreen) {
        const QSignalBlocker blocker(m_fullScreenAction);
        m_fullScreenAction->setChecked(fullScreen);
    }
    if (menuBar()) {
        menuBar()->setVisible(!fullScreen);
    }
    if (statusBar()) {
        statusBar()->setVisible(!fullScreen);
    }
}

void MainWindow::handleLoadStarted()
{
    m_resetViewAction->setEnabled(false);
    statusBar()->showMessage(tr("正在加载 Mars3D 场景…"));
}

void MainWindow::handleLoadFinished(bool ok)
{
    m_resetViewAction->setEnabled(ok);
    if (ok) {
        statusBar()->showMessage(tr("加载完成"), 5000);
        return;
    }

    statusBar()->showMessage(tr("页面加载失败，按 F5 重试"));
    if (isVisible()) {
        QMessageBox::warning(this, tr("Mars3D Qt Template"),
                             tr("页面加载失败，请检查：\n"
                                "1. web/ 目录是否与可执行文件一起部署；\n"
                                "2. 本机是否允许访问回环地址 127.0.0.1；\n"
                                "3. Qt WebEngine 的运行环境是否完整。"));
    }
}

void MainWindow::resetView()
{
    // resetView() 在场景尚未就绪时会返回 false，原生层无需感知网页内部状态。
    m_view->page()->runJavaScript(
        QStringLiteral("window.mars3dApp && window.mars3dApp.resetView();"));
}

void MainWindow::setFullScreenEnabled(bool enabled)
{
    if (enabled) {
        showFullScreen();
        return;
    }
    showNormal();
}
