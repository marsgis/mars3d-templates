#pragma once

#include <QByteArray>
#include <QHash>
#include <QObject>
#include <QString>
#include <QUrl>

class QTcpServer;
class QTcpSocket;

/**
 * 仅监听回环地址的静态资源服务。
 *
 * QWebEngine 用 file:// 加载 Cesium 时，Web Worker、WASM 和 fetch 可能受
 * 本地文件同源策略限制，因此由 C++ 层用内置 HTTP 服务承载 web/ 目录。
 * 服务只绑定 127.0.0.1 的随机端口，进程退出即释放，不对外网开放。
 */
class LocalWebServer final : public QObject
{
    Q_OBJECT

public:
    explicit LocalWebServer(const QString &webRoot, QObject *parent = nullptr);

    // 启动服务；失败时返回 false，并把面向用户的错误说明写入 errorMessage。
    bool start(QString *errorMessage = nullptr);

    // 地图页面入口地址，未启动时返回空 URL。
    QUrl entryUrl() const;

private:
    void acceptConnections();
    void handleReadyRead(QTcpSocket *socket);
    void serveRequest(QTcpSocket *socket, const QByteArray &requestHead);
    void sendResponse(QTcpSocket *socket, int statusCode, const QByteArray &contentType,
                      const QByteArray &body, bool includeBody,
                      const QByteArray &extraHeaders = QByteArray());
    void sendError(QTcpSocket *socket, int statusCode, const QByteArray &message,
                   bool includeBody = true, const QByteArray &extraHeaders = QByteArray());

    QString m_webRoot;
    QTcpServer *m_server = nullptr;
    QHash<QTcpSocket *, QByteArray> m_requestBuffers;
};
