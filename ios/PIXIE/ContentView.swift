import SwiftUI
import WebKit
import UIKit

struct ContentView: View {
    @StateObject private var bridge = NativeBridge()

    var body: some View {
        ZStack {
            PIXIEWKWebView(bridge: bridge)
                .ignoresSafeArea()
        }
        .onOpenURL { url in
            bridge.handle(url: url)
        }
    }
}

struct PIXIEWKWebView: UIViewRepresentable {
    let bridge: NativeBridge

    func makeCoordinator() -> Coordinator { Coordinator(bridge: bridge) }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.defaultWebpagePreferences.allowsContentJavaScript = true
        configuration.userContentController.add(context.coordinator, name: "pixieNative")
        configuration.userContentController.addScriptMessageHandler(context.coordinator, contentWorld: .page, name: "pixieScoreFiles")

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = true

        if let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web") {
            webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        } else {
            let html = "<main style=\"font:17px monospace;padding:2rem\"><h1>PIXIE</h1><p>WEB BUNDLE NOT INCLUDED</p></main>"
            webView.loadHTMLString(html, baseURL: nil)
        }
        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler, WKScriptMessageHandlerWithReply {
        private let scoreFiles = ScoreFilesAdapter()
        let bridge: NativeBridge
        init(bridge: NativeBridge) { self.bridge = bridge }

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.name == "pixieNative", message.frameInfo.isMainFrame, isLocalIndex(message) else { return }
            bridge.receive(message.body)
        }

        // Never expose native Files to remote pages or embedded frames.
        private func isLocalIndex(_ message: WKScriptMessage) -> Bool {
            guard message.frameInfo.isMainFrame,
                  let expected = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web"),
                  let top = message.webView?.url, top.isFileURL,
                  let frame = message.frameInfo.request.url, frame.isFileURL else { return false }
            let path = expected.standardizedFileURL.path
            return top.standardizedFileURL.path == path && frame.standardizedFileURL.path == path
        }

        func userContentController(_ userContentController: WKUserContentController,
                                   didReceive message: WKScriptMessage,
                                   replyHandler: @escaping (Any?, String?) -> Void) {
            guard message.name == "pixieScoreFiles", isLocalIndex(message),
                  var presenter = message.webView?.window?.rootViewController else {
                replyHandler(nil, "Native score access is permitted only from bundled My Studio."); return
            }
            while let presented = presenter.presentedViewController { presenter = presented }
            scoreFiles.request(message.body, from: presenter, reply: replyHandler)
        }
    }
}

final class NativeBridge: ObservableObject {
    @Published private(set) var capabilities: [NativeCapability: CapabilityState] = {
        Dictionary(uniqueKeysWithValues: NativeCapability.allCases.map { ($0, .notConfigured) })
    }()

    func receive(_ body: Any) {
        // Native bridge boundary only. No capability is marked connected here.
        // Add a real adapter only when the corresponding Apple permission and API are configured.
        // Intentionally do not log message bodies (may contain private source data).
    }

    func handle(url: URL) {
        // No automatic URL handling or logging in the scaffold.
    }
}

enum NativeCapability: String, CaseIterable, Identifiable {
    case appleMusic = "Apple Music"
    case systemMedia = "System media / Lock Screen"
    case backgroundAudio = "Background audio"
    case microphone = "Microphone"
    case camera = "Camera"
    case photos = "Photos"
    case files = "Files"
    case shareSheet = "Share Sheet"
    case haptics = "Haptics"
    case notifications = "Notifications"
    case bluetooth = "Bluetooth / external audio"
    case airPlay = "AirPlay"
    case siri = "Siri / App Intents"
    case signInWithApple = "Sign in with Apple"

    var id: String { rawValue }
}

enum CapabilityState: String {
    case notConfigured = "NOT CONFIGURED"
    case readyForLocalTesting = "READY FOR LOCAL TESTING"
}
