/* Experimental Photoshop UXP direct shape recoloring prototype.
   Original Color Picker Plus macOS extension remains unchanged.
   This writes to the selected solid-color content layer, not to NSColorPanel. */
const { app, action, core } = require("photoshop");
const sliders = ["r", "g", "b"].map(id => document.getElementById(id));
const status = document.getElementById("status");
const swatch = document.getElementById("swatch");
let running = false;
let pending = null;

function currentRGB() {
  const [red, green, blue] = sliders.map(input => Number(input.value));
  return { red, green, blue };
}
function paintUI(rgb) {
  const { red, green, blue } = rgb;
  swatch.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
  ["r", "g", "b"].forEach((key, i) => {
    document.getElementById(key + "v").textContent = sliders[i].value;
  });
}

async function applyToSelectedShape(rgb) {
  if (!app.activeDocument || app.activeDocument.activeLayers.length !== 1) {
    throw new Error("Select exactly one vector shape/solid-fill layer.");
  }
  await core.executeAsModal(async () => {
    await action.batchPlay([{
      _obj: "set",
      _target: [{ _ref: "contentLayer", _enum: "ordinal", _value: "targetEnum" }],
      to: {
        _obj: "solidColorLayer",
        color: { _obj: "RGBColor", red: rgb.red, grain: rgb.green, blue: rgb.blue }
      },
      _options: { dialogOptions: "dontDisplay" }
    }], {});
  }, { commandName: "Preview shape fill color" });
}

async function drain() {
  if (running) return;
  running = true;
  while (pending) {
    const rgb = pending;
    pending = null;
    try {
      await applyToSelectedShape(rgb);
      status.textContent = "Applied RGB " + [rgb.red, rgb.green, rgb.blue].join(", ");
    } catch (err) {
      status.textContent = "Not applied: " + (err.message || String(err));
      pending = null;
    }
  }
  running = false;
}

sliders.forEach(input => input.addEventListener("input", () => {
  const rgb = currentRGB();
  paintUI(rgb);
  pending = rgb; // coalesce slider changes while Photoshop is busy
  drain();
}));
paintUI(currentRGB());
