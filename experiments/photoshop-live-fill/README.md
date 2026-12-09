# Live Shape Fill — experimental Photoshop UXP panel

**Status: untested prototype, not part of the released ARM64 macOS Color Picker Plus bundle.**

## Why a separate panel?

The original Color Picker Plus is an `NSColorPicker` extension hosted by the Apple Colors panel. Photoshop 25.4 applies both the built-in Apple picker and Color Picker Plus selections to shapes **only after OK**. This is Photoshop's modal color dialog behavior, not a missing switch inside the extension. Setting `NSColorPanel.isContinuous` cannot force Photoshop to update that modal dialog's target shape.

This experimental plugin bypasses the modal dialog and directly writes a new RGB fill color to the **currently selected solid-color vector shape/content layer** through Photoshop's UXP `batchPlay` API. The three RGB sliders provide a preliminary live-canvas workflow.

## Testing on Photoshop 25.4

1. Keep the original `.colorPicker` extension installed; this UXP panel is independent.
2. Install/open the **Adobe UXP Developer Tool** if available for your Photoshop installation.
3. Use **Add Plugin** and select this folder's `manifest.json`; load the plugin.
4. Create a test Photoshop document with a simple vector rectangle. Select **one** shape layer.
5. Open **Plugins → Live Shape Fill (Experimental)**.
6. Move the R, G, B sliders and watch whether the shape updates without opening a Photoshop color dialog.
7. Use Undo to revert any test changes. Test on a throwaway file, not production art.

## Limitations

- **Untested** on the user's particular modified Photoshop 25.4 installation; UXP Developer Tool may not be available or able to load plugins.
- Supports only selected solid-color shape/content layers in the initial experiment. It does **not** edit layer-style Stroke/Color Overlay/Drop Shadow, regular text colors, or gradient fills.
- Not the original color wheel UI: it uses RGB sliders as a proof of concept.
- No transaction-level Cancel/rollback or coalesced Photoshop history entry; sliders may add many Undo states.
- Do not publish this as a production-ready feature until tested. The **v1.3.1-arm64.1** release remains unchanged.

## Developer notes

Adobe documents Photoshop UXP `executeAsModal` and `batchPlay`; the `contentLayer` + `solidColorLayer` action descriptor has been demonstrated in Adobe's developer community. The code uses Photoshop's action-descriptor key `grain` (Photoshop's historical green-channel spelling).

- https://developer.adobe.com/photoshop/uxp/2022/ps-reference/media/executeasmodal/
- https://developer.adobe.com/photoshop/uxp/ps_reference/media/batchplay/
- https://forums.creativeclouddeveloper.com/t/uxp-get-user-adjustments-from-displayed-dialog/2372
