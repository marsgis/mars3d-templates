#include "localwebserver.h"

#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QHostAddress>
#include <QList>
#include <QMimeDatabase>
#include <QStringList>
#include <QTcpServer>
#include <QTcpSocket>
#include <QUrl>

namespace {
// 本模板只接收 GET/HEAD 请求头，超过该上限的请求直接拒绝，避免无界缓存。
constexpr int kMaxRequestHeaderBytes = 16 * 1024;

QByteArray reasonPhrase(int statusCode)
{
    switch (statusCode) {
    case 200:
        return QByteArrayLiteral("OK");
    case 400:
        return QByteArrayLiteral("Bad Request");
    case 404:
        return QByteArrayLiteral("Not Found");
    case 405:
        return QByteArrayLiteral("Method Not Allowed");
    case 431:
        return QByteArrayLiteral("Request Header Fields Too Large");
    case 500:
        return QByteArrayLiteral("Internal Server Error");
    default:
        return QByteArrayLiteral("Error");
    }
}

bool isWithinDirectory(const QString &canonicalPath, const QString &canonicalRoot)
{
#ifdef Q_OS_WIN
    const Qt::CaseSensitivity cs = Qt::CaseInsensitive;
#else
    const Qt::CaseSensitivity cs = Qt::CaseSensitive;
#endif
    if (canonicalPath.compare(canonicalRoot, cs) == 0) {
        return true;
    }

    QString rootPrefix = canonicalRoot;
    if (!rootPrefix.endsWith(QLatin1Char('/'))) {
        rootPrefix += QLatin1Char('/');
    }
    return canonicalPath.startsWith(rootPrefix, cs);
}

QByteArray contentTypeFor(const QString &filePath)
{
    // Chromium 对 Worker / 模块脚本的 MIME 类型校验较严，核心资源不依赖系统文件关联。
    const QString suffix = QFileInfo(filePath).suffix().toLower();
    if (suffix == QLatin1String("js") || suffix == QLatin1String("mjs")) {
        return QByteArrayLiteral("application/javascript; charset=utf-8");
    }
    if (suffix == QLatin1String("css")) {
        return QByteArrayLiteral("text/css; charset=utf-8");
    }
    if (suffix == QLatin1String("html") || suffix == QLatin1String("htm")) {
        return QByteArrayLiteral("text/html; charset=utf-8");
    }
    if (suffix == QLatin1String("json")) {
        return QByteArrayLiteral("application/json; charset=utf-8");
    }
    if (suffix == QLatin1String("wasm")) {
        return QByteArrayLiteral("application/wasm");
    }

    const QString mimeType = QMimeDatabase().mimeTypeForFile(filePath).name();
    return mimeType.isEmpty() ? QByteArrayLiteral("application/octet-stream")
                              : mimeType.toLatin1();
}
} // namespace

LocalWebServer::LocalWebServer(const QString &webRoot, QObject *parent)
    : QObject(parent)
    , m_webRoot(QDir(webRoot).canonicalPath())
{
}

bool LocalWebServer::start(QString *errorMessage)
{
    if (m_server) {
        return true;
    }
    if (m_webRoot.isEmpty()) {
        if (errorMessage) {
            *errorMessage = tr("网页资源目录不存在，请确认已随程序复制 web/ 目录。");
        }
        return false;
    }

    const QString indexPath = QDir(m_webRoot).filePath(QStringLiteral("index.html"));
    if (!QFileInfo(indexPath).isFile()) {
        if (errorMessage) {
            *errorMessage = tr("未找到网页入口：%1").arg(QDir::toNativeSeparators(indexPath));
        }
        return false;
    }

    auto *server = new QTcpServer(this);
    connect(server, &QTcpServer::newConnection, this, &LocalWebServer::acceptConnections);
    if (!server->listen(QHostAddress::LocalHost, 0)) {
        if (errorMessage) {
            *errorMessage = tr("本地资源服务启动失败：%1").arg(server->errorString());
        }
        delete server;
        return false;
    }

    m_server = server;
    return true;
}

QUrl LocalWebServer::entryUrl() const
{
    if (!m_server || !m_server->isListening()) {
        return QUrl();
    }
    return QUrl(QStringLiteral("http://127.0.0.1:%1/index.html").arg(m_server->serverPort()));
}

void LocalWebServer::acceptConnections()
{
    while (m_server && m_server->hasPendingConnections()) {
        QTcpSocket *socket = m_server->nextPendingConnection();
        if (!socket) {
            break;
        }

        connect(socket, &QTcpSocket::readyRead, this, [this, socket]() {
            handleReadyRead(socket);
        });
        connect(socket, &QTcpSocket::disconnected, this, [this, socket]() {
            m_requestBuffers.remove(socket);
            socket->deleteLater();
        });
    }
}

void LocalWebServer::handleReadyRead(QTcpSocket *socket)
{
    QByteArray &buffer = m_requestBuffers[socket];
    buffer.append(socket->readAll());

    const int headerEnd = buffer.indexOf("\r\n\r\n");
    if (headerEnd < 0) {
        if (buffer.size() > kMaxRequestHeaderBytes) {
            m_requestBuffers.remove(socket);
            sendError(socket, 431, QByteArrayLiteral("Request headers are too large."));
        }
        return;
    }
    if (headerEnd > kMaxRequestHeaderBytes) {
        m_requestBuffers.remove(socket);
        sendError(socket, 431, QByteArrayLiteral("Request headers are too large."));
        return;
    }

    const QByteArray requestHead = buffer.left(headerEnd);
    m_requestBuffers.remove(socket);
    serveRequest(socket, requestHead);
}

