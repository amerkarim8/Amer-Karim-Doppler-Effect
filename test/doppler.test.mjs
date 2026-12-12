import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const D = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("a source coming towards the listener sounds higher", () => {
  const r = D.heard({ frequency: 500, sourceSpeed: 34.3 });
  close(r.frequency, 500 * 343 / (343 - 34.3), 1e-12);
  close(r.frequency, 555.5556, 1e-4);
  assert.equal(r.higher, true);
});

test("a source going away sounds lower", () => {
  const r = D.heard({ frequency: 500, sourceSpeed: 34.3, sourceTowardListener: false });
  close(r.frequency, 500 * 343 / (343 + 34.3), 1e-12);
  close(r.frequency, 454.5455, 1e-4);
  assert.equal(r.higher, false);
});

test("a listener moving changes the other side of the fraction", () => {
  const towards = D.heard({ frequency: 500, listenerSpeed: 34.3 });
  close(towards.frequency, 500 * (343 + 34.3) / 343, 1e-12);
  close(towards.frequency, 550, 1e-9);
  const away = D.heard({ frequency: 500, listenerSpeed: 34.3, listenerTowardSource: false });
  close(away.frequency, 450, 1e-9);
});

test("both moving, and the ratio", () => {
  const r = D.heard({ frequency: 1000, sourceSpeed: 20, listenerSpeed: 10 });
  close(r.frequency, 1000 * 353 / 323, 1e-12);
  close(r.ratio, r.frequency / 1000, 1e-12);
  close(r.shift, r.frequency - 1000, 1e-12);
});

test("the wavelength in front of and behind the source", () => {
  const w = D.wavelengths({ frequency: 500, sourceSpeed: 34.3 });
  close(w.rest, 343 / 500, 1e-12);
  close(w.ahead, (343 - 34.3) / 500, 1e-12);
  close(w.behind, (343 + 34.3) / 500, 1e-12);
  close(w.aheadFrequency, 555.5556, 1e-4);
  assert.ok(w.ahead < w.rest && w.rest < w.behind);
});

test("the shock cone of a supersonic source", () => {
  const m = D.machAngle(686);
  close(m.mach, 2);
  close(m.degrees, 30, 1e-9);
  assert.throws(() => D.machAngle(343), /مفيش مخروط صدمة/);
});

test("the speed that explains a measured shift", () => {
  const c = D.closingSpeed({ frequency: 500, heardFrequency: 555.5556 });
  close(c.sourceSpeed, 34.3, 1e-4);
  assert.equal(c.faster, true);
  close(c.ratio, 1.1111111, 1e-6);
});

test("what it refuses, and the global for a bare page", () => {
  assert.throws(() => D.heard({ frequency: 500, sourceSpeed: 400 }), /صدمة/);
  assert.throws(() => D.heard({ frequency: 0 }), /أكبر من صفر/);
  assert.throws(() => D.heard({ frequency: 500, sourceSpeed: -10 }), /سالب/);
  assert.throws(() => D.heard({ frequency: "abc" }), /لازم يكون رقم/);
  assert.throws(() => D.wavelengths({ frequency: 500, sourceSpeed: 400 }), /لازم تكون أقل من سرعة الصوت/);
  assert.throws(() => D.machAngle(0), /أكبر من صفر/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.Doppler.heard, "function");
  close(box.Doppler.heard({ frequency: 500, sourceSpeed: 34.3 }).frequency, 555.5556, 1e-4);
  close(box.Doppler.machAngle(686).degrees, 30, 1e-9);
});