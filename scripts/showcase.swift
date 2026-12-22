import CoreGraphics
import CryptoKit
import Foundation
import ImageIO
import TabularData
import UniformTypeIdentifiers

// Only the display fields and rendered pixels leave the review manifest.
struct Plate: Codable {
    let kind: String
    let pages: [Int]
    let title: String
    let issuer: String?
    let caption: String?
    let cover: Int?
    let featured: Int?
    let rotation: Int?
    var details: Int?
}

struct Batch: Decodable {
    let file: String?
    let sha256: String?
    let photos: [Photo]?
    let windows: String?
    let code: String
    let label: String
    let plates: [Plate]
}

struct Photo: Decodable {
    let file: String
    let sha256: String
}

struct Section: Encodable {
    let code: String
    let label: String
    let plates: [Plate]
}

struct Tray: Decodable {
    let page: Int
    let size: [Int]
    let centers: [[Int]]
}

struct Observation: Encodable {
    let position: String
    let kind: String
    let seen: Int
    let issuer: String
    let title: String
    let caption: String
    let views: [String]
}

struct BuildError: Error, CustomStringConvertible {
    let description: String
    init(_ message: String) { description = message }
}

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath).resolvingSymlinksInPath()
let review = root.appendingPathComponent("coinvault/review")
let inbox = root.appendingPathComponent("coinvault/photos/inbox")
let site = root.appendingPathComponent("coinvault/output/showcase")
let images = site.appendingPathComponent("plates")

func localFile(_ folder: URL, _ name: String) throws -> URL {
    let url = folder.appendingPathComponent(name)
    guard !name.isEmpty, !name.contains("/"), name != ".", name != "..",
          url.resolvingSymlinksInPath().deletingLastPathComponent().path == folder.path else {
        throw BuildError("Expected a local file in \(folder.lastPathComponent): \(name)")
    }
    return url
}

func bitmap(_ width: Int, _ height: Int) throws -> CGContext {
    guard width > 0, height > 0,
          let context = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8,
                                  bytesPerRow: 0, space: CGColorSpaceCreateDeviceRGB(),
                                  bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue) else {
        throw BuildError("Cannot allocate \(width) by \(height) image")
    }
    context.interpolationQuality = .high
    return context
}

func render(_ page: CGPDFPage, longSide: Int) throws -> CGImage {
    let bounds = page.getBoxRect(.cropBox)
    guard bounds.width > 0, bounds.height > 0 else { throw BuildError("Empty PDF page") }
    let rotated = page.rotationAngle % 180 != 0
    let factor = CGFloat(longSide) / max(bounds.width, bounds.height)
    let width = Int(((rotated ? bounds.height : bounds.width) * factor).rounded())
    let height = Int(((rotated ? bounds.width : bounds.height) * factor).rounded())
    let context = try bitmap(width, height)
    let frame = CGRect(x: 0, y: 0, width: width, height: height)
    context.setFillColor(gray: 1, alpha: 1)
    context.fill(frame)
    // Quartz's page transform alone caps scaling at the PDF's size in points.
    context.scaleBy(x: factor, y: factor)
    let target = CGRect(x: 0, y: 0, width: CGFloat(width) / factor, height: CGFloat(height) / factor)
    context.concatenate(page.getDrawingTransform(.cropBox, rect: target, rotate: 0, preserveAspectRatio: true))
    context.drawPDFPage(page)
    guard let image = context.makeImage() else { throw BuildError("Cannot render PDF page") }
    return image
}

func save(_ image: CGImage, _ name: String) throws {
    let data = NSMutableData()
    guard let destination = CGImageDestinationCreateWithData(data, UTType.jpeg.identifier as CFString, 1, nil)
    else { throw BuildError("Cannot initialise JPEG encoder") }
    CGImageDestinationAddImage(destination, image, [kCGImageDestinationLossyCompressionQuality: 0.93] as CFDictionary)
    guard CGImageDestinationFinalize(destination) else { throw BuildError("Could not encode \(name)") }
    try (data as Data).write(to: images.appendingPathComponent("\(name).jpg"), options: .atomic)
}

