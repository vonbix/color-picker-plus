# Color Picker Plus — Apple Silicon build notes

> An extension for the macOS Colors panel inspired by Adobe Photoshop's color picker.

**This repository is a fork of [viktorstrate/color-picker-plus](https://github.com/viktorstrate/color-picker-plus), created by Viktor Strate.** The original source code and history are retained. The project is licensed under the [GNU General Public License v3.0](LICENSE). This fork documents a successful native Apple Silicon build; it is not an official upstream release.

<p align="center">
  <img width="720" alt="Original Color Picker Plus screenshot" src="https://user-images.githubusercontent.com/4233458/41491162-cc3cc48a-70f7-11e8-8796-862d81a33538.png">
</p>

## Apple Silicon compatibility

**Community test, December 2026:**
- Hardware: Apple M1
- macOS: Tahoe 26
- Host application: Adobe Photoshop 2024 (25.4), native Apple Silicon
- Build tool: Xcode installed on macOS 26
- Result: the `.colorPicker` extension built successfully as **arm64**, appeared in the Apple Colors panel, and worked in Photoshop.

This is one successful local test, **not** a guarantee that the extension works on every Apple Silicon Mac, macOS version, or host application. The older upstream v1.3.1 DMG contained an Intel-only `x86_64` bundle. The native ARM64 ZIP is available as a [GitHub release download](https://github.com/vonbix/color-picker-plus/releases/download/v1.3.1-arm64.1/ColorPickerPlus-ARM64-macOS26.zip). See [APPLE_SILICON_RELEASE.md](APPLE_SILICON_RELEASE.md) for instructions and the SHA-256 checksum.

## ARM64 download and packaging

**[Download ColorPickerPlus-ARM64-macOS26.zip](https://github.com/vonbix/color-picker-plus/releases/download/v1.3.1-arm64.1/ColorPickerPlus-ARM64-macOS26.zip)** from the [community ARM64 pre-release](https://github.com/vonbix/color-picker-plus/releases/tag/v1.3.1-arm64.1). See [release notes and installation instructions](APPLE_SILICON_RELEASE.md), including the SHA-256 checksum. Do not confuse this community ARM64 ZIP with the older upstream Intel DMG.

## Build from source on an Apple Silicon Mac

1. Install Xcode and clone this repository:

   ```bash
   git clone https://github.com/vonbix/color-picker-plus.git
   cd color-picker-plus
   open "Color Picker Plus.xcodeproj"
   ```

2. In Xcode select the **Color Picker Plus** target → **Build Settings**. Verify:
   - **Architectures:** Standard Architectures (Apple Silicon, Intel)
   - **Base SDK:** macOS
   - **Supported Platforms:** macOS
   - **Build Active Architecture Only:** Yes for Debug

3. Set the build destination to **My Mac** and run **Product → Build** (`⌘B`).

4. In **Product → Show Build Folder in Finder**, locate `Build/Products/Debug/Color Picker Plus.colorPicker`. Verify its binary architecture:

   ```bash
   file "/path/to/Color Picker Plus.colorPicker/Contents/MacOS/Color Picker Plus"
   ```

   The successful test reported `Mach-O 64-bit bundle arm64`. A universal binary containing arm64 should also be suitable.

## Install the locally built extension

1. Quit Photoshop or any other app using the Colors panel.
2. In Finder, open **Go → Go to Folder** and enter `~/Library/ColorPickers/`. Create the folder if needed.
3. **Back up any existing** `Color Picker Plus.colorPicker` bundle somewhere outside that folder.
4. Copy the **newly built** `Color Picker Plus.colorPicker` bundle into `~/Library/ColorPickers/`.
5. Reopen Photoshop and set **Photoshop → Settings → General → Color Picker → Apple**.
6. Open a shape-fill or layer-style color control and choose Color Picker Plus in the Apple Colors panel.

If it does not appear, first verify that you installed the new ARM64 build rather than the old Intel DMG bundle. Compatibility may vary across macOS releases.

## Original features

The upstream project supports multiple color picker modes and copying colors in different formats.

<p align="center">
  <img width="720" alt="Original Color Picker Plus modes" src="https://user-images.githubusercontent.com/4233458/41501875-cf58b51a-71ac-11e8-8070-68872d639dcc.png">
</p>

<img width="200" alt="Original Color Picker Plus color formats" src="https://user-images.githubusercontent.com/4233458/41822805-dce39a7a-77f5-11e8-8bad-a09a406d7bb3.png">

## Credits and license

**Original developer:** **[Viktor Strate](https://github.com/viktorstrate)** — creator and original author of Color Picker Plus. See the [original project](https://github.com/viktorstrate/color-picker-plus) for upstream source and releases.

**Apple Silicon edition:** **[Von Bixby Romo (@vonbix)](https://github.com/vonbix)** — compiled the original project as a native ARM64 extension, verified it on an Apple M1 Mac with macOS Tahoe 26 and Photoshop 2024 (25.4), packaged the working build for download, and published this community release and installation documentation.

The original Swift implementation is unchanged; this contribution is an Apple Silicon build, compatibility test, packaging, and documentation, **not** authorship of the original application.

This fork retains the original [GPL-3.0 license](LICENSE). Redistribution of binaries must comply with the GPL, including providing corresponding source and preserving required notices.
