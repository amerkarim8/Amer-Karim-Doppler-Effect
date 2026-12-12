// Amer Karim Doppler Effect - the frequency heard when a source or a listener moves, the wavelength in
// front of and behind the source, the speed that would make the two sounds match, and the shock case where
// the source outruns its own waves (no DOM)
(function (root) {
  'use strict';

  var SOUND = 343;

  function positive(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  function notNegative(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    if (n < 0) throw new Error(name + ' مش ممكن يكون سالب');
    return n;
  }

  function heard(o) {
    var f = positive(o.frequency, 'التردد الأصلي');
    var c = o.speedOfSound === undefined ? SOUND : positive(o.speedOfSound, 'سرعة الصوت');
    var vs = notNegative(o.sourceSpeed === undefined ? 0 : o.sourceSpeed, 'سرعة المصدر');
    var vo = notNegative(o.listenerSpeed === undefined ? 0 : o.listenerSpeed, 'سرعة السامع');
    var towardListener = o.sourceTowardListener !== false;
    var towardSource = o.listenerTowardSource !== false;
    if (vs >= c) throw new Error('سرعة المصدر لازم تكون أقل من سرعة الصوت، وإلا تبقى صدمة');
    var numerator = c + (towardSource ? vo : -vo);
    var denominator = c - (towardListener ? vs : -vs);
    var observed = f * numerator / denominator;
    return {
      frequency: observed,
      shift: observed - f,
      ratio: observed / f,
      higher: observed > f,
      numerator: numerator,
      denominator: denominator,
      speedOfSound: c
    };
  }

  function wavelengths(o) {
    var c = o.speedOfSound === undefined ? SOUND : positive(o.speedOfSound, 'سرعة الصوت');
    var f = positive(o.frequency, 'التردد الأصلي');
    var vs = notNegative(o.sourceSpeed === undefined ? 0 : o.sourceSpeed, 'سرعة المصدر');
    if (vs >= c) throw new Error('سرعة المصدر لازم تكون أقل من سرعة الصوت');
    var base = c / f;
    return {
      rest: base,
      ahead: (c - vs) / f,
      behind: (c + vs) / f,
      aheadFrequency: f * c / (c - vs),
      behindFrequency: f * c / (c + vs)
    };
  }

  function machAngle(sourceSpeed, speedOfSound) {
    var c = speedOfSound === undefined ? SOUND : positive(speedOfSound, 'سرعة الصوت');
    var v = positive(sourceSpeed, 'سرعة المصدر');
    if (v <= c) throw new Error('مفيش مخروط صدمة لو المصدر أبطأ من الصوت');
    var angle = Math.asin(c / v);
    return { radians: angle, degrees: angle * 180 / Math.PI, mach: v / c };
  }

  function closingSpeed(o) {
    var f = positive(o.frequency, 'التردد الأصلي');
    var heardFrequency = positive(o.heardFrequency, 'التردد المسموع');
    var c = o.speedOfSound === undefined ? SOUND : positive(o.speedOfSound, 'سرعة الصوت');
    // the source speed that explains the shift, moving towards the listener
    var vs = c * (1 - f / heardFrequency);
    return { sourceSpeed: vs, faster: heardFrequency > f, ratio: heardFrequency / f, speedOfSound: c };
  }

  var api = {
    soundSpeed: SOUND,
    heard: heard,
    wavelengths: wavelengths,
    machAngle: machAngle,
    closingSpeed: closingSpeed
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Doppler = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);