func details(_ image: CGImage, tray: Tray, name: String) throws {
    guard tray.size.count == 2, let w = tray.size.first, let h = tray.size.last, w > 0, h > 0,
          abs(CGFloat(image.width) * CGFloat(h) / CGFloat(image.height) - CGFloat(w)) <= 2 else {
        throw BuildError("Tray grid does not match \(name)")
    }
    let scale = CGFloat(max(image.width, image.height)) / CGFloat(max(w, h))
    for (index, circle) in tray.centers.enumerated() {
        guard circle.count == 3, (0..<w).contains(circle[0]), (0..<h).contains(circle[1]),
              (1...min(w, h) / 2).contains(circle[2]) else {
            throw BuildError("Invalid window \(index + 1) on \(name)")
        }
        let x = CGFloat(circle[0]) * CGFloat(image.width) / CGFloat(w)
        let y = CGFloat(circle[1]) * CGFloat(image.height) / CGFloat(h)
        let radius = (CGFloat(circle[2]) + 2) * scale
        let rect = CGRect(x: x - radius, y: y - radius, width: radius * 2, height: radius * 2)
        guard let crop = image.cropping(to: rect.integral) else {
            throw BuildError("Could not crop \(name) detail \(index + 1)")
        }
        try save(crop, "\(name)-detail-\(index + 1)")
    }
}

func photo(_ source: Photo, _ name: String) throws {
    let data = try Data(contentsOf: localFile(inbox, source.file))
    let hash = SHA256.hash(data: data).map { String(format: "%02x", $0) }.joined()
    guard hash == source.sha256 else { throw BuildError("Source changed; review \(source.file) before rebuilding") }
    guard let provider = CGDataProvider(data: data as CFData),
          let decoder = CGImageSourceCreateWithDataProvider(provider, nil),
          CGImageSourceGetCount(decoder) == 1,
          let type = CGImageSourceGetType(decoder),
          type as String == UTType.jpeg.identifier else {
        throw BuildError("Expected one JPEG image in \(source.file)")
    }
    for (longSide, suffix) in [(2560, ""), (640, "-thumb")] {
        let options = [kCGImageSourceThumbnailMaxPixelSize: longSide,
                       kCGImageSourceCreateThumbnailFromImageAlways: true,
                       kCGImageSourceCreateThumbnailWithTransform: true] as CFDictionary
        guard let image = CGImageSourceCreateThumbnailAtIndex(decoder, 0, options) else {
            throw BuildError("Cannot render \(source.file)")
        }
        try save(image, "\(name)\(suffix)")
    }
}

func build(_ batch: Batch, from folder: URL) throws -> Section {
    let pdf: CGPDFDocument?
    if let photos = batch.photos {
        guard batch.file == nil, batch.sha256 == nil, batch.windows == nil, !photos.isEmpty,
              Set(photos.map(\.file)).count == photos.count else {
            throw BuildError("Expected distinct JPEGs without PDF fields in \(batch.code)")
        }
        pdf = nil
    } else {
        guard let file = batch.file, let sha256 = batch.sha256 else { throw BuildError("Missing PDF in \(batch.code)") }
        let source = try Data(contentsOf: localFile(folder, file))
        let hash = SHA256.hash(data: source).map { String(format: "%02x", $0) }.joined()
        guard hash == sha256 else { throw BuildError("Source changed; review \(batch.code) before rebuilding") }
        guard let provider = CGDataProvider(data: source as CFData), let document = CGPDFDocument(provider),
              document.isUnlocked, document.numberOfPages > 0 else { throw BuildError("Cannot open \(batch.code)") }
        pdf = document
    }
    let pages = batch.plates.flatMap(\.pages)
    let count = pdf?.numberOfPages ?? batch.photos?.count ?? 0
    guard pages.sorted() == Array(1...count) else {
        throw BuildError("Missing or repeated page reference in \(batch.code)")
    }
    var trays: [Tray] = []
    if let name = batch.windows {
        trays = try JSONDecoder().decode([Tray].self, from: Data(contentsOf: localFile(review, name)))
        guard Set(trays.map(\.page)).count == trays.count, trays.allSatisfy({ pages.contains($0.page) }) else {
            throw BuildError("Check tray page references in \(name)")
        }
    }
    var plates = batch.plates
    for i in plates.indices {
        let plate = plates[i]
        guard (1...2).contains(plate.pages.count), let first = plate.pages.first else {
            throw BuildError("Expected one scan or two views for \(plate.title)")
        }
        let tray = trays.first { $0.page == first }
        if let tray {
            guard plate.pages.count == 1, let cover = plate.cover, tray.centers.indices.contains(cover - 1)
            else { throw BuildError("Missing or invalid cover detail for \(plate.title)") }
        } else if plate.cover != nil {
            throw BuildError("Missing tray windows for \(plate.title)")
        }
        plates[i].details = tray?.centers.count ?? 0
        for number in plate.pages {
            try autoreleasepool {
                let name = "\(batch.code)-\(number)"
                if let pdf {
                    guard let page = pdf.page(at: number) else {
                        throw BuildError("Cannot read \(batch.code) page \(number)")
                    }
                    let image = try render(page, longSide: 2560)
                    try save(image, name)
                    if let tray {
                        try details(image, tray: tray, name: name)
                    } else if number == first {
                        try save(render(page, longSide: 640), "\(name)-thumb")
                    }
                } else if let photos = batch.photos {
                    try photo(photos[number - 1], name)
                }
            }
        }
    }
    print("\(batch.label): \(pages.count) \(pdf == nil ? "photographs" : "pages"), \(plates.count) plates")
    return Section(code: batch.code, label: batch.label, plates: plates)
}

