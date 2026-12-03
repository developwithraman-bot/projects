const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "../public/index.html"), "utf8");
const script = fs.readFileSync(path.join(__dirname, "../public/game.js"), "utf8");
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
for (const match of script.matchAll(/\$\(['"]([^'"]+)['"]\)/g)) {
  assert(ids.has(match[1]), "Missing game UI element: #" + match[1]);
}

class MockElement {
  constructor(id, dataset = {}) {
    this.id = id;
    this.dataset = dataset;
    this.textContent = "";
    this.innerHTML = "";
    this.style = {};
    this.handlers = {};
    this.classList = {
      values: new Set(),
      add: name => this.classList.values.add(name),
      remove: name => this.classList.values.delete(name),
      contains: name => this.classList.values.has(name),
      toggle: (name, force) => {
        const shouldAdd = force === undefined ? !this.classList.values.has(name) : force;
        if (shouldAdd) this.classList.values.add(name);
        else this.classList.values.delete(name);
        return shouldAdd;
      }
    };
  }
  addEventListener(type, callback) {
    (this.handlers[type] ||= []).push(callback);
  }
  fire(type, event = {}) {
    for (const callback of this.handlers[type] || []) {
      callback({ preventDefault() {}, pointerId: 1, ...event });
    }
  }
  setPointerCapture() {}
}

const elements = Object.fromEntries([...ids].map(id => [id, new MockElement(id)]));
const controls = ["leanBack", "leanForward", "hop", "brake", "throttle"].map(control => {
  const button = new MockElement("control-" + control, { control });
  return button;
});
const windowHandlers = {};
const documentHandlers = {};
const raf = [];
const noop = () => {};
const gradient = { addColorStop: noop };
const context = new Proxy({
  createLinearGradient: () => gradient,
  createRadialGradient: () => gradient,
  measureText: () => ({ width: 0 })
}, {
  get(target, property) {
    if (property in target) return target[property];
    return noop;
  },
  set(target, property, value) {
    target[property] = value;
    return true;
  }
});
elements.game.getContext = () => context;

const sandbox = {
  console,
  Math,
  JSON,
  Set,
  Map,
  Date,
  Number,
  String,
  Object,
  Array,
  Error,
  Promise,
  performance: { now: () => 1000 },
  innerWidth: 1280,
  innerHeight: 720,
  devicePixelRatio: 1,
  document: {
    hidden: false,
    getElementById: id => elements[id] || (elements[id] = new MockElement(id)),
    querySelectorAll: selector => selector === "[data-control]" ? controls : [],
    addEventListener: (type, callback) => (documentHandlers[type] ||= []).push(callback)
  },
  localStorage: {
    data: {},
    getItem(key) { return this.data[key] || null; },
    setItem(key, value) { this.data[key] = String(value); }
  },
  addEventListener: (type, callback) => (windowHandlers[type] ||= []).push(callback),
  requestAnimationFrame: callback => raf.push(callback),
  setTimeout: () => 1,
  clearTimeout: noop,
  confirm: () => true
};
sandbox.window = sandbox;
sandbox.fireWindow = (type, event) => (windowHandlers[type] || []).forEach(callback => callback({ preventDefault() {}, ...event }));
vm.runInNewContext(script, sandbox, { filename: "game.js" });

assert.equal(raf.length, 1, "Game loop should schedule its first animation frame");
elements["start-btn"].fire("click");
assert(elements["start-screen"].classList.contains("hidden"), "Start button should begin the race");

let now = 0;
function step(frames) {
  for (let i = 0; i < frames; i++) {
    const callback = raf.shift();
    assert(callback, "Animation frame should be queued");
    now += 1000 / 60;
    callback(now);
  }
}
sandbox.fireWindow("keydown", { key: "w" });
step(100);
const accelerated = Number(elements.speed.textContent);
assert(accelerated > 20, "W should accelerate the bike");
step(205);
assert.equal(elements.position.textContent, "1ST", "Sustained throttle should let the player overtake the rival");
sandbox.fireWindow("keyup", { key: "w" });
elements["start-btn"].fire("click");
sandbox.fireWindow("keydown", { key: "s" });
step(40);
const braked = Number(elements.speed.textContent);
assert(braked < accelerated, "S should reduce speed");
sandbox.fireWindow("keyup", { key: "s" });

const gasButton = controls.find(button => button.dataset.control === "throttle");
gasButton.fire("pointerdown");
assert(gasButton.classList.contains("is-pressed"), "Mobile GAS should show its pressed state");
step(45);
assert(Number(elements.speed.textContent) > braked, "Mobile GAS button should accelerate the bike");
gasButton.fire("pointerup");
assert(!gasButton.classList.contains("is-pressed"), "Mobile GAS should release cleanly");

const brakeButton = controls.find(button => button.dataset.control === "brake");
brakeButton.fire("pointerdown");
step(25);
assert(Number(elements.speed.textContent) < 150, "Mobile BRAKE button should slow the bike");
brakeButton.fire("pointerup");

const hopButton = controls.find(button => button.dataset.control === "hop");
hopButton.fire("pointerdown");
assert(hopButton.classList.contains("is-pressed"), "Mobile HOP should register a press");
step(2);
hopButton.fire("pointerup");
assert(!hopButton.classList.contains("is-pressed"), "Mobile HOP should release cleanly");

const leanButton = controls.find(button => button.dataset.control === "leanBack");
leanButton.fire("pointerdown");
assert(leanButton.classList.contains("is-pressed"), "Mobile lean should register a press");
leanButton.fire("pointerup");
assert(!leanButton.classList.contains("is-pressed"), "Mobile lean should release cleanly");
assert(!sandbox.localStorage.getItem("unused"), "Local storage mock should remain usable");

sandbox.fireWindow("keydown", { key: "p" });
assert(!elements["pause-screen"].classList.contains("hidden"), "P should open the pause screen");
sandbox.fireWindow("keydown", { key: "p" });
assert(elements["pause-screen"].classList.contains("hidden"), "P should resume the race");

console.log("EMBERFALL smoke test passed: UI IDs, start, keyboard throttle/brake, mobile throttle, pause/resume.");