void LocalWebServer::serveRequest(QTcpSocket *socket, const QByteArray &requestHead)
{
    const int lineEnd = requestHead.indexOf("\r\n");
    const QByteArray requestLine = lineEnd < 0 ? requestHead : requestHead.left(lineEnd);
    const QList<QByteArray> parts = requestLine.split(' ');
    if (parts.size() != 3) {
        sendError(socket, 400, QByteArrayLiteral("Malformed HTTP request."));
        return;
    }

    const QByteArray method = parts.at(0).toUpper();
    if (method != "GET" && method != "HEAD") {
        sendError(socket, 405, QByteArrayLiteral("Only GET and HEAD are supported."), true,
                  QByteArrayLiteral("Allow: GET, HEAD\r\n"));
        return;
    }
    const bool includeBody = method != "HEAD";

    QByteArray rawPath = parts.at(1);
    if (!rawPath.startsWith('/')) {
        sendError(socket, 400, QByteArrayLiteral("Only origin-form request targets are supported."),
                  includeBody);
        return;
    }
    const int queryIndex = rawPath.indexOf('?');
    if (queryIndex >= 0) {
        rawPath.truncate(queryIndex);
    }
    const int fragmentIndex = rawPath.indexOf('#');
    if (fragmentIndex >= 0) {
        rawPath.truncate(fragmentIndex);
    }
    if (rawPath.contains('\0') || rawPath.toLower().contains("%00")) {
        sendError(socket, 400, QByteArrayLiteral("Invalid request path."), includeBody);
        return;
    }

    const QString decodedPath = QUrl::fromPercentEncoding(rawPath);
    if (decodedPath.contains(QLatin1Char('\\'))) {
        sendError(socket, 400, QByteArrayLiteral("Invalid request path."), includeBody);
        return;
    }

    QString relativePath = decodedPath.mid(1);
    if (relativePath.isEmpty() || relativePath.endsWith(QLatin1Char('/'))) {
        relativePath += QStringLiteral("index.html");
    }
    const QStringList segments = relativePath.split(QLatin1Char('/'));
    for (const QString &segment : segments) {
        if (segment == QLatin1String(".") || segment == QLatin1String("..")) {
            sendError(socket, 400, QByteArrayLiteral("Invalid request path."), includeBody);
            return;
        }
    }

    const QString candidatePath = QDir(m_webRoot).absoluteFilePath(relativePath);
    QString canonicalPath = QFileInfo(candidatePath).canonicalFilePath();
    if (canonicalPath.isEmpty() || !isWithinDirectory(canonicalPath, m_webRoot)) {
        sendError(socket, 404, QByteArrayLiteral("Not Found"), includeBody);
        return;
    }

    QFileInfo fileInfo(canonicalPath);
    if (fileInfo.isDir()) {
        canonicalPath = QFileInfo(QDir(canonicalPath).filePath(QStringLiteral("index.html")))
                            .canonicalFilePath();
        if (canonicalPath.isEmpty() || !isWithinDirectory(canonicalPath, m_webRoot)) {
            sendError(socket, 404, QByteArrayLiteral("Not Found"), includeBody);
            return;
        }
        fileInfo.setFile(canonicalPath);
    }
    if (!fileInfo.isFile()) {
        sendError(socket, 404, QByteArrayLiteral("Not Found"), includeBody);
        return;
    }

    QFile file(canonicalPath);
    if (!file.open(QIODevice::ReadOnly)) {
        qWarning("Failed to open web asset: %s", file.errorString().toUtf8().constData());
        sendError(socket, 500, QByteArrayLiteral("Failed to read the requested file."), includeBody);
        return;
    }
    const QByteArray body = file.readAll();
    sendResponse(socket, 200, contentTypeFor(canonicalPath), body, includeBody);
}

void LocalWebServer::sendResponse(QTcpSocket *socket, int statusCode, const QByteArray &contentType,
                                  const QByteArray &body, bool includeBody,
                                  const QByteArray &extraHeaders)
{
    QByteArray response;
    response.reserve(body.size() + extraHeaders.size() + 192);
    response += "HTTP/1.1 ";
    response += QByteArray::number(statusCode);
    response += ' ';
    response += reasonPhrase(statusCode);
    response += "\r\n";
    response += "Content-Type: ";
    response += contentType;
    response += "\r\n";
    response += "Content-Length: ";
    response += QByteArray::number(body.size());
    response += "\r\n";
    response += "Cache-Control: no-cache\r\n";
    response += "Connection: close\r\n";
    response += extraHeaders;
    response += "\r\n";
    if (includeBody) {
        response += body;
    }

    socket->write(response);
    socket->disconnectFromHost();
}

void LocalWebServer::sendError(QTcpSocket *socket, int statusCode, const QByteArray &message,
                               bool includeBody, const QByteArray &extraHeaders)
{
    sendResponse(socket, statusCode, QByteArrayLiteral("text/plain; charset=utf-8"),
                 message + '\n', includeBody, extraHeaders);
}