func observations(in sections: [Section]) throws -> [Observation] {
    let file = try localFile(review, "photo-register.csv")
    guard FileManager.default.fileExists(atPath: file.path) else { return [] }

    var sources = [String: String]()
    for section in sections {
        for plate in section.plates {
            for page in plate.pages {
                let name = "\(section.code)-\(page)"
                if let count = plate.details, count > 0 {
                    for n in 1...count { sources["\(name)-detail-\(n)"] = plate.kind }
                } else {
                    sources[name] = plate.kind
                }
            }
        }
    }
    let columns = ["position", "kind", "seen", "issuer", "denomination", "year", "status", "observation", "views"]
    let types = Dictionary(uniqueKeysWithValues: columns.map { ($0, CSVType.string) })
    let table = try DataFrame(contentsOfCSVFile: file, columns: columns, types: types)
    var positions = Set<String>()
    var remaining = Set(sources.keys)
    var entries = [Observation]()
    for (i, row) in table.rows.enumerated() {
        guard let position = row["position", String.self], positions.insert(position).inserted,
              let kind = row["kind", String.self], let issuer = row["issuer", String.self],
              let quantity = row["seen", String.self], let seen = Int(quantity), seen > 0,
              let status = row["status", String.self], let note = row["observation", String.self],
              let views = row["views", String.self]?.split(separator: " ").map(String.init), !views.isEmpty
        else { throw BuildError("Invalid or duplicate photo position on register line \(i + 2)") }
        for view in views {
            // Full-page group photos may provide context for several different positions.
            guard sources[view] == kind, remaining.remove(view) != nil || !view.contains("-detail-")
            else { throw BuildError("Unknown, mismatched or reused close-up at \(position): \(view)") }
        }
        let value = row["denomination", String.self] ?? "Value unclear"
        let title = [value, row["year", String.self]].compactMap { $0 }.joined(separator: " · ")
        entries.append(Observation(position: position, kind: kind, seen: seen, issuer: issuer,
                                   title: title, caption: "\(status) · \(note)", views: views))
    }
    if let missing = remaining.sorted().first {
        throw BuildError("Photo register is missing \(remaining.count) views, starting with \(missing)")
    }
    return entries
}

func run() throws {
    guard CommandLine.arguments.count == 2 else {
        throw BuildError("From the project root: swift scripts/showcase.swift <folder containing reviewed PDFs>")
    }
    let folder = URL(fileURLWithPath: CommandLine.arguments[1]).resolvingSymlinksInPath()
    let manifest = try Data(contentsOf: review.appendingPathComponent("scans.json"))
    let batches = try JSONDecoder().decode([Batch].self, from: manifest)
    guard !batches.isEmpty, Set(batches.map(\.code)).count == batches.count,
          batches.allSatisfy({ $0.code.range(of: "^[a-z][a-z0-9-]*$", options: .regularExpression) != nil })
    else { throw BuildError("Expected unique lowercase batch codes") }
    guard images.resolvingSymlinksInPath().path == images.path else {
        throw BuildError("The private preview path must not be a symbolic link")
    }
    try FileManager.default.createDirectory(at: images, withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])
    let sections = try batches.map { try build($0, from: folder) }
    let encoder = JSONEncoder()
    encoder.outputFormatting = [.sortedKeys]
    var js = Data("const batches = ".utf8)
    js.append(try encoder.encode(sections))
    js.append(Data(";\nconst observations = ".utf8))
    js.append(try encoder.encode(observations(in: sections)))
    let hasMarkets = FileManager.default.fileExists(atPath: root.appendingPathComponent("coinvault/output/markets.html").path)
    js.append(Data(";\nconst hasMarkets = \(hasMarkets);\n".utf8))
    try js.write(to: site.appendingPathComponent("plates.js"), options: .atomic)
    for file in ["mark.svg", "engraving.svg", "gallery.css"] {
        let bytes = try Data(contentsOf: root.appendingPathComponent("docs/\(file)"))
        try bytes.write(to: site.appendingPathComponent(file), options: .atomic)
    }
    let template = try Data(contentsOf: root.appendingPathComponent("scripts/showcase.html"))
    try template.write(to: site.appendingPathComponent("index.html"), options: .atomic)
    print("Private preview: \(site.path)/index.html")
}

do {
    try run()
} catch {
    FileHandle.standardError.write(Data("Showcase build failed: \(error)\n".utf8))
    exit(1)
}
