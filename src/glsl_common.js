// === glsl_common.js ===
// Anime Form & Clean Color Economy + Realistic Rainy Lighting, Materials, Space & Density
// Continuous daylight and moonlight, separated sky and ground bounce,
// 50m Clear-Zone Distance/Valley Fog, Short Subtle Red Tail-Light Reflection (No Fire-Streak!)
(function (global) {
  'use strict';

  const PV = (global.PV = global.PV || {});

  PV.WEATHER_PRESETS = {
    drizzle: {
      label: 'DRIZZLE',
      color: [1.14, 1.13, 1.10],
      hemiSky: [0.25, 0.34, 0.44],
      hemiGround: [0.068, 0.078, 0.056],
      fogColor: [0.52, 0.60, 0.66],
      skyZenith: [0.15, 0.25, 0.39],
      skyMid: [0.38, 0.48, 0.58],
      skyHorizon: [0.66, 0.73, 0.78],
      cloudBright: [0.92, 0.94, 0.96],
      cloudDark: [0.20, 0.26, 0.34],
      tyndallColor: [0.94, 0.95, 0.88],
      tyndallStrength: 0.72,
      exposure: 0.90,
      rainDensity: 0.58,
      rainOpacity: 0.62,
    },
    overcast: {
      label: 'RAIN',
      color: [1.04, 1.07, 1.12],
      hemiSky: [0.22, 0.31, 0.40],
      hemiGround: [0.055, 0.068, 0.048],
      fogColor: [0.46, 0.55, 0.63],
      skyZenith: [0.13, 0.22, 0.34],
      skyMid: [0.33, 0.43, 0.53],
      skyHorizon: [0.58, 0.66, 0.73],
      cloudBright: [0.86, 0.90, 0.94],
      cloudDark: [0.16, 0.22, 0.30],
      tyndallColor: [0.80, 0.89, 0.96],
      tyndallStrength: 0.56,
      exposure: 0.90,
      rainDensity: 1.45,
      rainOpacity: 1.18,
    },
    storm_break: {
      label: 'GODRAY',
      color: [1.18, 1.12, 1.02],
      hemiSky: [0.24, 0.31, 0.40],
      hemiGround: [0.075, 0.080, 0.062],
      fogColor: [0.50, 0.55, 0.60],
      skyZenith: [0.13, 0.21, 0.32],
      skyMid: [0.33, 0.42, 0.52],
      skyHorizon: [0.64, 0.66, 0.67],
      cloudBright: [0.95, 0.93, 0.88],
      cloudDark: [0.16, 0.22, 0.30],
      tyndallColor: [0.98, 0.92, 0.80],
      tyndallStrength: 0.72,
      exposure: 0.90,
      rainDensity: 1.15,
      rainOpacity: 1.05,
    },
    downpour: {
      label: 'STORM',
      color: [0.78, 0.84, 0.90],
      hemiSky: [0.20, 0.25, 0.31],
      hemiGround: [0.052, 0.060, 0.050],
      fogColor: [0.38, 0.43, 0.48],
      skyZenith: [0.12, 0.16, 0.21],
      skyMid: [0.25, 0.30, 0.36],
      skyHorizon: [0.46, 0.51, 0.55],
      cloudBright: [0.62, 0.67, 0.72],
      cloudDark: [0.13, 0.16, 0.21],
      tyndallColor: [0.64, 0.72, 0.80],
      tyndallStrength: 0.28,
      exposure: 0.92,
      rainDensity: 1.95,
      rainOpacity: 1.50,
    },
    dusk: {
      label: 'DUSK',
      color: [1.26, 0.92, 0.68],
      hemiSky: [0.22, 0.26, 0.38],
      hemiGround: [0.070, 0.062, 0.058],
      fogColor: [0.46, 0.44, 0.48],
      skyZenith: [0.12, 0.15, 0.27],
      skyMid: [0.34, 0.32, 0.42],
      skyHorizon: [0.74, 0.56, 0.46],
      cloudBright: [0.96, 0.76, 0.62],
      cloudDark: [0.16, 0.17, 0.26],
      tyndallColor: [1.05, 0.76, 0.52],
      tyndallStrength: 0.78,
      exposure: 0.92,
      rainDensity: 1.05,
      rainOpacity: 0.96,
    },
    dawn: {
      label: 'DAWN',
      color: [1.32, 1.08, 0.78],
      hemiSky: [0.28, 0.34, 0.44],
      hemiGround: [0.085, 0.078, 0.062],
      fogColor: [0.64, 0.58, 0.52],
      skyZenith: [0.16, 0.24, 0.38],
      skyMid: [0.46, 0.46, 0.50],
      skyHorizon: [0.88, 0.74, 0.56],
      cloudBright: [1.00, 0.90, 0.72],
      cloudDark: [0.22, 0.25, 0.33],
      tyndallColor: [1.14, 0.92, 0.62],
      tyndallStrength: 0.88,
      exposure: 0.90,
      rainDensity: 0.62,
      rainOpacity: 0.72,
    },
    goldmist: {
      label: 'GOLDMIST',
      color: [1.38, 1.08, 0.66],
      hemiSky: [0.30, 0.32, 0.38],
      hemiGround: [0.095, 0.080, 0.055],
      fogColor: [0.68, 0.56, 0.40],
      skyZenith: [0.14, 0.20, 0.30],
      skyMid: [0.46, 0.40, 0.34],
      skyHorizon: [0.94, 0.74, 0.44],
      cloudBright: [1.05, 0.88, 0.58],
      cloudDark: [0.20, 0.19, 0.22],
      tyndallColor: [1.22, 0.90, 0.46],
      tyndallStrength: 0.98,
      exposure: 0.90,
      rainDensity: 0.78,
      rainOpacity: 0.84,
    },
    clear: {
      label: 'CLEAR',
      color: [1.28, 1.22, 1.12],
      hemiSky: [0.28, 0.44, 0.66],
      hemiGround: [0.10, 0.105, 0.075],
      fogColor: [0.54, 0.66, 0.78],
      skyZenith: [0.10, 0.28, 0.58],
      skyMid: [0.34, 0.54, 0.76],
      skyHorizon: [0.76, 0.84, 0.90],
      cloudBright: [1.00, 0.99, 0.96],
      cloudDark: [0.34, 0.44, 0.56],
      tyndallColor: [1.02, 0.96, 0.84],
      tyndallStrength: 0.62,
      exposure: 0.88,
      rainDensity: 0.0,
      rainOpacity: 0.0,
    },
    mist: {
      label: 'MIST',
      color: [1.10, 1.08, 1.04],
      hemiSky: [0.26, 0.34, 0.42],
      hemiGround: [0.075, 0.085, 0.068],
      fogColor: [0.58, 0.64, 0.68],
      skyZenith: [0.20, 0.28, 0.36],
      skyMid: [0.46, 0.52, 0.58],
      skyHorizon: [0.74, 0.78, 0.80],
      cloudBright: [0.92, 0.94, 0.95],
      cloudDark: [0.26, 0.32, 0.38],
      tyndallColor: [0.96, 0.95, 0.90],
      tyndallStrength: 0.76,
      exposure: 0.90,
      rainDensity: 0.35,
      rainOpacity: 0.45,
    },
  };

  // One day lasts twelve minutes of unpaused simulation. A new stage can
  // roll different weather without rewinding the clock or changing its rate.
  const DAY_SECONDS = 12 * 60;
  let daySeconds = DAY_SECONDS * (16 / 24);
  const daylight = [
    // Linear-light multipliers for direct light and skylight, independent of rain.
    { hour:  0, sun: [0.14, 0.21, 0.38], sky: [0.045, 0.088, 0.19], rays: 0.00, night: 1.00 },
    { hour:  4, sun: [0.18, 0.26, 0.43], sky: [0.075, 0.120, 0.25], rays: 0.00, night: 1.00 },
    { hour:  5.5, sun: [0.66, 0.47, 0.59], sky: [0.52, 0.36, 0.53], rays: 0.28, night: 0.55 },
    { hour:  7, sun: [1.28, 0.98, 0.76], sky: [1.18, 0.96, 0.88], rays: 1.32, night: 0.00 },
    { hour:  9, sun: [1.12, 1.04, 0.92], sky: [1.06, 1.04, 0.98], rays: 1.15, night: 0.00 },
    { hour: 12, sun: [1.04, 1.04, 1.04], sky: [1.00, 1.04, 1.08], rays: 1.00, night: 0.00 },
    { hour: 16, sun: [1.13, 1.04, 0.95], sky: [1.04, 1.01, 0.99], rays: 1.08, night: 0.00 },
    { hour: 17.5, sun: [1.32, 0.96, 0.62], sky: [1.22, 0.92, 0.68], rays: 1.42, night: 0.00 },
    { hour: 18.5, sun: [1.10, 0.60, 0.43], sky: [0.95, 0.51, 0.55], rays: 0.80, night: 0.28 },
    { hour: 20, sun: [0.28, 0.34, 0.55], sky: [0.12, 0.20, 0.40], rays: 0.04, night: 0.88 },
    { hour: 22, sun: [0.16, 0.24, 0.42], sky: [0.06, 0.10, 0.22], rays: 0.00, night: 1.00 },
  ];
  const wetPresets = Object.keys(PV.WEATHER_PRESETS).filter(key => key !== 'clear');
  const skyVectors = ['hemiSky', 'fogColor', 'skyZenith', 'skyMid', 'skyHorizon', 'cloudDark'];
  const sunVectors = ['color', 'hemiGround', 'cloudBright', 'tyndallColor'];
  PV.LIGHT = { dir: [0, 0, 0] };
  for (const key of [...skyVectors, ...sunVectors]) PV.LIGHT[key] = [0, 0, 0];

  const FADE_SECONDS = 8;
  let fromKey, toKey, fade, hold, wetPeriods;
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);

  function blendAtmosphere() {
    const L = PV.LIGHT;
    const hour = 24 * daySeconds / DAY_SECONDS;
    L.clockMinutes = Math.floor(hour * 60 + 1e-8) % 1440;
    const displayedHour = L.clockMinutes / 60;
    L.timeKey = displayedHour < 5 || displayedHour >= 20 ? 'bluehour' : displayedHour < 7 ? 'dawn' :
      displayedHour < 11 ? 'morning' : displayedHour < 16.5 ? 'noon' : displayedHour < 18 ? 'golden' : 'dusk';

    // Wrap the last interval onto the same midnight sample as the first.
    let i = 0;
    while (i + 1 < daylight.length && daylight[i + 1].hour <= hour) i++;
    const a = daylight[i], b = daylight[(i + 1) % daylight.length];
    const t = smooth((hour - a.hour) / ((b.hour || 24) - a.hour));
    L.night = mix(a.night, b.night, t);

    // Match the sky, main light and shadow camera. Keep a low grazing light
    // at twilight and raise the cool fill again as the night progresses.
    const phase = (hour - 12) * Math.PI / 12;
    const altitude = Math.cos(phase);
    const d = L.dir;
    d[0] = -0.94 * Math.sin(phase);
    d[1] = 0.12 + Math.max(0.75 * altitude, -0.34 * altitude);
    d[2] = 0.69;
    const len = Math.hypot(d[0], d[1], d[2]);
    for (let c = 0; c < 3; c++) d[c] /= len;

    // Always start from unmodified weather data. Never multiply a tint into
    // the previous frame, or restart a weather transition at a clock boundary.
    const w = smooth(fade);
    const p = PV.WEATHER_PRESETS[fromKey], q = PV.WEATHER_PRESETS[toKey];
    for (let c = 0; c < 3; c++) {
      const sky = mix(a.sky[c], b.sky[c], t);
      const sun = mix(a.sun[c], b.sun[c], t);
      for (const k of skyVectors) L[k][c] = mix(p[k][c], q[k][c], w) * sky;
      for (const k of sunVectors) L[k][c] = mix(p[k][c], q[k][c], w) * sun;
    }
    L.tyndallStrength = Math.min(1.35, mix(p.tyndallStrength, q.tyndallStrength, w) * mix(a.rays, b.rays, t));
    L.exposure = mix(p.exposure, q.exposure, w) * (1 + L.night * 0.12);
    L.rainDensity = mix(p.rainDensity, q.rainDensity, w);
    L.rainOpacity = mix(p.rainOpacity, q.rainOpacity, w);
    L.storm = mix(+(fromKey === 'downpour'), +(toKey === 'downpour'), w);
    L.clear = mix(+(fromKey === 'clear'), +(toKey === 'clear'), w);
    L.weatherKey = w < 0.5 ? fromKey : toKey;
    if (L.weatherKey === 'clear' && L.rainDensity > 0.06) L.weatherKey = 'drizzle';
  }

  function pickWeather() {
    // Guarantee a drying interval after at most two wet spells.
    if (toKey !== 'clear' && (wetPeriods >= 2 || Math.random() < 0.35)) return 'clear';
    const choices = wetPresets.filter(key => key !== toKey);
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function scheduleWeather(key, immediate) {
    fromKey = immediate ? key : toKey;
    toKey = key;
    wetPeriods = key === 'clear' ? 0 : (immediate ? 1 : wetPeriods + 1);
    hold = (key === 'clear' ? 38 : 25) + Math.random() * 18;
    fade = immediate ? 1 : 0;
    if (immediate) blendAtmosphere();
  }

  PV.rainFraction = () => Math.min(1, PV.LIGHT.rainDensity / PV.WEATHER_PRESETS.downpour.rainDensity);

  PV.startWeather = function () {
    toKey = null;
    wetPeriods = 0;
    scheduleWeather(pickWeather(), true);
    PV.LIGHT.wetness = Math.sqrt(PV.rainFraction());
  };

  PV.updateWeather = function (dt) {
    daySeconds = (daySeconds + dt) % DAY_SECONDS;
    if (fade === 1) {
      hold -= dt;
      if (hold <= 0) scheduleWeather(pickWeather(), false);
    }
    if (fade < 1) fade = Math.min(1, fade + dt / FADE_SECONDS);
    blendAtmosphere();
    // A thin film forms quickly. Stored surface water drains over up to
    // 32 seconds and survives time-of-day changes and pauses.
    const L = PV.LIGHT, target = Math.sqrt(PV.rainFraction());
    if (target > L.wetness) L.wetness += (target - L.wetness) * (1 - Math.exp(-dt / 5));
    else L.wetness = Math.max(target, L.wetness - dt / 32);
  };

  // For the existing gated scene probes only. Player controls never set weather.
  PV.applyWeather = function (key) {
    scheduleWeather(PV.WEATHER_PRESETS[key] ? key : 'overcast', true);
    return toKey;
  };
  // The offline WebDriver scene captures require fixed lighting. Never
  // expose a time selector on the hosted game, even with the debug HUD.
  if (global.navigator?.webdriver && global.location?.protocol === 'file:') {
    PV.setCaptureTime = function (key) {
      const hours = { dawn: 6, morning: 9, noon: 12, golden: 17.5, dusk: 18.5, bluehour: 21 };
      daySeconds = DAY_SECONDS * ((hours[key] ?? 12) / 24);
      blendAtmosphere();
      return PV.LIGHT.timeKey;
    };
  }
  PV.startWeather();

  // High-Fidelity Quality Presets (4096 soft shadows, dense multi-species foliage, long vista)
  PV.QUALITY_PRESETS = {
    low:     { label: 'LOW',      dpr: 0.75, shadowSize: 1024, msaa: 0, bloom: true,  kuwahara: false, ssr: false, lensQuality: 1, grassDensity: 0.55, rainScale: 0.55, fogNear: 42, fogFar: 580 },
    med:     { label: 'MED',      dpr: 1.00, shadowSize: 1536, msaa: 2, bloom: true,  kuwahara: false, ssr: false, lensQuality: 1, grassDensity: 0.80, rainScale: 0.85, fogNear: 42, fogFar: 680 },
    high:    { label: 'ULTRA',    dpr: 1.00, shadowSize: 2048, msaa: 4, bloom: true,  kuwahara: false, ssr: true, lensQuality: 2, grassDensity: 1.00, rainScale: 1.15, fogNear: 46, fogFar: 920 },
    xultra: { label: 'XULTRA',   dpr: 1.00, shadowSize: 4096, msaa: 4, bloom: true,  kuwahara: false, ssr: true, lensQuality: 3, grassDensity: 1.00, rainScale: 1.25, fogNear: 48, fogFar: 980 },
  };

  // Unified 6-Speed Sequential Rally Gearbox Telemetry (keeps Cockpit LCD, Wheel OLED, HUD & Spatial Audio 100% phase-locked!)
  // Relative wheel torque and road speed per engine revolution, stock/short/long.
  PV.BOOST_MIN = 10;
  // Road speed at redline, not automatic shift points. Progressively closer
  // ratios keep the engine in the power band in the higher gears.
  const GEAR_TOPS = [0, 50, 76, 103, 132, 168, 215];
  PV.REDLINE = 7500;
  PV.SHIFT_TIME = 0.15;
  const gearbox = (drive, speed) => ({
    drive, speed, baseLimit: 43 * speed, boostLimit: 55.5 * speed, redlineLimit: GEAR_TOPS[6] / 3.6 * speed,
  });
  PV.GEARBOXES = [gearbox(1, 1), gearbox(1.12, 0.90), gearbox(0.90, 1.10)];
  PV.getGearbox = car => PV.GEARBOXES[car?.setup?.gearbox] || PV.GEARBOXES[0];
  PV.gearLimit = (car, gear) => GEAR_TOPS[gear] * PV.getGearbox(car).speed / 3.6;
  // Only longitudinal wheel speed drives the input shaft. A sideways
  // slide or activating boost cannot instantly change the engine speed.
  PV.shaftRPM = (car, gear) => {
    const speed = Math.abs(car?.vLong ?? car?.speed ?? 0);
    const limit = gear < 0 ? 31 / 3.6 : PV.gearLimit(car, gear);
    return speed * PV.REDLINE / limit;
  };
  PV.engineRPM = (car, gear) => {
    const idle = 1100;
    if (!gear) return idle;
    // Match revs to the incoming gear while the manual clutch is open.
    // Changing the selected ratio midway must not cause a second RPM jump.
    const target = gear > 0 && car?.shiftTarget;
    const rpm = Math.min(PV.REDLINE, Math.max(idle, PV.shaftRPM(car, target || gear)));
    const duration = target ? car.shiftDuration : PV.SHIFT_TIME;
    if (gear < 0 || !(car?.shiftElapsed < duration)) return rpm;
    const t = car.shiftElapsed / duration;
    return car.shiftFromRPM + (rpm - car.shiftFromRPM) * t*t*(3 - 2*t);
  };
  PV.getDrivetrainTelemetry = function (car, out) {
    const t = out || {};
    const kmh = Math.max(0, (car && car.speed ? car.speed : 0) * 3.6);
    const manual = car?.manual && !car.autoDemo && !car.showroom;
    const stopped = !manual && kmh < 0.5 && !car?.prevThrottle;
    const gear = car?.reversing ? -1 : stopped ? 0 : car.gear;
    t.kmh = kmh;
    t.gear = gear;
    t.manual = !!manual;
    t.gearLabel = gear < 0 ? 'R' : (gear === 0 ? 'N' : String(gear));
    t.rpm = Math.round(PV.engineRPM(car, gear));
    t.rpmNorm = t.rpm / PV.REDLINE;
    t.unlimited = car?.gameMode === 'cruise';
    t.boostPct = t.unlimited ? 100 : Math.max(0, Math.min(100, Math.floor(car?.boost || 0)));
    return t;
  };


  const M4 = (PV.M4 = {
    create: () => new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]),
    identity(out) { out.fill(0); out[0]=out[5]=out[10]=out[15]=1; return out; },
    multiply(out, a, b) {
      const a00=a[0],a01=a[1],a02=a[2],a03=a[3], a10=a[4],a11=a[5],a12=a[6],a13=a[7],
            a20=a[8],a21=a[9],a22=a[10],a23=a[11], a30=a[12],a31=a[13],a32=a[14],a33=a[15];
      let b0,b1,b2,b3;
      b0=b[0];b1=b[1];b2=b[2];b3=b[3];
      out[0]=b0*a00+b1*a10+b2*a20+b3*a30; out[1]=b0*a01+b1*a11+b2*a21+b3*a31;
      out[2]=b0*a02+b1*a12+b2*a22+b3*a32; out[3]=b0*a03+b1*a13+b2*a23+b3*a33;
      b0=b[4];b1=b[5];b2=b[6];b3=b[7];
      out[4]=b0*a00+b1*a10+b2*a20+b3*a30; out[5]=b0*a01+b1*a11+b2*a21+b3*a31;
      out[6]=b0*a02+b1*a12+b2*a22+b3*a32; out[7]=b0*a03+b1*a13+b2*a23+b3*a33;
      b0=b[8];b1=b[9];b2=b[10];b3=b[11];
      out[8]=b0*a00+b1*a10+b2*a20+b3*a30; out[9]=b0*a01+b1*a11+b2*a21+b3*a31;
      out[10]=b0*a02+b1*a12+b2*a22+b3*a32; out[11]=b0*a03+b1*a13+b2*a23+b3*a33;
      b0=b[12];b1=b[13];b2=b[14];b3=b[15];
      out[12]=b0*a00+b1*a10+b2*a20+b3*a30; out[13]=b0*a01+b1*a11+b2*a21+b3*a31;
      out[14]=b0*a02+b1*a12+b2*a22+b3*a32; out[15]=b0*a03+b1*a13+b2*a23+b3*a33;
      return out;
    },
    perspective(out, fovy, aspect, near, far) {
      const f = 1.0 / Math.tan(fovy * 0.5), nf = 1 / (near - far);
      out.fill(0);
      out[0] = f / aspect; out[5] = f;
      out[10] = (far + near) * nf; out[11] = -1;
      out[14] = (2 * far * near) * nf;
      return out;
    },
    ortho(out, left, right, bottom, top, near, far) {
      const lr = 1 / (left - right), bt = 1 / (bottom - top), nf = 1 / (near - far);
      out.fill(0);
      out[0] = -2 * lr; out[5] = -2 * bt; out[10] = 2 * nf;
      out[12] = (left + right) * lr; out[13] = (top + bottom) * bt; out[14] = (far + near) * nf;
      out[15] = 1;
      return out;
    },
    lookAt(out, eye, center, up) {
      let zx = eye[0]-center[0], zy = eye[1]-center[1], zz = eye[2]-center[2];
      let len = Math.hypot(zx, zy, zz) || 1;
      zx /= len; zy /= len; zz /= len;
      let xx = up[1]*zz - up[2]*zy, xy = up[2]*zx - up[0]*zz, xz = up[0]*zy - up[1]*zx;
      len = Math.hypot(xx, xy, xz) || 1;
      xx /= len; xy /= len; xz /= len;
      const yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
      out[0]=xx; out[1]=yx; out[2]=zx; out[3]=0;
      out[4]=xy; out[5]=yy; out[6]=zy; out[7]=0;
      out[8]=xz; out[9]=yz; out[10]=zz; out[11]=0;
      out[12]=-(xx*eye[0]+xy*eye[1]+xz*eye[2]);
      out[13]=-(yx*eye[0]+yy*eye[1]+yz*eye[2]);
      out[14]=-(zx*eye[0]+zy*eye[1]+zz*eye[2]);
      out[15]=1;
      return out;
    },
    fromTRS(out, pos, yaw, pitch, roll, sx, sy, sz) {
      const cy = Math.cos(yaw), sy_ = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const cr = Math.cos(roll), sr = Math.sin(roll);
      const r00 = cy*cr + sy_*sp*sr, r01 = -cy*sr + sy_*sp*cr, r02 = sy_*cp;
      const r10 = cp*sr,             r11 = cp*cr,              r12 = -sp;
      const r20 = -sy_*cr + cy*sp*sr, r21 = sy_*sr + cy*sp*cr, r22 = cy*cp;
      out[0]=r00*sx; out[1]=r10*sx; out[2]=r20*sx; out[3]=0;
      out[4]=r01*sy; out[5]=r11*sy; out[6]=r21*sy; out[7]=0;
      out[8]=r02*sz; out[9]=r12*sz; out[10]=r22*sz; out[11]=0;
      out[12]=pos[0]; out[13]=pos[1]; out[14]=pos[2]; out[15]=1;
      return out;
    },
  });

  PV.PBR_GLSL = /* glsl */ `
const float PI = 3.14159265359;

uniform vec3 uCamPos;
uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform float uNight;
uniform vec3 uHemiSky;
uniform vec3 uHemiGround;
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;
uniform float uTime;
uniform mat4 uLightVP;
uniform sampler2D uShadowMap;
uniform vec2 uShadowTexel;
uniform vec3 uCarPos;
uniform vec3 uCarFwd;
uniform vec3 uCarRight;
uniform vec4 uCarAxles; // front half-track, front Z, rear half-track, rear Z
uniform float uCarAirHeight;
uniform float uWetness;
uniform float uRainLevel;

// GLSL pow is undefined for negative bases, even for integer exponents.
float pvSquare(float x) { return x * x; }
float pvHash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}
float pvNoise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(pvHash21(i), pvHash21(i + vec2(1.0, 0.0)), f.x),
             mix(pvHash21(i + vec2(0.0, 1.0)), pvHash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float pvFbm2(vec2 p) {
  return pvNoise2(p) * 0.58 + pvNoise2(p * 2.17 + vec2(4.2, -1.7)) * 0.28 + pvNoise2(p * 4.63 - vec2(2.1, 5.3)) * 0.14;
}

vec3 sampleRainyIBL(vec3 R, float rough) {
  vec3 d = normalize(R);
  float y = clamp(d.y, -1.0, 1.0);

  // Dynamic Weather-Driven Rainy Alpine IBL (tracks OVERCAST / GODRAY / STORM / DUSK in real time!)
  vec3 zenith  = uHemiSky * vec3(0.66, 0.72, 0.80);
  vec3 midSky  = mix(uHemiSky * 1.15, uFogColor * 0.92, 0.55);
  vec3 horizon = uFogColor * vec3(1.22, 1.18, 1.15) + uLightColor * 0.08;
  vec3 ground  = uHemiGround * 0.72;
  vec3 skyCol = mix(horizon, midSky, smoothstep(0.0, 0.24, y));
  skyCol = mix(skyCol, zenith, pow(max(y, 0.0), 0.72));

  vec2 cuv = d.xz / (max(y, 0.06) + 0.22) * 1.35;
  float c1 = pvNoise2(cuv * 1.15);
  float c2 = pvNoise2(cuv * 2.65 + vec2(c1 * 0.9, -c1 * 0.7));
  float cMask = smoothstep(0.28, 0.68, c1 * 0.56 + c2 * 0.48);
  vec3 cDark   = uHemiSky * 0.78;
  vec3 cBright = mix(uFogColor * 1.35, uLightColor * 0.92, 0.52);
  vec3 cloudCol = mix(cDark, cBright, smoothstep(0.26, 0.76, c2));
  skyCol = mix(skyCol, cloudCol, cMask * (1.0 - rough * 0.62) * smoothstep(0.02, 0.24, y) * 0.84);

  // Dark reflected spruce pine & rocky cliff silhouette in puddles (creates crisp ref-style dark-edge / bright-center puddles)
  float azim = atan(d.z, d.x);
  float ridgeH = 0.17 + 0.11 * pvNoise2(vec2(azim * 4.2, 1.7)) + 0.06 * pvNoise2(vec2(azim * 14.0, 4.3));
  float treeBand = smoothstep(ridgeH + 0.032, ridgeH - 0.024, y) * smoothstep(-0.02, 0.025, y);
  vec3 darkForestRefl = mix(vec3(0.025, 0.055, 0.036), vec3(0.065, 0.115, 0.072), pvNoise2(vec2(azim * 18.0, y * 14.0)));
  skyCol = mix(skyCol, darkForestRefl, treeBand * (1.0 - rough * 0.72) * 0.90);

  // Subtle overcast cloud-break sheen aligned with light direction
  float sunAlign = max(dot(d, uLightDir), 0.0);
  skyCol += uLightColor * pow(sunAlign, mix(24.0, 3.5, rough)) * mix(0.45, 0.14, rough);

  return mix(ground, skyCol, smoothstep(-0.14, 0.04, y));
}

float sampleShadowPCF(vec3 worldPos, vec3 N) {
  float ndl = max(dot(N, uLightDir), 0.0);
  float bias = max(0.0015 * (1.0 - ndl), 0.00045);
  vec4 lp = uLightVP * vec4(worldPos + N * 0.06, 1.0);
  vec3 proj = lp.xyz / lp.w * 0.5 + 0.5;
  if (proj.x < 0.01 || proj.x > 0.99 || proj.y < 0.01 || proj.y > 0.99 || proj.z > 0.995) return 1.0;
  // AAA 12-Tap Interleaved-Rotated Poisson Disk PCF (52% fewer shadow fetches than 5x5 AND smoother zero-grid penumbra!)
  const vec2 POISSON[12] = vec2[12](
    vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696,  0.457), vec2(-0.203,  0.621),
    vec2( 0.962, -0.195), vec2( 0.473, -0.480), vec2( 0.519,  0.767), vec2( 0.185, -0.893),
    vec2( 0.507,  0.064), vec2( 0.896,  0.412), vec2(-0.322, -0.933), vec2(-0.792, -0.598)
  );
  float ang = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  float ca = cos(ang), sa = sin(ang);
  mat2 rot = mat2(ca, -sa, sa, ca);
  vec2 rad = uShadowTexel * 2.35;
  float shadow = 0.0;
  for (int i = 0; i < 12; i++) {
    float d = texture(uShadowMap, proj.xy + (rot * POISSON[i]) * rad).r;
    shadow += (proj.z - bias > d) ? 0.0 : 1.0;
  }
  shadow *= (1.0 / 12.0);
  vec2 edge = smoothstep(vec2(0.01), vec2(0.09), proj.xy) * smoothstep(vec2(0.01), vec2(0.09), 1.0 - proj.xy);
  return mix(1.0, shadow, edge.x * edge.y);
}

// Anime clean tonal separation + realistic PBR specular, clearcoat & sky/ground bounce separation
vec3 evalPBR(
  vec3 worldPos, vec3 N, vec3 V,
  vec3 albedo, float roughness, float metalness, float ao,
  float clearcoat, float shadowVal
) {
  float r = clamp(roughness, 0.03, 0.98);
  float a = r * r, a2 = a * a;
  vec3 L = uLightDir, H = normalize(L + V);
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, H), 0.0);
  float HdotV = max(dot(H, V), 0.0);

  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = a2 / (PI * denom * denom + 1e-5);
  float k = (r + 1.0) * (r + 1.0) * 0.125;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
  float omH = 1.0 - HdotV; float omH2 = omH * omH; float omH5 = omH2 * omH2 * omH;
  vec3 F = F0 + (1.0 - F0) * omH5;
  vec3 spec = (D * G * F) / (4.0 * NdotV * NdotL + 0.001);
  // Soft cel-realistic specular shoulder (prevents harsh circular white glare hotspots on car body & foliage)
  spec = spec / (1.0 + spec * 0.48);
  vec3 kD = (1.0 - F) * (1.0 - metalness);

  // Clean 3-band anime-readable cel diffuse ramp blended with physical NdotL
  float b1 = smoothstep(0.08, 0.18, NdotL) * 0.45;
  float b2 = smoothstep(0.46, 0.58, NdotL) * 0.55;
  float celStep = b1 + b2;
  float diffTerm = mix(NdotL, celStep, 0.48);
  // Warm-grey sunlit slope vs cool shadow tint
  vec3 directTint = mix(vec3(0.84, 0.90, 0.98), vec3(1.04, 1.01, 0.97), smoothstep(0.15, 0.75, NdotL * shadowVal));
  vec3 direct = (kD * albedo / PI * diffTerm + spec * NdotL) * uLightColor * directTint * shadowVal;

  // Separated Sky Ambient (cool rainy blue-grey) & Ground Bounce (damp dark earth)
  float skyFactor = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 hemi = mix(uHemiGround, uHemiSky, skyFactor);
  // Subtle cool shadow fill on back-lit faces
  hemi *= mix(vec3(0.76, 0.90, 1.12), vec3(1.0), smoothstep(0.0, 0.6, NdotL * shadowVal));

  vec3 R = reflect(-V, N);
  vec3 envSpec = sampleRainyIBL(R, r);
  float omV = 1.0 - NdotV; float omV2 = omV * omV; float omV5 = omV2 * omV2 * omV;
  vec3 F_env = F0 + (max(vec3(1.0 - r), F0) - F0) * omV5;
  vec3 ambient = (kD * albedo * hemi * 0.88 + envSpec * F_env * mix(0.95, 0.22, r)) * ao;

  if (clearcoat > 0.01) {
    // Softly shaped cel-realistic wet clearcoat (prevents giant blown-out white glare blobs on car deck!)
    float ccR = 0.105, ccA2 = ccR * ccR * ccR * ccR;
    float ccDen = NdotH * NdotH * (ccA2 - 1.0) + 1.0;
    float ccD = ccA2 / (PI * ccDen * ccDen + 1e-5);
    ccD = min(ccD, 3.2);
    float ccF = 0.04 + 0.96 * omV5;
    // Reuse already-evaluated envSpec with crisp wet contrast boost (eliminates duplicate IBL call per pixel!)
    vec3 ccIbl = envSpec * mix(1.0, 1.12, r);
    ambient += (vec3(ccD * 0.22 * NdotL) * uLightColor * shadowVal + ccIbl * ccF * 0.92) * clearcoat * ao;
  }
  return direct + ambient;
}

vec3 evalCarHeadlights(vec3 worldPos, vec3 N, vec3 V, vec3 albedo, float roughness) {
  vec3 col = vec3(0.0);
  vec3 fwd = normalize(vec3(uCarFwd.x, uCarFwd.y - 0.08, uCarFwd.z));
  float reach = 36.0 + 14.0 * uNight;
  float roadFill = uNight * max(N.y, 0.0) * 0.18;
  for (int i = 0; i < 2; i++) {
    float side = (i == 0) ? -0.66 : 0.66;
    vec3 lPos = uCarPos + uCarFwd * 2.0 + uCarRight * side + vec3(0.0, 0.64, 0.0);
    vec3 toP = worldPos - lPos;
    float dist = length(toP);
    if (dist > reach) continue;
    vec3 Ldir = toP / (dist + 1e-4);
    float cone = smoothstep(0.78, 0.96, dot(Ldir, fwd));
    float atten = 1.0 / (1.0 + 0.055 * dist + 0.008 * dist * dist);
    float ndl = max(dot(N, -Ldir), 0.0);
    vec3 H = normalize(-Ldir + V);
    float specPow = mix(105.0, 12.0, clamp(roughness, 0.04, 0.95));
    float spec = pow(max(dot(N, H), 0.0), specPow) * mix(2.4, 0.10, roughness);
    float beam = cone * atten * (1.0 - smoothstep(reach - 8.0, reach, dist));
    col += vec3(1.75, 1.56, 1.22) * beam * (albedo * (ndl * 1.10 + roadFill) + vec3(spec));
  }
  return col;
}

// Evaluate ambient occlusion on the receiving surface. Unlike a decal this
// follows ruts and banking, and cannot add light or tint to a dark road.
float carContactVisibility(vec3 worldPos) {
  vec3 d = worldPos - uCarPos;
  if (dot(d, d) > 16.0 || uCarAirHeight >= 1.6) return 1.0;
  vec2 p = vec2(abs(dot(d.xz, uCarRight.xz)), dot(d.xz, uCarFwd.xz));
  vec2 front = uCarAxles.xy, rear = uCarAxles.zw;
  float lift = uCarAirHeight;
  float halfLength = (front.y - rear.y) * 0.5 + 0.36;
  float halfWidth = (front.x + rear.x) * 0.46;
  vec2 q = vec2(p.x, abs(p.y - (front.y + rear.y) * 0.5)) - vec2(halfWidth, halfLength) + 0.32;
  float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.32;
  float body = (1.0 - smoothstep(-0.28, 0.64 + lift * 0.55, dist))
             * (1.0 - smoothstep(0.0, 1.6, lift));
  vec2 f = (p - front) / vec2(0.32, 0.48);
  vec2 r = (p - rear) / vec2(0.32, 0.48);
  float tires = (1.0 - smoothstep(0.02, 1.0, min(dot(f,f), dot(r,r))))
              * (1.0 - smoothstep(0.0, 0.25, lift));
  return (1.0 - 0.66 * body) * (1.0 - 0.78 * tires);
}

vec3 evalWetCarReflection(vec3 color, vec3 worldPos, vec3 ripN, float puddleMask, float dampRing, float rough) {
  vec3 d = worldPos - uCarPos;
  float backDist = -dot(d.xz, uCarFwd.xz);
  float lat = dot(d.xz, uCarRight.xz);
  if (backDist < 0.75 || backDist > 4.0 || abs(lat) > 1.75 || uCarAirHeight >= 1.6) return color;
  float grounded = 1.0 - smoothstep(0.0, 1.6, uCarAirHeight);

  float microBreak = pvNoise2(worldPos.xz * 7.5 + vec2(0.0, uTime * 0.35));
  float microBreak2 = pvNoise2(worldPos.xz * 16.0 - vec2(uTime * 0.22, 0.0));
  float shimmer = smoothstep(0.32, 0.86, microBreak * 0.60 + microBreak2 * 0.40);

  float rLat = lat + ripN.x * 0.36 + (microBreak - 0.5) * 0.14;
  float rBack = backDist + ripN.z * 0.24;

  // Attenuate the existing wet surface instead of subtracting a fixed RGB value.
  float bodyMask = (1.0 - smoothstep(0.72, 1.22, abs(rLat))) * smoothstep(0.85, 1.32, rBack)
                 * (1.0 - smoothstep(1.65, 3.8, rBack));
  float sil = bodyMask * grounded * clamp(puddleMask * 0.98 + dampRing * 0.48, 0.0, 1.0);

  // Keep the reflected lights behind the bumper, clear of the contact patch.
  float spread = mix(0.12, 0.22, clamp((rBack - 0.95) / 2.2, 0.0, 1.0)) + rough * 0.07;
  float tailL = exp(-pvSquare((rLat + 0.64) / spread));
  float tailR = exp(-pvSquare((rLat - 0.64) / spread));
  float distFade = smoothstep(1.95, 2.30, rBack) * (1.0 - smoothstep(2.30, 3.55, rBack));
  float wetBoost = clamp(puddleMask * 1.0 + dampRing * 0.22, 0.0, 1.0);

  vec3 softTail = mix(vec3(0.88, 0.12, 0.04), vec3(1.25, 0.24, 0.08), smoothstep(0.42, 0.90, shimmer));
  vec3 redGlow = softTail * (tailL + tailR) * distFade * wetBoost * (0.50 + 0.50 * shimmer);
  return color * (1.0 - 0.28 * sil) + redGlow * (0.085 * grounded);
}

// Distance-Stratified Atmospheric Scattering & Drifting Valley Mist (Rayleigh/Mie refraction + soft transition)
vec3 applyFog(vec3 color, vec3 worldPos) {
  float dist = length(worldPos - uCamPos);
  if (dist <= 30.0) return color;

  vec3 viewDir = normalize(worldPos - uCamPos);
  float dPast = dist - 30.0;

  // Layer 1: Low-lying drifting valley mist ribbon hugging lower terrain & tree bases
  float mistDrift = 0.72 + 0.28 * pvNoise2(worldPos.xz * 0.014 + vec2(uTime * 0.05, -uTime * 0.03));
  float valleyBand = exp(-max(worldPos.y + 3.0, 0.0) * 0.052) * mistDrift;
  float fValley = (1.0 - exp(-dPast * 0.0085)) * valleyBand * 0.62;

  // Layer 2: Midground cool rainy moisture haze separating foreground conifers from mid ridges
  float fMid = (1.0 - exp(-pow(dPast / 155.0, 1.22))) * 0.56;

  // Layer 3: Far mountain silver-slate aerial perspective
  float fFar = 1.0 - exp(-pow(dPast / max(uFogFar - 30.0, 1.0), 1.28) * 1.85);

  float f = clamp(max(fFar, fValley * 0.82 + fMid * 0.72), 0.0, 0.94);
  // Mie forward scattering + subtle Rayleigh altitude shift
  float mu = max(dot(viewDir, uLightDir), 0.0);
  float mie = pow(mu, 4.0) * 0.20 + pow(mu, 14.0) * 0.14;
  vec3 nearMistCol = uFogColor * vec3(1.04, 1.06, 1.08);
  vec3 farHazeCol  = uFogColor * vec3(0.95, 1.00, 1.06) + uLightColor * mie * 0.22;
  vec3 fogCol = mix(nearMistCol, farHazeCol, smoothstep(55.0, 260.0, dist));
  return mix(color, fogCol, f);
}
`;

  // Only the car and the cockpit evaluate nearby fixtures. Each pair is
  // a world-space lens centre and its linear RGB intensity.
  PV.MAX_VEHICLE_LAMPS = 16;
  PV.VEHICLE_LIGHT_GLSL = /* glsl */ `
uniform int uLampCount;
uniform vec3 uVehicleLamps[${PV.MAX_VEHICLE_LAMPS * 2}];
uniform float uEnclosure;

vec3 vehicleLighting(vec3 outdoor, vec3 pos, vec3 N, vec3 V, vec3 base,
                     float rough, float metal, float coat, float transmission) {
  // The vault blocks the sun and sky, but not lamps or self-lit instruments.
  vec3 col = mix(outdoor, outdoor * 0.16 + base * vec3(0.095, 0.074, 0.058), uEnclosure);
  vec3 local = vec3(0.0);
  vec3 R = reflect(-V, N);
  float gloss = 1.0 - rough;
  vec3 specTint = mix(vec3(0.16 + 0.32 * coat), base, metal) * gloss;
  for (int i = 0; i < uLampCount; ++i) {
    vec3 delta = uVehicleLamps[2*i] - pos;
    float d2 = max(dot(delta, delta), 0.01);
    vec3 L = delta * inversesqrt(d2);
    float edge = max(0.0, 1.0 - d2 / 144.0);
    float flux = edge * edge * 18.0 / (18.0 + d2);
    float nl = max(0.0, dot(N, L));
    // A soft lobe keeps reflections on wet glass and paint stable at speed.
    float highlight = pow(max(0.0, dot(R, L)), 4.0 + 22.0 * gloss);
    vec3 diffuse = base * (1.0 - 0.6 * metal) * (0.075 + 0.76 * nl);
    local += uVehicleLamps[2*i+1] * flux * (diffuse + specTint * highlight * smoothstep(0.0, 0.2, nl));
  }
  return col + transmission * local / (1.0 + 0.38 * local);
}
`;

  PV.compileShader = function (gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      console.error('Shader compile error:\n', log);
      throw new Error('Shader compile failed: ' + log);
    }
    return sh;
  };

  PV.createProgram = function (gl, vsSrc, fsSrc) {
    const vs = PV.compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = PV.compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('Program link failed: ' + gl.getProgramInfoLog(prog));
    gl.deleteShader(vs); gl.deleteShader(fs);
    const u = {};
    const n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(prog, i); if (info) u[info.name] = gl.getUniformLocation(prog, info.name); }
    return { prog, u };
  };

  PV.createMesh = function (gl, data) {
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const bufs = [];
    function bindAttr(loc, arr, size) {
      if (!arr) return;
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, arr instanceof Float32Array ? arr : new Float32Array(arr), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      bufs.push(b);
    }
    bindAttr(0, data.positions, 3); bindAttr(1, data.normals, 3); bindAttr(2, data.uvs, 2); bindAttr(3, data.colors, 3);
    let count = 0, indexType = gl.UNSIGNED_SHORT;
    if (data.indices) {
      const ibo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      const use32 = (data.positions.length / 3) > 65535 || data.indices instanceof Uint32Array;
      const idxArr = use32 ? (data.indices instanceof Uint32Array ? data.indices : new Uint32Array(data.indices))
                           : (data.indices instanceof Uint16Array ? data.indices : new Uint16Array(data.indices));
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idxArr, gl.STATIC_DRAW);
      count = idxArr.length; indexType = use32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
      bufs.push(ibo);
    } else count = data.positions.length / 3;
    gl.bindVertexArray(null);
    return { vao, count, indexed: !!data.indices, indexType, bufs };
  };

  PV.createInstancedMesh = function (gl, data, maxInstances) {
    const mesh = PV.createMesh(gl, data);
    gl.bindVertexArray(mesh.vao);
    const makeBuf = (loc) => {
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, maxInstances * 4 * 4, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
      gl.vertexAttribDivisor(loc, 1);
      return b;
    };
    mesh.instBufA = makeBuf(4); mesh.instBufB = makeBuf(5);
    mesh.dataA = new Float32Array(maxInstances * 4); mesh.dataB = new Float32Array(maxInstances * 4);
    gl.bindVertexArray(null);
    mesh.maxInstances = maxInstances; mesh.instanceCount = 0;
    mesh.upload = function (count, dataA = mesh.dataA, dataB = mesh.dataB) {
      mesh.instanceCount = Math.min(count, maxInstances);
      if (mesh.instanceCount <= 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.instBufA); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dataA, 0, mesh.instanceCount * 4);
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.instBufB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dataB, 0, mesh.instanceCount * 4);
    };
    return mesh;
  };

  // Pad cached visibility for both camera travel and (for ground cover only)
  // the maximum change in the view's unit Z axis between uploads.
  const TRAVEL = 12;
  const TURN = 0.15;
  PV.InstanceWindow = class InstanceWindow {
    constructor(capacity) {
      this.a = new Float32Array(capacity * 4);
      this.b = new Float32Array(capacity * 4);
      this.center = [Infinity, 0, 0];
      this.back = [0, 0, 0];
      this.directional = false;
    }

    moved(pos, dirty, view = null) {
      const c = this.center, back = this.back;
      if (!dirty && this.directional === !!view &&
          Math.hypot(pos[0]-c[0], pos[1]-c[1], pos[2]-c[2]) < TRAVEL &&
          (!view || Math.hypot(view[2]-back[0], view[6]-back[1], view[10]-back[2]) < TURN)) return false;
      this.directional = !!view;
      if (view) { back[0] = view[2]; back[1] = view[6]; back[2] = view[10]; }
      c[0] = pos[0]; c[1] = pos[1]; c[2] = pos[2];
      return true;
    }

    upload(mesh, count, range, shadowRange = 0) {
      const c = this.center, a = mesh.dataA, b = mesh.dataB;
      const back = this.back;
      const far2 = (range + TRAVEL + 0.01) ** 2;
      const near2 = (shadowRange + TRAVEL + 0.01) ** 2;
      // Put all potential shadow casters first so both passes share one VAO.
      let dst = 0;
      for (let pass = shadowRange ? 0 : 1; pass <= 1; pass++) {
        for (let i = 0; i < count * 4; i += 4) {
          const dx = a[i]-c[0], dy = a[i+1]-c[1], dz = a[i+2]-c[2];
          const d2 = dx*dx + dy*dy + dz*dz;
          if (d2 > far2 || (shadowRange && (d2 <= near2) !== (pass === 0))) continue;
          if (this.directional) {
            // Both ground-cover shaders discard clip.w < -4. A turn can
            // change depth by at most TURN * distance, even in orbit view.
            const behind = dx*back[0] + dy*back[1] + dz*back[2] - TRAVEL - 4.01;
            if (behind > 0 && behind*behind > TURN*TURN*d2) continue;
          }
          for (let k = 0; k < 4; k++) {
            this.a[dst] = a[i+k]; this.b[dst] = b[i+k];
            dst++;
          }
        }
        if (pass === 0) mesh.shadowCount = dst >> 2;
      }
      mesh.upload(dst >> 2, this.a, this.b);
    }
  };

  PV.mulberry32 = function (seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  PV.hash = function (n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  };

  PV.mergeParts = function (parts, colKey) {
    const ck = colKey || 'colors';
    const pos = [], nrm = [], uv = [], col = [], idx = [];
    let base = 0;
    for (const p of parts) {
      const cArr = p[ck];
      for (let i = 0; i < p.positions.length; i++) pos.push(p.positions[i]);
      for (let i = 0; i < p.normals.length; i++) nrm.push(p.normals[i]);
      for (let i = 0; i < p.uvs.length; i++) uv.push(p.uvs[i]);
      for (let i = 0; i < cArr.length; i++) col.push(cArr[i]);
      for (let i = 0; i < p.indices.length; i++) idx.push(p.indices[i] + base);
      base += p.positions.length / 3;
    }
    return { positions: pos, normals: nrm, uvs: uv, colors: col, indices: idx };
  };
})(window);

