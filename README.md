# Amer Karim — Doppler Effect

The Doppler effect in sound as a working page: the frequency a listener hears when the source moves, the listener
moves, or both do; the wavelength in front of and behind the source; the speed that would explain a measured
shift; and the shock cone of a source faster than sound.

Live page: <https://amerkarim8.github.io/Amer-Karim-Doppler-Effect/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The heard frequency** f × (c ± v_listener)/(c ∓ v_source) with the direction of each motion chosen on the page,
  the shift and the ratio printed beside it, and a plain statement of whether it sounds higher or lower.
- **The wavelength** in front of the source, behind it and at rest, with the frequency in each direction, so the
  crowding of the wavefronts ahead of a moving source is visible as a number.
- **The speed behind a measured shift**, which is the inverse question a lab asks.
- **The shock cone**: the Mach number and the half-angle sin⁻¹(c/v), refused when the source is not supersonic
  because there is no cone to compute.
- Refusals: a source speed at or above the speed of sound where the plain formula would break down, a zero or
  negative frequency, a negative speed, and text where a number belongs.

## Worked cases

- A 500 Hz source approaching at 34.3 m/s (a tenth of the speed of sound) is heard at 555.56 Hz, and going away
  at 454.55 Hz.
- A listener moving towards a 500 Hz source at 34.3 m/s hears 550 Hz, and away from it 450 Hz.
- A source at Mach 2 has a cone half-angle of 30 degrees.
- The same 34.3 m/s puts the wavelength ahead of the source at 0.6174 m against 0.7546 m behind it.

## What it does not do

Sound in air at one speed only (343 m/s unless you give another), no wind, no relativistic Doppler for light, no
acceleration during the measurement, and no supersonic frequency shift beyond the refusal.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks the approaching and
receding source cases, the listener cases on the other side of the fraction, a case with both moving, the three
wavelengths and the two directional frequencies, the Mach cone at Mach 2 with its refusal below Mach 1, the speed
recovered from a measured shift, every refusal, and that the file defines its global in a bare context with no
module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, two sections, Arabic labels, numbers isolated left to right.
- `test/doppler.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.