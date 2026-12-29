import Foundation
import UIKit
import UniformTypeIdentifiers
import WebKit

/// Development-only, user-initiated import/export of one bounded XML document.
/// No persistence, network, raw paths, unrestricted file access or share sheet.
final class ScoreFilesAdapter: NSObject, UIDocumentPickerDelegate {
    private static let limit = 256_000
    private var completion: ((Any?, String?) -> Void)?
    private var mode: String?
    private var exportDirectory: URL?
    private weak var picker: UIDocumentPickerViewController?

    func request(_ body: Any, from presenter: UIViewController, reply: @escaping (Any?, String?) -> Void) {
        guard completion == nil else { reply(nil, "A Files operation is already open."); return }
        guard let request = body as? [String: Any],
              let version = request["version"] as? Int, version == 1,
              let action = request["action"] as? String,
              ["open", "save"].contains(action) else { reply(nil, "Unsupported score request."); return }
        guard let window = presenter.viewIfLoaded?.window, window.isKeyWindow,
              presenter.presentedViewController == nil else { reply(nil, "Files picker not available right now."); return }
        let controller: UIDocumentPickerViewController
        if action == "open" {
            guard Set(request.keys) == Set(["version", "action"]) else { reply(nil, "Unexpected import parameters."); return }
            let musicXML = UTType(filenameExtension: "musicxml", conformingTo: .xml) ?? .xml
            controller = UIDocumentPickerViewController(forOpeningContentTypes: [musicXML, .xml], asCopy: true)
        } else {
            guard Set(request.keys) == Set(["version", "action", "xml"]),
                  let xml = request["xml"] as? String,
                  Self.isBoundedScore(xml) else { reply(nil, "Only a bounded plain MusicXML score is permitted."); return }
            do {
                let folder = FileManager.default.temporaryDirectory
                    .appendingPathComponent("pixie-score-" + UUID().uuidString, isDirectory: true)
                try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: false)
                exportDirectory = folder
                let destination = folder.appendingPathComponent("revised-melody.musicxml")
                try Data(xml.utf8).write(to: destination, options: [.atomic, .completeFileProtection])
                controller = UIDocumentPickerViewController(forExporting: [destination], asCopy: true)
            } catch {
                cleanup()
                reply(nil, "Could not stage the revised score."); return
            }
        }
        completion = reply
        mode = action
        picker = controller
        controller.delegate = self
        controller.allowsMultipleSelection = false
        presenter.present(controller, animated: true)
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        guard controller === picker else { return }
        finish(["status": "cancelled"])
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard controller === picker, let action = mode else { return }
        guard urls.count == 1, let url = urls.first else { finish(["status": "error", "message": "Select one document."]); return }
        if action == "save" { finish(["status": "ok"]); return }
        let scoped = url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }
        guard ["musicxml", "xml"].contains(url.pathExtension.lowercased()) else {
            finish(["status": "error", "message": "Choose an uncompressed MusicXML file."]); return
        }
        do {
            let stream = try FileHandle(forReadingFrom: url)
            defer { try? stream.close() }
            let bytes = try stream.read(upToCount: Self.limit + 1) ?? Data()
            guard bytes.count <= Self.limit, let xml = String(data: bytes, encoding: .utf8), Self.isBoundedScore(xml) else {
                finish(["status": "error", "message": "Use short UTF-8 MusicXML without external declarations."]); return
            }
            finish(["status": "ok", "xml": xml])
        } catch { finish(["status": "error", "message": "Unable to read the selected score."]) }
    }

    private static func isBoundedScore(_ xml: String) -> Bool {
        let upper = xml.uppercased()
        return xml.utf8.count <= limit && upper.contains("<SCORE-PARTWISE") &&
            !upper.contains("<!DOCTYPE") && !upper.contains("<!ENTITY")
    }

    private func cleanup() {
        if let folder = exportDirectory { try? FileManager.default.removeItem(at: folder) }
        exportDirectory = nil
    }

    private func finish(_ result: [String: Any]) {
        let reply = completion
        completion = nil
        mode = nil
        picker = nil
        cleanup()
        reply?(result, nil)
    }
}
