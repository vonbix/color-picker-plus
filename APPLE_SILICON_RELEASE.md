# Apple Silicon ARM64 — release notes

**Published pre-release:** [`v1.3.1-arm64.1`](https://github.com/vonbix/color-picker-plus/releases/tag/v1.3.1-arm64.1) (community build label; not the upstream bundle version)

## Download asset

**[Download ColorPickerPlus-ARM64-macOS26.zip](https://github.com/vonbix/color-picker-plus/releases/download/v1.3.1-arm64.1/ColorPickerPlus-ARM64-macOS26.zip)** — a macOS `.colorPicker` bundle compiled for native ARM64.

SHA-256:
```
ba39c538b5bde220132bc22a9347cf639f8a93ffa8deef7b60672cfe1809b55b
```

## Tested compatibility
- Apple M1 Mac
- macOS Tahoe 26
- Adobe Photoshop 2024 (25.4) using Photoshop → Settings → General → Color Picker → Apple

This is a community-compiled Debug build of the unchanged upstream Swift project. It was reported working locally. It is not signed/notarized as a consumer distribution and has not been verified on other macOS releases or hardware.

## Installation

1. Download and unzip `ColorPickerPlus-ARM64-macOS26.zip`.
2. Quit Photoshop or any application showing the Apple Colors panel.
3. In Finder, choose Go → Go to Folder and enter `~/Library/ColorPickers/` (create the folder if missing).
4. Back up any older `Color Picker Plus.colorPicker` extension outside the folder.
5. Copy the unzipped `Color Picker Plus.colorPicker` bundle into `~/Library/ColorPickers/`.
6. Reopen Photoshop; set Color Picker to Apple in Settings → General.
7. Choose Color Picker Plus from the Apple Colors panel.

Do not disable macOS security protections to force the bundle to load. If it fails on another setup, build directly from source.

## Verify the download

```bash
shasum -a 256 ~/Downloads/ColorPickerPlus-ARM64-macOS26.zip
```

Compare with the SHA-256 above.

## Credits and license

**Original developer:** **[Viktor Strate](https://github.com/viktorstrate)** — creator and original author of [Color Picker Plus](https://github.com/viktorstrate/color-picker-plus).

**Apple Silicon edition:** **[Von Bixby Romo (@vonbix)](https://github.com/vonbix)** — built the native ARM64 bundle from the original Xcode project, tested it on Apple M1/macOS Tahoe 26 with Photoshop 2024 (25.4), packaged the ZIP, and published the community build and documentation.

No changes to the original Swift implementation are claimed. This is an independent community release, not an official release from the original developer. Source code and history are preserved in this fork under the original GNU GPL v3; redistribution is subject to the GPL-3.0 license.
