#include "localwebserver.h"
#include "mainwindow.h"

#include <QApplication>
#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>
#include <QIcon>
#include <QMessageBox>
#include <QString>
#include <QStringList>

#include <cstdlib>

namespace {
// web/ 在普通构建、Windows 多配置构建（debug/release 子目录）和 macOS app bundle
// 下的位置不同，运行时按“先找已部署资源”的顺序定位。
QString findWebRoot(const QString &applicationDirPath)
{
    const QDir applicationDir(applicationDirPath);
    const QStringList candidates = {
        applicationDir.filePath(QStringLiteral("web")),
        QDir::cleanPath(applicationDir.filePath(QStringLiteral("../web"))),
        QDir::cleanPath(applicationDir.filePath(QStringLiteral("../Resources/web"))),
    };
    for (const QString &candidate : candidates) {
        if (QFileInfo(QDir(candidate).filePath(QStringLiteral("index.html"))).isFile()) {
            return candidate;
        }
    }
    return QString();
}
} // namespace

int main(int argc, char *argv[])
{
    QCoreApplication::setAttribute(Qt::AA_ShareOpenGLContexts);

    QApplication app(argc, argv);
    QCoreApplication::setOrganizationName(QStringLiteral("Mars3D"));
    QCoreApplication::setOrganizationDomain(QStringLiteral("mars3d.cn"));
    QCoreApplication::setApplicationName(QStringLiteral("mars3d-template-qt"));
    QCoreApplication::setApplicationVersion(QStringLiteral("1.0.0"));
    QApplication::setWindowIcon(QIcon(QStringLiteral(":/resources/app.png")));

    const QString webRoot = findWebRoot(QCoreApplication::applicationDirPath());
    if (webRoot.isEmpty()) {
        QMessageBox::critical(
            nullptr, QObject::tr("Mars3D Qt Template"),
            QObject::tr("未找到网页资源目录 web/index.html。\n\n"
                        "qmake 构建会把 web/ 复制到可执行文件旁；"
                        "手工部署时请一并复制 web/ 目录。"));
        return EXIT_FAILURE;
    }

    LocalWebServer server(webRoot);
    QString errorMessage;
    if (!server.start(&errorMessage)) {
        QMessageBox::critical(nullptr, QObject::tr("Mars3D Qt Template"), errorMessage);
        return EXIT_FAILURE;
    }

    MainWindow window(server.entryUrl());
    window.show();
    return app.exec();
}
