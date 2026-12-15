// === hud_audio.js ===
// V7 Deep-Bass Spatial Rally Audio + English Co-Driver Pace Notes + Manga Editorial Pause/Settings UI + ZH/EN/JA i18n
(function (global) {
  'use strict';

  const PV = (global.PV = global.PV || {});

  // =========================================================================
  // 1. TRILINGUAL UI LOCALIZATION (ZH / EN / JA) — CO-DRIVER VOICE UNIFIED EN-US
  // =========================================================================
  const I18N = {
    zh: {
      langName: '简体中文',
      bootSteps: ['正在启动渲染引擎', '正在生成材质', '正在铺设山路', '正在装配赛车', '正在生成山林', '正在绘制首帧', '赛段就绪'],
      bootError: '赛段加载失败', bootGL: '无法启动 WebGL 2，请启用硬件加速', bootRetry: '重新加载',
      brandTitle: '山道拉力 · HILL PASS TRAIL',
      pauseSub: '已暂停 // 漫画山道拉力赛段',
      driftScore: '漂移得分',
      perfectDrift: '完美漂移',
      nextCp: '下一检查点',
      boost: '氮气加速',
      boostActive: '加速中',
      gear: '挡位',
      speed: '时速',
      reverse: 'R · 倒车',
      hintDrift: '手刹漂移',
      hintBoost: '氮气',
      hintRadio: '电台',
      hintView: '视角',
      hintStage: '新赛道',
      hintPause: '设置',
      settingsBtn: '设置',
      cam: { chase: '车外视角', cockpit: '驾驶舱' },
      time: { morning: '清晨', noon: '白天', golden: '夕阳', dusk: '黄昏', bluehour: '夜间', dawn: '黎明' },
      weather: { overcast: '雨天', drizzle: '细雨', storm_break: '云隙光', goldmist: '金雾', clear: '晴朗', mist: '山雾', downpour: '暴雨', dusk: '阵雨', dawn: '薄雾' },
      qual: {
        low:     { name: '流畅 LOW',    desc: '轻量阴影 • 优先帧率' },
        med:     { name: '均衡 MED',    desc: '2x MSAA • 1.5K 阴影' },
        high:    { name: '极致 ULTRA',  desc: '4x MSAA • 湿地反射' },
        xultra: { name: '次世代 XULTRA', desc: '4K 阴影 • 全反射' },
      },
      ui: {
        resume: '继续驾驶', resumeSub: '立即解除暂停返回山道赛段',
        graphics: '画面渲染', graphicsSub: '画质预设、分辨率、阴影与后期',
        audio: '音效与路书', audioSub: '浑厚低频声浪、空间混响与英文领航',
        driving: '驾驶与界面', drivingSub: '视角、换挡、视野与路书',
        language: '界面语言', languageSub: '简体中文 / English / 日本語',
        newStage: '生成新赛道', newStageSub: '切换全新随机山道地形种子',
        gfxTitle: '画面渲染与后期管线',
        audTitle: '空间声浪与英文领航路书',
        drvTitle: '驾驶、视角与 HUD',
        langTitle: '界面显示语言',
        optDpr: '渲染倍率', optShadow: '阴影贴图精度', optSsr: '湿滑路面 SSR 反射', optKuw: '三渲二油画笔触',
        optLens: '镜头雨滴与光学', optBloom: 'HDR 电影泛光',
        masterVol: '主音量', engineVol: '车辆音效', envVol: '环境风声与雨声', voiceVol: '英文领航音量',
        radioVol: '车载电台 BGM', optRadio: '车载电台电源',
        spatialToggle: '空间混响与车厢隔音', optPaceVoice: '英文路书语音播报', optCallTiming: '路书提前量',
        optCam: '驾驶视角', optFov: '视野范围 (FOV)', optPaceHud: '屏幕极简路书指向', optHudSway: 'HUD 惯性微晃', optShowFps: '帧率常驻显示',
        optGameMode: '游戏模式', modeStage: '赛段竞速', modeCruise: '自由巡航', optMobileCtrl: '手机触控模式', optMobileAutoGas: '触控自动油门',
        roadWetness: '路面湿度',
        timing: { early: '提前', normal: '标准', late: '紧凑' },
        on: '开启', off: '关闭',
        footResume: '继续驾驶', footTabs: '切换分页', footMute: '静音', footView: '视角',
        footStatus: 'WEBGL2 三渲二×写实拉力引擎 // V7',
        space: { outdoor: '户外山谷', bridge: '跨谷大桥', tunnel: '山体隧道' },
        mic: { chase: '车外麦克风', cockpit: '车内驾驶舱' },
        surf: { gravel: '碎石路', snow: '高海拔雪坡', bridge: '桥面伸缩缝', tunnel: '隧道沥青', mud: '涉水泥浆' },
        spaceLbl: '声学空间', micLbl: '拾音位置', surfLbl: '路面反馈', bassLbl: '低频增益',
      },
      segments: {
        'ALPINE PASS': '阿尔卑斯垭口', 'SWITCHBACK CLIMB': '发卡弯爬坡', 'SWITCHBACK PLUNGE': '发卡弯急降',
        'RIDGE CREST JUMP': '山脊飞坡', 'PINE HAMLET': '松林村落', 'TIMBER VILLAGE': '木屋山村',
        'WILDFLOWER GLEN': '野花幽谷', 'BASALT GORGE': '玄武岩峡谷', 'VALLEY ROLLERS': '河谷起伏道',
        'ALPINE PEAK ASCENT': '雪峰攀升道', 'SUMMIT PASS CREST': '雪顶垭口', 'GLACIER SCREE DROP': '冰川碎石急降',
        'LAKESIDE LOOP': '环湖公路', 'ALPINE LAKESIDE BAY': '高山湖湾', 'LAKESIDE RIVER FORD': '湖畔涉水滩',
        'CLIFFSIDE CLOUD EDGE': '云崖绝壁', 'ABYSS CLIFF PLUNGE': '深渊悬崖急降', 'SKYLINE LEDGE CREST': '天际崖脊',
        'GOLDEN BIRCH VALLEY': '金色白桦谷', 'BIRCH CREST CHICANE': '白桦连续弯', 'BIRCH CREEK HOLLOW': '白桦溪谷',
        'BRICK KILN QUARRY': '红砖窑采石场', 'IRON MILL GORGE': '铁厂峡谷', 'QUARRY BENCH CREST': '矿阶高坡',
        'BAMBOO SHRINE PASS': '竹林神社山道', 'MISTY CEDAR SHRINE': '雾杉神社', 'TORII VALLEY DROP': '鸟居幽谷急降',
        'CREEK TRUSS BRIDGE': '溪谷桁架桥', 'IRON ARCH BRIDGE': '铁拱跨谷桥', 'QUARRY VIADUCT SPAN': '矿谷高架桥',
        'VALLEY ARCH BRIDGE': '山谷石拱桥', 'MOUNTAIN TUNNEL': '穿山岩石隧道', 'CEDAR PASS TUNNEL': '杉岭长隧道',
      },
    },
    en: {
      langName: 'English',
      bootSteps: ['Starting renderer', 'Creating textures', 'Building mountain pass', 'Preparing car', 'Growing forests', 'Rendering first frame', 'Stage ready'],
      bootError: 'Stage could not load', bootGL: 'WebGL 2 unavailable. Enable hardware acceleration.', bootRetry: 'Retry',
      brandTitle: 'HILL PASS TRAIL',
      pauseSub: 'PAUSED // MOUNTAIN RALLY STAGE',
      driftScore: 'DRIFT SCORE',
      perfectDrift: 'PERFECT DRIFT',
      nextCp: 'NEXT CHECKPOINT',
      boost: 'BOOST',
      boostActive: 'ACTIVE',
      gear: 'GEAR',
      speed: 'SPEED',
      reverse: 'R · REVERSE',
      hintDrift: 'DRIFT',
      hintBoost: 'BOOST',
      hintRadio: 'RADIO',
      hintView: 'VIEW',
      hintStage: 'NEW STAGE',
      hintPause: 'MENU',
      settingsBtn: 'SETTINGS',
      cam: { chase: 'CHASE', cockpit: 'COCKPIT' },
      time: { morning: 'MORNING', noon: 'DAYTIME', golden: 'GOLDEN', dusk: 'DUSK', bluehour: 'NIGHT', dawn: 'DAWN' },
      weather: { overcast: 'RAIN', drizzle: 'DRIZZLE', storm_break: 'GODRAY', goldmist: 'GOLDMIST', clear: 'CLEAR', mist: 'MIST', downpour: 'STORM', dusk: 'SHOWERS', dawn: 'HAZE' },
      qual: {
        low:     { name: 'LOW',    desc: 'Light shadows • High FPS' },
        med:     { name: 'MED',    desc: '2x MSAA • 1.5K shadows' },
        high:    { name: 'ULTRA',  desc: '4x MSAA • Wet SSR' },
        xultra: { name: 'XULTRA', desc: '4K shadows • Full SSR' },
      },
      ui: {
        resume: 'RESUME DRIVE', resumeSub: 'Return immediately to the rally stage',
        graphics: 'GRAPHICS', graphicsSub: 'Presets, render scale, shadows & post-FX',
        audio: 'AUDIO & NOTES', audioSub: 'Deep boxer bass, reverb & English co-driver',
        driving: 'DRIVING & HUD', drivingSub: 'Camera, gear shifting, FOV & pace notes',
        language: 'LANGUAGE', languageSub: '简体中文 / English / 日本語',
        newStage: 'NEW STAGE', newStageSub: 'Generate a fresh mountain rally seed',
        gfxTitle: 'GRAPHICS & RENDER PIPELINE',
        audTitle: 'SPATIAL AUDIO & CO-DRIVER',
        drvTitle: 'DRIVING, CAMERA & HUD',
        langTitle: 'INTERFACE LANGUAGE',
        optDpr: 'RENDER SCALE', optShadow: 'SHADOW MAP', optSsr: 'WET SSR REFLECTION', optKuw: 'PAINTERLY KUWAHARA',
        optLens: 'LENS OPTICS', optBloom: 'HDR BLOOM',
        masterVol: 'MASTER VOLUME', engineVol: 'VEHICLE SOUNDS', envVol: 'ENVIRONMENT & NATURE', voiceVol: 'CO-DRIVER (EN)',
        radioVol: 'CAR RADIO BGM', optRadio: 'FM RADIO POWER',
        spatialToggle: 'SPATIAL REVERB & CABIN', optPaceVoice: 'ENGLISH PACE NOTES', optCallTiming: 'PACE CALL TIMING',
        optCam: 'CAMERA VIEW', optFov: 'FIELD OF VIEW', optPaceHud: 'ON-SCREEN PACE BANNER', optHudSway: 'HUD INERTIAL SWAY', optShowFps: 'SHOW FPS COUNTER',
        optGameMode: 'GAME MODE', modeStage: 'RALLY STAGE', modeCruise: 'FREE CRUISE', optMobileCtrl: 'MOBILE TOUCH UI', optMobileAutoGas: 'TOUCH AUTO-GAS',
        roadWetness: 'WETNESS',
        timing: { early: 'EARLY', normal: 'NORMAL', late: 'LATE' },
        on: 'ON', off: 'OFF',
        footResume: 'RESUME', footTabs: 'TABS', footMute: 'MUTE', footView: 'CAMERA',
        footStatus: 'WEBGL2 CEL×REALISTIC RALLY ENGINE // V7',
        space: { outdoor: 'OUTDOOR VALLEY', bridge: 'GORGE BRIDGE', tunnel: 'MOUNTAIN TUNNEL' },
        mic: { chase: 'EXTERIOR CHASE', cockpit: 'INTERIOR CABIN' },
        surf: { gravel: 'GRAVEL', snow: 'ALPINE SNOW', bridge: 'BRIDGE JOINTS', tunnel: 'TUNNEL ASPHALT', mud: 'WATER SPLASH' },
        spaceLbl: 'SPACE', micLbl: 'MIC', surfLbl: 'SURFACE', bassLbl: 'LOW-END',
      },
      segments: {},
    },
    ja: {
      langName: '日本語',
      bootSteps: ['描画エンジンを起動中', 'テクスチャを生成中', '峠道を生成中', '車両を準備中', '森林を生成中', '最初のフレームを描画中', '出走準備完了'],
      bootError: 'ステージを読み込めませんでした', bootGL: 'WebGL 2 が使えません。ハードウェア アクセラレーションを有効にしてください。', bootRetry: '再読み込み',
      brandTitle: 'ヒルパス・トレイル',
      pauseSub: '一時停止 // マウンテン・ラリーステージ',
      driftScore: 'ドリフトスコア',
      perfectDrift: 'パーフェクトドリフト',
      nextCp: '次のチェックポイント',
      boost: 'ブースト',
      boostActive: '加速中',
      gear: 'ギア',
      speed: '速度',
      reverse: 'R · 後退',
      hintDrift: 'ドリフト',
      hintBoost: 'ブースト',
      hintRadio: 'ラジオ',
      hintView: '視点',
      hintStage: '新ステージ',
      hintPause: '設定',
      settingsBtn: '設定',
      cam: { chase: '車外視点', cockpit: '運転席' },
      time: { morning: '朝', noon: '昼', golden: '夕暮れ', dusk: '黄昏', bluehour: '夜間', dawn: '夜明け' },
      weather: { overcast: '雨', drizzle: '小雨', storm_break: '薄明光線', goldmist: '金霧', clear: '快晴', mist: '霧', downpour: '豪雨', dusk: 'にわか雨', dawn: '薄霧' },
      qual: {
        low:     { name: '軽量 LOW',    desc: '軽量シャドウ・速度優先' },
        med:     { name: '標準 MED',    desc: '2x MSAA • 1.5K影' },
        high:    { name: '最高 ULTRA',  desc: '4x MSAA • 濡れSSR' },
        xultra: { name: '次世代 XULTRA', desc: '4K影 • フルSSR' },
      },
      ui: {
        resume: 'ドライブ再開', resumeSub: 'すぐにラリーステージへ戻る',
        graphics: 'グラフィック', graphicsSub: '品質プリセット・解像度・影・ポスト処理',
        audio: '音響＆ペースノート', audioSub: '重低音サウンド・空間残響・英語コドライバー',
        driving: '運転＆HUD', drivingSub: '視点・シフト・視野角・ペース表示',
        language: '表示言語', languageSub: '简体中文 / English / 日本語',
        newStage: '新ステージ生成', newStageSub: '新しい山岳ラリーコースを生成',
        gfxTitle: 'グラフィック＆レンダリング',
        audTitle: '空間音響＆英語コドライバー',
        drvTitle: '運転・視点・HUD',
        langTitle: 'インターフェース言語',
        optDpr: '解像度倍率', optShadow: 'シャドウ解像度', optSsr: '濡れ路面 SSR 反射', optKuw: '絵画調クワハラ処理',
        optLens: 'レンズ光学・水滴', optBloom: 'HDR ブルーム',
        masterVol: 'マスター音量', engineVol: '車両サウンド', envVol: '環境・自然音', voiceVol: 'コドライバー(EN)',
        radioVol: 'カーラジオ BGM', optRadio: 'FM ラジオ電源',
        spatialToggle: '空間残響＆車内遮音', optPaceVoice: '英語ペースノート音声', optCallTiming: 'コールタイミング',
        optCam: 'カメラ視点', optFov: '視野角 (FOV)', optPaceHud: '画面ペースノート表示', optHudSway: 'HUD 慣性揺れ', optShowFps: 'FPS 常時表示',
        optGameMode: 'ゲームモード', modeStage: 'ラリー競技', modeCruise: 'フリー走行', optMobileCtrl: 'モバイル操作UI', optMobileAutoGas: 'オートアクセル',
        roadWetness: '路面水分',
        timing: { early: '早め', normal: '標準', late: '直前' },
        on: 'オン', off: 'オフ',
        footResume: '再開', footTabs: 'タブ切替', footMute: 'ミュート', footView: '視点',
        footStatus: 'WEBGL2 トゥーン×リアル ラリーエンジン // V7',
        space: { outdoor: '屋外山岳', bridge: '渓谷橋梁', tunnel: '山岳トンネル' },
        mic: { chase: '車外マイク', cockpit: '車内コックピット' },
        surf: { gravel: 'グラベル', snow: '雪道・氷雪', bridge: '橋梁ジョイント', tunnel: 'トンネル舗装', mud: '水たまり飛沫' },
        spaceLbl: '空間', micLbl: 'マイク', surfLbl: '路面', bassLbl: '低音ブースト',
      },
      segments: {
        'ALPINE PASS': 'アルプス峠', 'SWITCHBACK CLIMB': 'つづら折り登坂', 'SWITCHBACK PLUNGE': 'つづら折り急降下',
        'RIDGE CREST JUMP': '尾根ジャンプ', 'PINE HAMLET': '松林の集落', 'TIMBER VILLAGE': '木造山村',
        'WILDFLOWER GLEN': '野花の渓谷', 'BASALT GORGE': '玄武岩峡谷', 'VALLEY ROLLERS': '渓谷うねり道',
        'ALPINE PEAK ASCENT': '雪峰アセント', 'SUMMIT PASS CREST': '山頂峠', 'GLACIER SCREE DROP': '氷河ガレ場下り',
        'LAKESIDE LOOP': '湖畔周回路', 'ALPINE LAKESIDE BAY': '高山湖湾', 'LAKESIDE RIVER FORD': '湖畔の浅瀬',
        'CLIFFSIDE CLOUD EDGE': '雲海断崖ロード', 'ABYSS CLIFF PLUNGE': '断崖急降下', 'SKYLINE LEDGE CREST': 'スカイライン尾根',
        'GOLDEN BIRCH VALLEY': '黄金の白樺谷', 'BIRCH CREST CHICANE': '白樺シケイン', 'BIRCH CREEK HOLLOW': '白樺沢',
        'BRICK KILN QUARRY': '赤煉瓦採石場', 'IRON MILL GORGE': '製鉄峡谷', 'QUARRY BENCH CREST': '採石段丘',
        'BAMBOO SHRINE PASS': '竹林神社参道', 'MISTY CEDAR SHRINE': '霧杉の神社', 'TORII VALLEY DROP': '鳥居渓谷下り',
        'CREEK TRUSS BRIDGE': '渓流トラス橋', 'IRON ARCH BRIDGE': '鉄骨アーチ橋', 'QUARRY VIADUCT SPAN': '鉱山高架橋',
        'VALLEY ARCH BRIDGE': '渓谷石橋', 'MOUNTAIN TUNNEL': '山岳岩盤トンネル', 'CEDAR PASS TUNNEL': '杉峠トンネル',
      },
    },
  };

  // =========================================================================
  // 2. Procedural rally audio
  // =========================================================================
  // Exhaust pulse arrival times in one four-stroke cycle. Unequal header
  // lengths give the flat four its paired rumble. Pitch always follows RPM.
  const ENGINE_VOICES = [
    { pulses: [0, .241, .503, .747], body: 145, pipe: 326, edge: .94, crank: .39, turbo: .96 }, // Rally
    { pulses: [0, .251, .500, .748], body: 178, pipe: 453, edge: 1.15, crank: .21, turbo: .82 }, // GT
    { pulses: [0, .227, .493, .739], body: 124, pipe: 263, edge: .77, crank: .52, turbo: .88 }, // Trail
    { pulses: [0, .247, .505, .753], body: 162, pipe: 393, edge: 1.21, crank: .31, turbo: 1.24 }, // Polo
    { pulses: [0, .254, .497, .745], body: 138, pipe: 297, edge: .87, crank: .26, turbo: .74 }, // A3
    { pulses: [0, .185, .502, .691], body: 118, pipe: 254, edge: .92, crank: .44, turbo: 1.1 }, // GC8
    { pulses: [0, .331, .670],       body: 157, pipe: 354, edge: 1.03, crank: .28, turbo: 1.17 }, // Yaris
  ];
  function combustionWave(ctx, voice) {
    // Sum phase-shifted pressure pulses. The browser band-limits the wave
    // at playback. Match energy across cars while preserving crest factor.
    const real = new Float32Array(49), imag = new Float32Array(49);
    const count = voice.pulses.length, strength = [1, .86, .95, .82];
    let energy = 0;
    for (let k = 1; k < real.length; ++k) {
      const order = k / count;
      const rolloff = Math.pow(1 + order * order, -0.58) * Math.exp(-order / (7 * voice.edge));
      for (let i = 0; i < count; i++) {
        const amp = rolloff * strength[i] / count;
        const phase = 2 * Math.PI * k * voice.pulses[i] + Math.atan(order);
        real[k] += Math.cos(phase) * amp;
        imag[k] += Math.sin(phase) * amp;
      }
      if (k === 2) imag[k] += voice.crank * .52;
      energy += real[k] ** 2 + imag[k] ** 2;
    }
    const scale = .46 / Math.sqrt(energy);
    for (let k = 1; k < real.length; ++k) { real[k] *= scale; imag[k] *= scale; }
    return ctx.createPeriodicWave(real, imag, { disableNormalization: true });
  }

  const DEFAULT_VOLUMES = [0.80, 0.50, 0.84, 0.95]; // Master, vehicle, environment, co-driver
  const DEFAULT_RADIO_VOLUME = 0.72;

  class RallyAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.backgrounded = false;
      this.ready = false;
      this.voiceOn = true;
      this.spatialEnabled = true;
      [this.masterVol, this.engineVol, this.envVol, this.voiceVol] = DEFAULT_VOLUMES;
      this.isPaused = false;
      this.speechLang = 'en-US'; // Unified pure English co-driver

      // Smooth acoustic state tracking
      this._lastGear = null;
      this._lastShift = this._lastRelease = -1;
      this._throttleSmooth = 0;
      this._pressure = 0;
      this._waves = [];
      this._lastPitch = 0;
      this._lastJointIdx = -1;
      this._birdTimer = 2.0;
      this._pebbleTimer = 0.14;
      this._rainTickTimer = 0.08;
      this._roofRainTimer = 0.14;
      this._bumpCooldown = 0;
      this._prevBoosting = false;
      this._state = {
        ready: false, muted: false, paused: false, camMode: 'chase',
        tunnel: 0, bridge: 0, rain: 0, wind: 0, birds: 0, water: 0,
        driftRoar: 0, bridgeHum: 0, bassBoostDb: 2.5,
        glassRainLevel: 0, wiperActive: false,
        rpm: 1800, gear: 1, reverbWet: 0, cabinLpfHz: 14000, surface: 'gravel',
        voiceLang: 'en-US',
      };
    }

    _makeSoftClipCurve() {
      const n = 512, curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / (n - 1) - 1;
        // Velvet tube/muffler soft saturation (warm even-harmonic warmth, zero harsh buzz)
        curve[i] = Math.tanh(x * 1.45) * 0.90;
      }
      return curve;
    }

    _makeNoiseBuffers(ctx) {
      const sr = ctx.sampleRate;
      const len = sr * 3, overlap = Math.round(sr * .012);
      this.loopStart = overlap / sr;
      const white = ctx.createBuffer(2, len, sr);
      const pink = ctx.createBuffer(2, len, sr);
      const brown = ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const wd = white.getChannelData(ch);
        const pd = pink.getChannelData(ch);
        const bd = brown.getChannelData(ch);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, lastB = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          wd[i] = w;
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
          b6 = w * 0.115926;
          lastB = (lastB + 0.022 * w) / 1.022;
          bd[i] = lastB * 3.1;
        }
        // Fade the end into the samples preceding the loop's start. This
        // avoids a periodic click in the low-frequency noise layers.
        for (const data of [wd, pd, bd]) {
          for (let i = 0; i < overlap; i++) {
            const w = 0.5 - 0.5 * Math.cos(Math.PI * i / overlap);
            data[len-overlap+i] += (data[i] - data[len-overlap+i]) * w;
          }
        }
      }
      return { white, pink, brown };
    }

    _noise(type) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.bufs[type];
      src.loop = true;
      src.loopStart = this.loopStart;
      // Decouple the wind, road and engine even when sharing one buffer.
      src.start(0, 0.02 + Math.random() * 2.9);
      return src;
    }

    _makeTunnelIR(ctx) {
      // Warm stone tunnel + canyon reflection impulse response (1.65s smooth decay, rich low-mid bloom)
      const sr = ctx.sampleRate;
      const len = Math.floor(sr * 1.65);
      const ir = ctx.createBuffer(2, len, sr);
      const taps = [0.012, 0.025, 0.041, 0.064, 0.092, 0.130];
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          const env = Math.pow(1 - i / len, 2.15) * Math.exp(-t * 1.85);
          const n = (Math.random() * 2 - 1) * env;
          lp = lp * 0.78 + n * 0.22;
          d[i] = lp * 0.48;
        }
        for (let k = 0; k < taps.length; k++) {
          const idx = Math.min(len - 1, Math.floor((taps[k] + ch * 0.005) * sr));
          d[idx] += (0.58 - k * 0.07) * (k % 2 === 0 ? 1 : -0.85);
        }
      }
      return ir;
    }

    _initCtx() {
      if (this.ready) return true;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        const ctx = new AC();
        this.ctx = ctx;
        this.bufs = this._makeNoiseBuffers(ctx);

        // === MASTER BUS (Warm Low-Shelf + Soft High-Roll-Off + Compressor) ===
        this.compressor = ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -14;
        this.compressor.knee.value = 10;
        this.compressor.ratio.value = 3.8;
        this.compressor.attack.value = 0.004;
        this.compressor.release.value = 0.18;

        this.masterBass = ctx.createBiquadFilter();
        this.masterBass.type = 'lowshelf';
        this.masterBass.frequency.value = 95;
        this.masterBass.gain.value = 0.8;

        this.warmShelf = ctx.createBiquadFilter();
        this.warmShelf.type = 'highshelf';
        this.warmShelf.frequency.value = 4200;
        this.warmShelf.gain.value = -5.0;

        this.pauseGain = ctx.createGain();
        this.pauseGain.gain.value = this.isPaused ? 0 : 1;

        this.masterGain = ctx.createGain();
        this.masterGain.gain.value = this.masterVol;

        // Only the music bypasses the settings menu's mute.
        this.driveMix = ctx.createGain();
        this.driveMix.connect(this.pauseGain).connect(this.masterGain);
        const ceiling = ctx.createWaveShaper();
        const curve = new Float32Array(1025);
        for (let i = 0; i < curve.length; i++) {
          const x = i / 512 - 1, a = Math.abs(x);
          curve[i] = a < .76 ? x : Math.sign(x) * (.76 + .18 * Math.tanh((a - .76) / .18));
        }
        ceiling.curve = curve;
        // All sounds, including UI and reverb tails, pass through this last gain.
        // Keep it independent of the player's volume and the pause-menu mix.
        this.outputGate = ctx.createGain();
        this.outputGate.gain.value = this.silenced ? 0 : 1;
        this.masterGain.connect(this.masterBass).connect(this.warmShelf)
          .connect(this.compressor).connect(ceiling).connect(this.outputGate).connect(ctx.destination);

        // === EXTERIOR BUS (Smoothly muffled to ~1180Hz when inside 1st-Person Cockpit!) ===
        this.extLpf = ctx.createBiquadFilter();
        this.extLpf.type = 'lowpass';
        this.extLpf.frequency.value = 14000;
        this.extLpf.Q.value = 0.72;
        this.extGain = ctx.createGain();
        this.extGain.gain.value = 1.0;
        this.extLpf.connect(this.extGain).connect(this.driveMix);

        // === INTERIOR CABIN BUS (Cockpit chassis resonance, roof rain patter, sequential gear whine) ===
        this.intGain = ctx.createGain();
        this.intGain.gain.value = 0.0;
        this.intGain.connect(this.driveMix);
        this.cabEnv = ctx.createGain();
        this.cabEnv.gain.value = this.envVol;
        this.cabEnv.connect(this.intGain);
        this.cabEngine = ctx.createGain();
        this.cabEngine.gain.value = this.engineVol;
        this.cabEngine.connect(this.intGain);

        // === SPATIAL CONVOLVER REVERB (Dramatic Tunnel / Bridge / Canyon Reflections) ===
        this.reverb = ctx.createConvolver();
        this.reverb.buffer = this._makeTunnelIR(ctx);
        this.reverbFilter = ctx.createBiquadFilter();
        this.reverbFilter.type = 'lowpass';
        this.reverbFilter.frequency.value = 900;
        this.reverbFilter.Q.value = 0.7;
        this.reverbWet = ctx.createGain();
        this.reverbWet.gain.value = 0.04;
        this.reverb.connect(this.reverbFilter).connect(this.reverbWet).connect(this.extLpf);

        // Vehicle sounds share one level across powertrain, tires and impacts.
        this.engBus = ctx.createGain();
        this.engBus.gain.value = this.engineVol;

        // Keep subsonic crank energy out of the compressor.
        const lowCut = ctx.createBiquadFilter();
        lowCut.type = 'highpass';
        lowCut.frequency.value = 38;
        lowCut.Q.value = -2;
        this.engBassShelf = ctx.createBiquadFilter();
        this.engBassShelf.type = 'lowshelf';
        this.engBassShelf.frequency.value = 125;
        this.engBassShelf.gain.value = this._state.bassBoostDb;

        this.exhFormant1 = ctx.createBiquadFilter();
        this.exhFormant1.type = 'peaking';
        this.exhFormant1.frequency.value = 145;
        this.exhFormant1.Q.value = 1.4;
        this.exhFormant1.gain.value = 2.8;

        this.exhFormant2 = ctx.createBiquadFilter();
        this.exhFormant2.type = 'peaking';
        this.exhFormant2.frequency.value = 310;
        this.exhFormant2.Q.value = 1.2;
        this.exhFormant2.gain.value = 3.0;

        this.engLpf = ctx.createBiquadFilter();
        this.engLpf.type = 'lowpass';
        this.engLpf.frequency.value = 460;
        this.engLpf.Q.value = -1.8;

        this.engShaper = ctx.createWaveShaper();
        this.engShaper.curve = this._makeSoftClipCurve();
        this.engShaper.oversample = '2x';

        this.power = ctx.createGain();
        this.power.gain.value = 0;
        this.shiftGain = ctx.createGain();
        this.engShaper
          .connect(lowCut)
          .connect(this.engLpf)
          .connect(this.exhFormant1)
          .connect(this.exhFormant2)
          .connect(this.engBassShelf)
          .connect(this.power)
          .connect(this.shiftGain)
          .connect(this.engBus);

        this.engBus.connect(this.extLpf);
        this.engBus.connect(this.reverb);

        // Small variations in cycle duration break up steady, tonal buzzing.
        const flutter = ctx.createBiquadFilter();
        flutter.type = 'lowpass';
        flutter.frequency.value = 32;
        this.jitter = ctx.createGain();
        this.jitter.gain.value = 58;
        this._noise('brown').connect(flutter).connect(this.jitter);
        this.intakePulse = ctx.createGain();

        // Low-frequency air turbulence in the exhaust
        const exhAirSrc = this._noise('brown');
        this.exhAirF = ctx.createBiquadFilter(); this.exhAirF.type = 'lowpass'; this.exhAirF.frequency.value = 105; this.exhAirF.Q.value = 1.2;
        this.exhAirG = ctx.createGain(); this.exhAirG.gain.value = 0;
        exhAirSrc.connect(this.exhAirF).connect(this.exhAirG).connect(this.engBus);

        // Warm intake induction breath (pink noise through RPM-tracking resonant bandpass)
        const intakeSrc = this._noise('pink');
        this.intakeF = ctx.createBiquadFilter(); this.intakeF.type = 'bandpass'; this.intakeF.frequency.value = 280; this.intakeF.Q.value = 1.3;
        this.intakeG = ctx.createGain(); this.intakeG.gain.value = 0;
        intakeSrc.connect(this.intakeF).connect(this.intakePulse).connect(this.intakeG).connect(this.shiftGain);
        // The intake is carried through the firewall even with the windows up.
        const firewall = ctx.createGain();
        firewall.gain.value = .44;
        this.intakeG.connect(firewall).connect(this.cabEngine);
        this.boostF = ctx.createBiquadFilter();
        this.boostF.type = 'bandpass';
        this.boostF.Q.value = .72;
        this.boostG = ctx.createGain();
        this.boostG.gain.value = 0;
        this._noise('white').connect(this.boostF).connect(this.boostG).connect(this.engBus);

        // Delicate Turbo Spool Whistle (soft sine, never piercing)
        this.turboOsc = ctx.createOscillator(); this.turboOsc.type = 'sine'; this.turboOsc.frequency.value = 1650;
        this.turboF = ctx.createBiquadFilter(); this.turboF.type = 'bandpass'; this.turboF.frequency.value = 1950; this.turboF.Q.value = 2.2;
        this.turboG = ctx.createGain(); this.turboG.gain.value = 0.0;
        this.turboOsc.connect(this.turboF).connect(this.turboG).connect(this.engBus);

        // Cockpit Sequential Straight-Cut Gearbox Whine (interior only)
        this.gearOsc = ctx.createOscillator(); this.gearOsc.type = 'triangle'; this.gearOsc.frequency.value = 460;
        this.gearF = ctx.createBiquadFilter(); this.gearF.type = 'bandpass'; this.gearF.frequency.value = 760; this.gearF.Q.value = 2.6;
        this.gearG = ctx.createGain(); this.gearG.gain.value = 0.0;
        this.gearOsc.connect(this.gearF).connect(this.gearG).connect(this.cabEngine);

        this.turboOsc.start(); this.gearOsc.start();

        // === ENVIRONMENT, SURFACE & SPATIAL AMBIENCE BUS ===
        this.envBus = ctx.createGain();
        this.envBus.gain.value = this.envVol;
        this.envBus.connect(this.extLpf);
        this.envBus.connect(this.reverb);

        // 1. Tire roll on gravel / snow / wet asphalt
        const tireSrc = this._noise('pink');
        this.tireF = ctx.createBiquadFilter(); this.tireF.type = 'bandpass'; this.tireF.frequency.value = 540; this.tireF.Q.value = 0.75;
        this.tireG = ctx.createGain(); this.tireG.gain.value = 0.0;
        tireSrc.connect(this.tireF).connect(this.tireG).connect(this.engBus);

        // 2. Loose Gravel Drift Slide Roar (tactile lateral skid shear)
        const driftSrc = this._noise('pink');
        this.driftF = ctx.createBiquadFilter(); this.driftF.type = 'bandpass'; this.driftF.frequency.value = 1150; this.driftF.Q.value = 0.9;
        this.driftG = ctx.createGain(); this.driftG.gain.value = 0.0;
        driftSrc.connect(this.driftF).connect(this.driftG).connect(this.engBus);

        // 3. Wet puddle splash / hydroplane shear
        const splashSrc = this._noise('pink');
        this.splashF = ctx.createBiquadFilter(); this.splashF.type = 'highpass'; this.splashF.frequency.value = 980;
        this.splashG = ctx.createGain(); this.splashG.gain.value = 0.0;
        splashSrc.connect(this.splashF).connect(this.splashG).connect(this.envBus);

        // 4. Bridge Hollow Deck Dual-Mode Structural Resonance (132Hz + 210Hz)
        const bridgeSrc = this._noise('brown');
        this.bridgeF = ctx.createBiquadFilter(); this.bridgeF.type = 'bandpass'; this.bridgeF.frequency.value = 132; this.bridgeF.Q.value = 2.8;
        this.bridgeF2 = ctx.createBiquadFilter(); this.bridgeF2.type = 'peaking'; this.bridgeF2.frequency.value = 218; this.bridgeF2.Q.value = 3.2; this.bridgeF2.gain.value = 6.5;
        this.bridgeG = ctx.createGain(); this.bridgeG.gain.value = 0.0;
        bridgeSrc.connect(this.bridgeF).connect(this.bridgeF2).connect(this.bridgeG).connect(this.envBus);

        // 5. Mountain Wind Rush
        const windSrc = this._noise('pink');
        this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 360; this.windF.Q.value = 0.85;
        this.windG = ctx.createGain(); this.windG.gain.value = 0.0;
        windSrc.connect(this.windF).connect(this.windG).connect(this.envBus);

        // 6. Outdoor Rain Wash
        const rainSrc = this._noise('pink');
        this.rainF = ctx.createBiquadFilter(); this.rainF.type = 'bandpass'; this.rainF.frequency.value = 1550; this.rainF.Q.value = 0.55;
        this.rainG = ctx.createGain(); this.rainG.gain.value = 0.0;
        rainSrc.connect(this.rainF).connect(this.rainG).connect(this.envBus);

        // 7. Interior Cabin Rain-on-Roof/Glass Patter + Deep 82Hz Chassis Rumble
        const cabRainSrc = this._noise('white');
        this.cabRainF = ctx.createBiquadFilter(); this.cabRainF.type = 'bandpass'; this.cabRainF.frequency.value = 2100; this.cabRainF.Q.value = 1.1;
        this.cabRainG = ctx.createGain(); this.cabRainG.gain.value = 0.0;
        cabRainSrc.connect(this.cabRainF).connect(this.cabRainG).connect(this.cabEnv);

        const cabBodySrc = this._noise('brown');
        this.cabBodyF = ctx.createBiquadFilter(); this.cabBodyF.type = 'lowpass'; this.cabBodyF.frequency.value = 92;
        this.cabBodyG = ctx.createGain(); this.cabBodyG.gain.value = 0.0;
        cabBodySrc.connect(this.cabBodyF).connect(this.cabBodyG).connect(this.cabEngine);

        this.wiperF = ctx.createBiquadFilter();
        this.wiperF.type = 'bandpass';
        this.wiperF.Q.value = 1.5;
        this.wiperG = ctx.createGain();
        this.wiperG.gain.value = 0;
        this._noise('pink').connect(this.wiperF).connect(this.wiperG).connect(this.cabEnv);

        // 8. Gorge River / Waterfall Rush (bridges & lakeside)
        const riverSrc = this._noise('pink');
        this.riverF = ctx.createBiquadFilter(); this.riverF.type = 'bandpass'; this.riverF.frequency.value = 680; this.riverF.Q.value = 0.65;
        this.riverG = ctx.createGain(); this.riverG.gain.value = 0.0;
        riverSrc.connect(this.riverF).connect(this.riverG).connect(this.envBus);

        this.ready = true;
        this._state.ready = true;
        return true;
      } catch (e) {
        this.muted = true;
        return false;
      }
    }

    get silenced() { return this.muted || this.backgrounded; }

    async _syncOutput() {
      const silent = this.silenced;
      if (silent) {
        this._lastGear = null;
        // Browser speech and its delayed queue run outside the Web Audio graph.
        this.cancelPaceVoice();
      }
      if (!this.ready || this.ctx.state === 'closed') return;
      const t = this.ctx.currentTime, gain = this.outputGate.gain;
      gain.cancelScheduledValues(t);
      if (silent) gain.setValueAtTime(0, t);
      else gain.setTargetAtTime(1, t, 0.012);
      try {
        if (silent) {
          await this.ctx.suspend();
          // A quick tab switch can return before suspend() has completed.
          if (!this.silenced && this.ctx.state === 'suspended') await this.ctx.resume();
        } else {
          await this.ctx.resume();
        }
      } catch (_) {
        // The gate stays closed in the background. Retry playback on user input.
      }
    }

    setBackgrounded(hidden) {
      if (this.backgrounded === hidden) return;
      this.backgrounded = hidden;
      this._syncOutput();
    }

    setMuted(m) {
      this.muted = !!m;
      if (!this.silenced && !this.ready) this._initCtx();
      this._syncOutput();
      this._state.muted = this.muted;
      return this.muted;
    }

    toggle() { return this.setMuted(!this.muted); }

    ensureUnlocked() {
      if (this.silenced) return false;
      if (!this.ready) this._initCtx();
      if (this.ready && (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted')) {
        this._syncOutput();
      }
      return this.ready;
    }

    _pickEnglishVoice() {
      if (!window.speechSynthesis || !window.speechSynthesis.getVoices) return null;
      const voices = window.speechSynthesis.getVoices();
      if (!voices || !voices.length) return null;
      // Prefer local low-latency en-US / en-GB voice (avoid high-latency cloud voices)
      let v = voices.find((x) => x.localService && /^en[-_]US/i.test(x.lang));
      if (!v) v = voices.find((x) => x.localService && /^en/i.test(x.lang));
      if (!v) v = voices.find((x) => /^en[-_]US/i.test(x.lang));
      if (!v) v = voices.find((x) => /^en/i.test(x.lang));
      return v || null;
    }

    cancelPaceVoice() {
      this._pendingSpeech = null;
      if (this._speechFlushTimer) { clearTimeout(this._speechFlushTimer); this._speechFlushTimer = null; }
      if (this._speechWatchdog) { clearTimeout(this._speechWatchdog); this._speechWatchdog = null; }
      this._speechBusy = false;
      this._currentUtterance = null;
      if (this._onSpeechState) this._onSpeechState(false);
      if (window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    }

    setVolumes(master, engine, env, voice) {
      if (typeof master === 'number') this.masterVol = Math.max(0, Math.min(1, master));
      if (typeof engine === 'number') this.engineVol = Math.max(0, Math.min(1, engine));
      if (typeof env === 'number') this.envVol = Math.max(0, Math.min(1, env));
      if (typeof voice === 'number') this.voiceVol = Math.max(0, Math.min(1, voice));
      if (!this.masterVol || !this.voiceVol) this.cancelPaceVoice();
      if (this.ready && this.ctx) {
        const t = this.ctx.currentTime;
        this.masterGain.gain.setTargetAtTime(this.masterVol, t, 0.05);
        this.engBus.gain.setTargetAtTime(this.engineVol, t, 0.05);
        this.cabEngine.gain.setTargetAtTime(this.engineVol, t, 0.05);
        this.envBus.gain.setTargetAtTime(this.envVol, t, 0.05);
        this.cabEnv.gain.setTargetAtTime(this.envVol, t, 0.05);
      }
    }

    setSpatialEnabled(on) { this.spatialEnabled = !!on; }
    setVoiceEnabled(on) {
      this.voiceOn = !!on;
      if (!this.voiceOn) this.cancelPaceVoice();
    }

    setPaused(isPaused) {
      if (this.isPaused === !!isPaused) return;
      this.isPaused = !!isPaused;
      if (this.isPaused) {
        this._lastGear = null;
        this.cancelPaceVoice();
      }
      this._state.paused = this.isPaused;
      if (!this.ready || !this.ctx) return;
      const t = this.ctx.currentTime, gain = this.pauseGain.gain;
      const level = gain.value;
      gain.cancelScheduledValues(t);
      gain.setValueAtTime(level, t);
      gain.linearRampToValueAtTime(this.isPaused ? 0 : 1, t + (this.isPaused ? 0.025 : 0.08));
    }

    playUiSound(kind) {
      if (!this.ready || this.silenced || this.isPaused || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        if (kind === 'pause') {
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(260, now + 0.10);
          g.gain.setValueAtTime(0.05, now);
          g.gain.exponentialRampToValueAtTime(0.0008, now + 0.12);
        } else if (kind === 'resume') {
          osc.frequency.setValueAtTime(300, now);
          osc.frequency.exponentialRampToValueAtTime(540, now + 0.10);
          g.gain.setValueAtTime(0.05, now);
          g.gain.exponentialRampToValueAtTime(0.0008, now + 0.12);
        } else {
          osc.frequency.setValueAtTime(kind === 'hover' ? 580 : 720, now);
          g.gain.setValueAtTime(kind === 'hover' ? 0.015 : 0.036, now);
          g.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);
        }
        osc.connect(g).connect(this.pauseGain);
        osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (_) {} };
        osc.start(now); osc.stop(now + 0.13);
      } catch (_) {}
    }

    // Short filtered transients use different regions of the shared noise.
    _burst(bus, color, at, startHz, endHz, q, peak, duration) {
      const ctx = this.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.bufs[color];
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.Q.value = q;
      f.frequency.setValueAtTime(startHz, at);
      f.frequency.exponentialRampToValueAtTime(endHz, at + duration);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(peak, at + .003);
      g.gain.exponentialRampToValueAtTime(.0001, at + duration);
      src.connect(f).connect(g).connect(bus);
      src.onended = () => { src.disconnect(); f.disconnect(); g.disconnect(); };
      src.start(at, Math.random() * 2.5, duration);
    }

    triggerGearClunk(up) {
      const now = this.ctx.currentTime;
      const cut = this.shiftGain.gain;
      // Drop torque through the shift, then re-engage it behind the dog click.
      cut.setTargetAtTime(up ? .20 : .46, now, .009);
      cut.setTargetAtTime(1, now + (up ? .064 : .038), .029);
      this._burst(this.engBus, 'white', now + .028, up ? 1700 : 1250, 680, 1.4, .32, .065);
      this._burst(this.engBus, 'brown', now + .038, 164, 68, .95, .83, .115);
      this._burst(this.cabEngine, 'white', now + .041, 2200, 890, 2, .18, .055);
    }

    triggerSuspensionBump(intensity) {
      if (!this.ready || this.silenced || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator(); osc.type = 'sine';
      osc.frequency.setValueAtTime(68 + intensity * 18, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.095);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(Math.min(0.14, 0.055 + intensity * 0.08), now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.11);
      osc.connect(g).connect(this.engBus);
      osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (_) {} };
      osc.start(now); osc.stop(now + 0.12);
    }

    triggerTurboFlutter(intensity) {
      const now = this.ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        this._burst(this.engBus, 'white', now + i * .06, 2540 - i * 250,
          1210 - i * 180, 1.35, .24 * intensity * .62 ** i, .139);
      }
    }

    triggerBridgeJoint(speedNorm, style) {
      if (!this.ready || this.silenced || !this.ctx) return;
      const now = this.ctx.currentTime;
      const delayRear = Math.max(0.045, Math.min(0.13, 2.55 / Math.max(12, speedNorm * 38)));
      const baseHz = style === 'truss' ? 112 : 86;
      for (let a = 0; a < 2; a++) {
        const t0 = now + a * delayRear;
        const osc = this.ctx.createOscillator(); osc.type = 'triangle';
        osc.frequency.setValueAtTime(baseHz, t0);
        osc.frequency.exponentialRampToValueAtTime(36, t0 + 0.072);
        const g = this.ctx.createGain();
        const amp = 0.068 + 0.055 * speedNorm;
        g.gain.setValueAtTime(amp, t0);
        g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.082);
        osc.connect(g).connect(this.engBus);
        osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (_) {} };
        osc.start(t0); osc.stop(t0 + 0.088);
      }
    }

    triggerBirdChirp(level) {
      if (!this.ready || this.silenced || !this.ctx || level < 0.05) return;
      const now = this.ctx.currentTime;
      const notes = 2 + ((Math.random() * 2) | 0);
      const baseF = 2300 + Math.random() * 1400;
      const pan = (Math.random() * 2 - 1) * 0.82;
      const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      if (panner) { panner.pan.value = pan; panner.connect(this.envBus); }
      const dest = panner || this.envBus;
      for (let i = 0; i < notes; i++) {
        const t0 = now + i * (0.09 + Math.random() * 0.04);
        const osc = this.ctx.createOscillator(); osc.type = 'sine';
        const fA = baseF * (0.94 + Math.random() * 0.14);
        const fB = fA * (1.12 + Math.random() * 0.15);
        osc.frequency.setValueAtTime(fA, t0);
        osc.frequency.exponentialRampToValueAtTime(fB, t0 + 0.038);
        osc.frequency.exponentialRampToValueAtTime(fA * 0.96, t0 + 0.078);
        const g = this.ctx.createGain();
        const peak = 0.017 * level;
        g.gain.setValueAtTime(0.0004, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0004, t0 + 0.082);
        osc.connect(g).connect(dest);
        osc.onended = () => { try { osc.disconnect(); g.disconnect(); if (i === notes - 1 && panner) panner.disconnect(); } catch (_) {} };
        osc.start(t0); osc.stop(t0 + 0.088);
      }
    }

    triggerPebbleTick(intensity) {
      const hit = 1400 + Math.random() * 1600;
      this._burst(this.envBus, 'white', this.ctx.currentTime, hit, hit * .68, 2.1, .095 * intensity, .035);
    }

    triggerCabinRainDrop(intensity) {
      if (!this.ready || this.silenced || !this.ctx) return;
      const now = this.ctx.currentTime;
      // Stereo spatialized raindrop impact on laminated windshield / side window glass
      // Combines crisp high-resonance glass ping (1.3-2.7kHz) + warm laminated-glass body thump (320-560Hz)
      const pan = (Math.random() * 2 - 1) * 0.82;
      const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      if (panner) { panner.pan.value = pan; panner.connect(this.cabEnv); }
      const dest = panner || this.cabEnv;

      const ping = this.ctx.createOscillator(); ping.type = 'sine';
      const fHi = 1350 + Math.random() * 1350;
      ping.frequency.setValueAtTime(fHi, now);
      ping.frequency.exponentialRampToValueAtTime(fHi * 0.62, now + 0.024);
      const gHi = this.ctx.createGain();
      gHi.gain.setValueAtTime(0.022 * intensity, now);
      gHi.gain.exponentialRampToValueAtTime(0.0004, now + 0.028);
      ping.connect(gHi).connect(dest);
      ping.onended = () => { try { ping.disconnect(); gHi.disconnect(); } catch (_) {} };
      ping.start(now); ping.stop(now + 0.032);

      const body = this.ctx.createOscillator(); body.type = 'triangle';
      const fLo = 320 + Math.random() * 240;
      body.frequency.setValueAtTime(fLo, now);
      body.frequency.exponentialRampToValueAtTime(fLo * 0.45, now + 0.034);
      const gLo = this.ctx.createGain();
      gLo.gain.setValueAtTime(0.020 * intensity, now);
      gLo.gain.exponentialRampToValueAtTime(0.0004, now + 0.038);
      body.connect(gLo).connect(dest);
      body.onended = () => { try { body.disconnect(); gLo.disconnect(); if (panner) panner.disconnect(); } catch (_) {} };
      body.start(now); body.stop(now + 0.042);
    }

    triggerRoofRainTap(intensity) {
      if (!this.ready || this.silenced || !this.ctx) return;
      const now = this.ctx.currentTime;
      // Soft damped metal-roof rain drumming for immersive enclosed cabin atmosphere
      const osc = this.ctx.createOscillator(); osc.type = 'sine';
      const f0 = 185 + Math.random() * 135;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f0 * 0.48, now + 0.042);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.018 * intensity, now);
      g.gain.exponentialRampToValueAtTime(0.0004, now + 0.048);
      osc.connect(g).connect(this.cabEnv);
      osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (_) {} };
      osc.start(now); osc.stop(now + 0.052);
    }

    triggerBackfire(intensity) {
      const now = this.ctx.currentTime;
      this._burst(this.engBus, 'brown', now, 246, 88, .85, .95 * intensity, .164);
      this._burst(this.engBus, 'white', now, 1030, 320, 1.05, .27 * intensity, .09);
      if (intensity > .63) {
        this._burst(this.engBus, 'brown', now + .06 + Math.random() * .046, 177, 75, 1, .52 * intensity, .12);
      }
    }

    playWallImpact(impactVel, surface) {
      if (!this.ready || this.silenced || !this.ctx || impactVel < 0.8) return;
      try {
        const now = this.ctx.currentTime;
        const mag = Math.min(1.0, impactVel / 10.0);
        // 1. Deep chassis thud (55-120 Hz punch)
        const osc = this.ctx.createOscillator();
        const g1 = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(115 + mag * 40, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
        g1.gain.setValueAtTime(0.16 + mag * 0.23, now);
        g1.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(g1).connect(this.engBus);
        osc.onended = () => { try { osc.disconnect(); g1.disconnect(); } catch (_) {} };
        osc.start(now); osc.stop(now + 0.19);
        // 2. Metallic guardrail / embankment scrape burst
        const src = this.ctx.createBufferSource();
        src.buffer = this.bufs.pink;
        const f = this.ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.setValueAtTime(surface === 'tarmac' ? 1150 : 680, now);
        f.Q.value = 1.3;
        const g2 = this.ctx.createGain();
        g2.gain.setValueAtTime(0.18 + mag * 0.32, now);
        g2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        src.connect(f).connect(g2).connect(this.engBus);
        src.onended = () => { try { src.disconnect(); f.disconnect(); g2.disconnect(); } catch (_) {} };
        src.start(now); src.stop(now + 0.24);
      } catch (_) {}
    }

    _dispatchUtterance(item) {
      if (!item || !this.voiceOn || this.silenced || this.isPaused || !window.speechSynthesis) {
        this._speechBusy = false;
        if (this._onSpeechState) this._onSpeechState(false);
        return false;
      }
      try {
        const phrase = (typeof item.getPhrase === 'function') ? item.getPhrase() : item.phrase;
        if (!phrase) {
          this._speechBusy = false;
          if (this._onSpeechState) this._onSpeechState(false);
          return false;
        }
        const u = new SpeechSynthesisUtterance(phrase);
        u.lang = 'en-US';
        const voice = this._pickEnglishVoice();
        if (voice) u.voice = voice;
        const sp = (typeof item.getSpeedMs === 'function') ? item.getSpeedMs() : (typeof item.speedMs === 'number' ? item.speedMs : 28);
        u.rate = Math.max(1.12, Math.min(1.42, 1.10 + Math.max(0, sp - 20) * 0.009));
        u.pitch = 0.96;
        u.volume = this.voiceVol * this.masterVol;
        this._currentUtterance = u; // Keep strong ref so Chromium GC never kills onend
        this._speechBusy = true;
        if (this._onSpeechState) this._onSpeechState(true);
        if (this._speechWatchdog) clearTimeout(this._speechWatchdog);
        const finish = () => {
          if (this._currentUtterance !== u) return;
          if (this._speechWatchdog) { clearTimeout(this._speechWatchdog); this._speechWatchdog = null; }
          this._currentUtterance = null;
          this._speechBusy = false;
          const next = this._pendingSpeech;
          this._pendingSpeech = null;
          if (next && !this.isPaused && !this.silenced && this.voiceOn) {
            if (!next.expiresAt || performance.now() < next.expiresAt) {
              if (this._dispatchUtterance(next)) return;
            }
          }
          if (this._onSpeechState) this._onSpeechState(false);
        };
        u.onend = finish;
        u.onerror = finish;
        // Watchdog in case browser misses onend event
        this._speechWatchdog = setTimeout(finish, 3400);
        window.speechSynthesis.speak(u);
        return true;
      } catch (_) {
        this._speechBusy = false;
        if (this._onSpeechState) this._onSpeechState(false);
        return false;
      }
    }

    speakPaceNote(englishPhraseOrSpec, priority, speedMs) {
      // Safe 1-slot Co-Driver dispatcher with dispatch-time live phrase evaluation
      if (!this.voiceOn || !this.voiceVol || !this.masterVol || this.silenced || this.isPaused || !englishPhraseOrSpec || !window.speechSynthesis) return false;
      const item = (typeof englishPhraseOrSpec === 'object')
        ? Object.assign({ expiresAt: performance.now() + 2400 }, englishPhraseOrSpec)
        : { phrase: englishPhraseOrSpec, speedMs, expiresAt: performance.now() + 2400 };
      const busy = !!(this._speechBusy || window.speechSynthesis.speaking || window.speechSynthesis.pending);
      if (busy) {
        if (priority) {
          // Urgent danger/hairpin: cancel current speech, wait 60ms for Chrome/Edge flush, then speak
          this.cancelPaceVoice();
          this._speechBusy = true;
          this._speechFlushTimer = setTimeout(() => {
            this._speechFlushTimer = null;
            this._dispatchUtterance(item);
          }, 60);
          return true;
        }
        // Normal call while busy: replace single pending slot (zero queue pileup!)
        this._pendingSpeech = item;
        return true;
      }
      return this._dispatchUtterance(item);
    }

    triggerChime(englishPhrase) {
      if (this.isPaused) return;
      if (this.ready && !this.silenced && this.ctx) {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator(); osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.07);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.042, now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
        osc.connect(g).connect(this.pauseGain);
        osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (_) {} };
        osc.start(now); osc.stop(now + 0.23);
      }
      if (englishPhrase) this.speakPaceNote(englishPhrase, false);
    }

    _engineTone(car, t, rpm) {
      const model = car.modelId | 0;
      const engine = car.setup?.engine | 0;
      const exhaust = car.setup?.exhaust | 0;
      const prev = this._tone;
      if (prev && prev.model === model && prev.engine === engine && prev.exhaust === exhaust) return prev;
      const voice = ENGINE_VOICES[model] || ENGINE_VOICES[0];
      if (!prev || prev.model !== model) {
        // Crossfade at car selection. Parts retune the running engine in place.
        if (prev) {
          const { osc, gate } = prev;
          gate.gain.setTargetAtTime(0, t, .022);
          osc.onended = () => {
            this.jitter.disconnect(osc.detune);
            osc.disconnect();
            gate.disconnect();
          };
          osc.stop(t + .16);
        }
        const osc = this.ctx.createOscillator(), gate = this.ctx.createGain();
        osc.setPeriodicWave(this._waves[model] ||= combustionWave(this.ctx, voice));
        osc.frequency.value = rpm / 120;
        gate.gain.value = 0;
        gate.gain.setTargetAtTime(1, t, .033);
        this.jitter.connect(osc.detune);
        osc.connect(gate).connect(this.engShaper);
        gate.connect(this.intakePulse.gain);
        osc.start(t);
        this._tone = { model, osc, gate };
        this._lastGear = null;
        this._pressure = 0;
      }

      const torque = engine === 1, turbo = engine === 2;
      const single = exhaust === 1, twin = exhaust === 2;
      this.exhFormant1.frequency.setTargetAtTime(voice.body + (single ? -18 : twin ? 14 : 0) - (torque ? 12 : 0), t, .085);
      this.exhFormant2.frequency.setTargetAtTime(voice.pipe + (single ? -42 : twin ? 83 : 0), t, .085);
      return Object.assign(this._tone, {
        engine, exhaust,
        brightness: voice.edge * (single ? .76 : twin ? 1.23 : 1),
        air: (single ? 1.27 : twin ? .9 : 1) * (torque ? 1.18 : 1),
        intake: turbo ? 1.35 : torque ? .86 : 1,
        spool: voice.turbo * (turbo ? 1.45 : torque ? .72 : 1),
      });
    }

    _driveSound(car, telemetry, spN, t, h) {
      const { rpm, gear, rpmNorm: rev, manual } = telemetry;
      const tone = this._engineTone(car, t, rpm);
      const boost = !!car.boosting;
      const pedal = car.reversing ? car.reversePedal : car.prevThrottle;
      const demand = boost ? 1 : Math.min(1, Math.max(0, pedal || 0));
      const engaged = this._lastGear > 0 && gear > 0 && !car.showroom;
      const shift = engaged && gear !== this._lastGear && t - this._lastShift > .15;
      const up = shift && gear > this._lastGear;
      const lift = this._lastDemand > .55 && demand < .2;
      const release = engaged && (lift || car.backfireEvent || (this._prevBoosting && !boost));
      if (shift) {
        this.triggerGearClunk(up);
        this._lastShift = t;
        this._blip = !up && spN > .12;
      }
      // The same frame can contain a shift, throttle lift and end of boost.
      // Vent once using the charge *before* the pedal was released.
      if ((release || up) && t - this._lastRelease > .18) {
        if (this._pressure > .18) this.triggerTurboFlutter(Math.min(1, this._pressure * tone.spool));
        if (release && spN > .25 && (car.backfireEvent || this._prevBoosting)) {
          this.triggerBackfire(Math.min(1, (.35 + .59 * this._pressure) * tone.air));
        }
        this._pressure *= .32;
        this._lastRelease = t;
      }
      this._prevBoosting = boost;
      this._lastDemand = demand;
      this._lastGear = gear;

      const blip = this._blip ? Math.exp(-(t - this._lastShift) * 18) : 0;
      const charge = demand * Math.max(0, (rev - .22) * .98) + (boost ? .36 : 0);
      this._pressure += (charge - this._pressure) * (1 - Math.exp(-h * (charge > this._pressure ? 5.8 : 12)));
      this._throttleSmooth += (demand - this._throttleSmooth) * (1 - Math.exp(-h * 19));
      // Let the engine unload before the gear click without faking a pedal
      // release (which would also fire the turbo and backfire effects).
      const load = Math.max(this._throttleSmooth * (car.shiftTarget ? car.clutch : 1), blip * .8);
      const idle = Math.max(0, 1 - spN * 10) * (1 - load);
      const lope = idle * (.016 * Math.sin(t * 12) + .009 * Math.sin(t * 20.7));
      const limiting = manual && rev >= .986 && demand > .8;
      const cut = limiting ? .72 + .28 * Math.cos(t * 48) : 1;
      // RPM / 120 = one combustion cycle per two crank revolutions.
      tone.osc.frequency.setTargetAtTime(rpm / 120 * (1 + lope + .035 * blip), t, shift ? .024 : .039);
      this.power.gain.setTargetAtTime((.153 + .072 * rev + .24 * load + (boost ? .048 : 0)) * cut, t, limiting ? .009 : .029);
      const cutoff = 295 + rev * (760 + 910 * load) + load * 415;
      this.engLpf.frequency.setTargetAtTime(cutoff * tone.brightness, t, .046);
      this.exhAirF.frequency.setTargetAtTime(92 + 136 * rev + load * 55, t, .065);
      this.exhAirG.gain.setTargetAtTime((.034 + load * .106) * tone.air, t, .05);
      this.intakeF.frequency.setTargetAtTime(310 + rev * 1020, t, .052);
      this.intakeG.gain.setTargetAtTime((.04 + load * (.25 + rev * .23)) * tone.intake, t, .034);

      // Boost adds intake rush. Spool inertia carries the whistle through lifts.
      const spool = Math.min(1.2, this._pressure * tone.spool);
      const hz = 890 + 1190 * rev + 770 * spool;
      this.boostF.frequency.setTargetAtTime(590 + 950 * rev, t, .065);
      this.boostG.gain.setTargetAtTime(boost ? .118 : 0, t, boost ? .045 : .085);
      this.turboOsc.frequency.setTargetAtTime(hz, t, .09);
      this.turboF.frequency.setTargetAtTime(hz, t, .12);
      this.turboG.gain.setTargetAtTime(.012 * spool, t, .062);
      const whine = 180 + 690 * spN + (gear < 0 ? 320 : 145 * rev);
      this.gearOsc.frequency.setTargetAtTime(whine, t, .052);
      this.gearF.frequency.setTargetAtTime(whine, t, .063);
      this.gearG.gain.setTargetAtTime(spN * (.009 + load * .012), t, .064);
    }

    update(car, env, camMode, dt) {
      if (!this._dtReuse) this._dtReuse = {};
      const telemetry = PV.getDrivetrainTelemetry(car, this._dtReuse);
      const { rpm, gear } = telemetry;
      const spN = Math.min(1, Math.abs(car.speed || 0) / 38);
      const tunnel = env ? (env.tunnel || 0) : 0;
      const bridge = env ? (env.bridge || 0) : 0;
      const outdoor = Math.max(0, 1.0 - tunnel);
      const rainLevel = PV.rainFraction() * outdoor;
      const windLevel = Math.min(1, (.10 + spN ** 1.5 * .86) * (.45 + (env?.exposure ?? .5) * .55)) * outdoor;
      const birdLevel = (env?.forestFactor || 0) * outdoor * Math.max(0, 1 - rainLevel * 1.45) * (1 - spN * .62);
      const waterLevel = (env?.waterNearby || 0) * outdoor;
      const surface = car.surfaceType || 'gravel';
      const wet = car.roadWetness || 0;
      const contact = car.airborne ? 0 : spN;
      const driftMag = Math.abs(car.driftAngle || 0);
      const slip = Math.max((driftMag - .045) * 3.1, car.understeer || 0, (car.driftBlend || 0) * .64);
      const driftRoar = Math.min(1, Math.max(0, slip)) * Math.min(1, contact * 2.5);
      const bridgeHum = bridge * spN;
      const isCockpit = camMode === 'cockpit';
      const reverbTarget = this.spatialEnabled ? Math.min(0.86, 0.04 + tunnel * 0.76 + bridge * 0.32) : 0.0;
      const cabinLpfTarget = (this.spatialEnabled && isCockpit) ? 1180 : 14000;

      // Update live telemetry state (always current for UI & QA)
      const st = this._state;
      st.camMode = camMode;
      st.tunnel = +tunnel.toFixed(3);
      st.bridge = +bridge.toFixed(3);
      st.rain = +rainLevel.toFixed(3);
      st.wind = +windLevel.toFixed(3);
      st.birds = +birdLevel.toFixed(3);
      st.water = +waterLevel.toFixed(3);
      st.driftRoar = +driftRoar.toFixed(3);
      st.bridgeHum = +bridgeHum.toFixed(3);
      st.glassRainLevel = +(isCockpit ? rainLevel : 0).toFixed(3);
      st.wiperActive = !!(isCockpit && car.wiperPhase);
      st.rpm = Math.round(rpm);
      st.gear = gear;
      st.reverbWet = +reverbTarget.toFixed(3);
      st.cabinLpfHz = cabinLpfTarget;
      st.surface = tunnel > .35 ? 'tunnel' : bridge > .35 ? 'bridge' : surface;

      if (!this.ready || this.silenced || !this.ctx || this.isPaused) return;

      const t = this.ctx.currentTime;
      const h = Math.min(.1, Math.max(.001, dt || .016));
      this._driveSound(car, telemetry, spN, t, h);
      const speaking = !!(this._speechBusy && this.voiceVol && this.voiceOn);
      if (this._ducking !== speaking) {
        this._ducking = speaking;
        this.driveMix.gain.setTargetAtTime(speaking ? .55 : 1, t, speaking ? .035 : .21);
      }

      // Suspension bump thud on rapid pitch/crest delta
      this._bumpCooldown -= h;
      const pitchNow = car.pitch || 0;
      const pitchRate = Math.abs(pitchNow - this._lastPitch) / h;
      this._lastPitch = pitchNow;
      if (this._wasAirborne && !car.airborne) {
        if (car.landingImpact > .05) this.triggerSuspensionBump(car.landingImpact);
        this._bumpCooldown = .35;
      } else if (!car.airborne && pitchRate > 0.32 && spN > 0.30 && this._bumpCooldown <= 0) {
        this.triggerSuspensionBump(Math.min(1.0, (pitchRate - 0.32) * 1.4));
        this._bumpCooldown = 0.28;
      }

      this._wasAirborne = car.airborne;

      // 2. Unmistakable Smooth Perspective Switch (Cockpit Cabin vs Exterior Chase)
      this.extLpf.frequency.setTargetAtTime(cabinLpfTarget, t, 0.18);
      this.extGain.gain.setTargetAtTime((this.spatialEnabled && isCockpit) ? 0.62 : 1.0, t, 0.18);
      this.intGain.gain.setTargetAtTime((this.spatialEnabled && isCockpit) ? 1.0 : 0.0, t, 0.18);

      // 3. Dramatic Smooth Spatial Reverb (Outdoor -> Bridge -> Tunnel)
      this.reverbWet.gain.setTargetAtTime(reverbTarget, t, 0.22);
      this.reverbFilter.frequency.setTargetAtTime(tunnel > 0.25 ? 520 : (bridge > 0.25 ? 920 : 1200), t, 0.22);

      // Different tire contact spectra. A narrow band on asphalt widens
      // into a softer slide as traction breaks on loose or wet ground.
      const paved = surface === 'tarmac', snow = surface === 'snow', loose = surface === 'mud';
      const depth = car.puddleIntensity || 0;
      const rollHz = paved ? 410 : snow ? 280 : loose ? 355 : 635;
      const sport = car.setup?.tires === 1, rainTire = car.setup?.tires === 2;
      const roll = (paved ? .085 : snow ? .125 : loose ? .23 : .16) * (sport ? .88 : rainTire ? 1.14 : 1);
      this.tireF.frequency.setTargetAtTime(rollHz * (.64 + .67 * spN) + driftRoar * 245, t, .078);
      this.tireG.gain.setTargetAtTime(contact * roll * (1 - .46 * depth), t, .06);
      const scrubHz = paved ? 810 + 330 * driftRoar + 54 * Math.sin(t * 23) : snow ? 490 : loose ? 680 : 1110;
      this.driftF.frequency.setTargetAtTime(scrubHz + spN * 275 + (sport ? 112 : rainTire ? -82 : 0), t, .038);
      this.driftF.Q.setTargetAtTime(paved ? 10 - wet * 6 : .84, t, .06);
      this.driftG.gain.setTargetAtTime(driftRoar * (paved ? .97 : snow ? .22 : .45) * (1 - wet * .48), t, .038);
      // Road film persists as rain stops. Spray responds faster than wind.
      this.splashF.frequency.setTargetAtTime(1650 - 1070 * depth, t, .064);
      this.splashG.gain.setTargetAtTime(contact * ((rainTire ? .105 : .079) * wet + .33 * depth), t, .046);
      this.bridgeG.gain.setTargetAtTime(bridgeHum * .21, t, .11);

      if (bridge > 0.25 && spN > 0.15) {
        const jIdx = Math.floor((car.s || 0) / 18.0);
        if (jIdx !== this._lastJointIdx) {
          this._lastJointIdx = jIdx;
          this.triggerBridgeJoint(spN, env ? env.bridgeStyle : 'truss');
        }
      } else {
        this._lastJointIdx = -1;
      }

      // Gravel pebbles under fenders
      this._pebbleTimer -= h;
      if (this._pebbleTimer <= 0 && (surface === 'gravel' || loose) && contact > .15) {
        if (loose || driftRoar > .16 || Math.random() < .26) {
          this.triggerPebbleTick(Math.min(1, spN * 0.55 + driftMag * 1.3));
        }
        this._pebbleTimer = 0.075 + Math.random() * (driftMag > 0.14 ? 0.09 : 0.25);
      }

      // 5. Wind, Rain (Outdoor + Cockpit Roof), Gorge River & Forest Birdsong
      this.windF.frequency.setTargetAtTime(240 + windLevel * 420, t, 0.22);
      this.windG.gain.setTargetAtTime(windLevel * .15, t, 0.22);
      this.rainG.gain.setTargetAtTime(rainLevel * .109, t, 0.24);
      this.cabRainG.gain.setTargetAtTime(rainLevel * .064, t, 0.20);
      this.cabBodyG.gain.setTargetAtTime(0.015 + spN * 0.064, t, 0.14);
      this.riverG.gain.setTargetAtTime(waterLevel * 0.054, t, 0.26);

      this._rainTickTimer -= h;
      if (this._rainTickTimer <= 0 && isCockpit && rainLevel > 0.12) {
        this.triggerCabinRainDrop(rainLevel);
        this._rainTickTimer = (0.042 + Math.random() * 0.11) / Math.max(0.28, rainLevel);
      }
      this._roofRainTimer -= h;
      if (this._roofRainTimer <= 0 && isCockpit && rainLevel > 0.18) {
        this.triggerRoofRainTap(rainLevel);
        this._roofRainTimer = (0.09 + Math.random() * 0.18) / Math.max(0.30, rainLevel);
      }
      // Cosine sweep position gives a sine velocity. Ease to silence at
      // both reversals, including the last return after the rain stops.
      const phase = car.wiperPhase || 0;
      this.wiperF.frequency.setTargetAtTime(785 - Math.cos(phase) * 245, t, .045);
      this.wiperG.gain.setTargetAtTime(Math.abs(Math.sin(phase)) * (.048 + .068 * rainLevel), t, .033);

      this._birdTimer -= h;
      if (this._birdTimer <= 0) {
        if (birdLevel > 0.16) this.triggerBirdChirp(birdLevel);
        this._birdTimer = 2.4 + Math.random() * 3.8;
      }
    }

    getState() {
      return { ...this._state, backgrounded: this.backgrounded, contextState: this.ctx?.state || 'idle' };
    }
  }

  // =========================================================================
  // 3. MINIMALIST STAGE RALLY PACE-NOTE ENGINE (ENGLISH VOICE + TWO-CARD QUEUE)
  // =========================================================================
  const PACE_SVG = {
    hairpin_L: '<path d="M24 30 V13 C24 8 13 8 13 13 V25 M8 20 L13 26 L18 20"/>',
    hairpin_R: '<path d="M12 30 V13 C12 8 23 8 23 13 V25 M18 20 L23 26 L28 20"/>',
    square_L:  '<path d="M25 30 V15 H10 M15 9 L9 15 L15 21"/>',
    square_R:  '<path d="M11 30 V15 H26 M21 9 L27 15 L21 21"/>',
    sharp_L:   '<path d="M26 30 V17 L9 10 M12 18 L8 10 L16 6"/>',
    sharp_R:   '<path d="M10 30 V17 L27 10 M24 18 L28 10 L20 6"/>',
    med_L:     '<path d="M24 30 V18 L12 10 M11 17 L11 9 L19 10"/>',
    med_R:     '<path d="M12 30 V18 L24 10 M17 10 L25 9 L25 17"/>',
    fast_L:    '<path d="M21 30 V17 L15 9 M11 15 L14 8 L21 11"/>',
    fast_R:    '<path d="M15 30 V17 L21 9 M15 11 L22 8 L25 15"/>',
    crest:     '<path d="M5 24 Q18 9 31 24 M14 14 L18 9 L22 14"/>',
    drop:      '<path d="M6 12 L18 26 L30 12 M13 21 L18 27 L23 21"/>',
    jump:      '<path d="M5 27 L16 20 V27 H5 M20 17 L28 9 M20 9 H28 V17"/>',
    bridge:    '<path d="M4 21 H32 M8 21 V10 L18 17 L28 10 V21 M10 22 V28 M26 22 V28"/>',
    tunnel:    '<path d="M8 29 V17 A10 10 0 0 1 28 17 V29 M14 29 V20 A4 4 0 0 1 22 20 V29"/>',
    water:     '<path d="M5 22 Q11 16 18 22 T31 22 M5 28 Q11 22 18 28 T31 28"/>',
    straight:  '<path d="M18 30 V9 M11 15 L18 8 L25 15"/>',
  };

  class PaceNoteEngine {
    constructor(audio) {
      this.audio = audio;
      this.bannerEnabled = true;
      this.timing = 'normal'; // 'early' | 'normal' | 'late'
      this._calledIds = new Set();
      this._calledHistory = [];
      this._events = [];
      this._lastScanS = -999;
      this._lastSegment = null;
      this._lastSpokenTime = -99;
      this._spokenCount = 0;
      this._lastSpokenPhrase = '';
      this._prevSpeedMs = 0;
      this._accelMs2 = 0;
      this._smoothLookaheadM = 160;
      this._active = {
        key: 'straight', call: 'FLAT OUT', mod: '', dist: 100,
        sev: 'fast', icon: 'straight', dirCode: '', grade: 6, vSafe: 50,
        overspeed: false, tta: 9.9, progress: 0,
        nextCall: '', nextDist: 0, nextIcon: '', nextChained: false,
        spokenText: '', voiceLang: 'en-US', bannerVisible: false,
        lookaheadM: 0, eventCount: 0, spokenCount: 0,
      };
      this._elBanner = document.getElementById('paceBanner');
      this._template = document.getElementById('paceTemplate');
      this._cards = new Map();
    }

    setTiming(mode) {
      this.timing = (mode === 'early' || mode === 'late') ? mode : 'normal';
    }

    setBannerEnabled(on) {
      this.bannerEnabled = !!on;
      this._elBanner.hidden = !this.bannerEnabled;
      if (!on) this._clearCards();
    }

    _clearCards() {
      this._cards.clear();
      this._elBanner.querySelectorAll('.pace-card').forEach(el => el.remove());
      this._active.bannerVisible = false;
    }

    reset() {
      this._lastSimTime = undefined;
      this._calledIds.clear();
      this._calledHistory = [];
      this._events = [];
      this._lastScanS = -999;
      this._lastSegment = null;
      this._lastSpokenTime = -99;
      this._spokenCount = 0;
      this._lastSpokenPhrase = '';
      this._prevSpeedMs = 0;
      this._accelMs2 = 0;
      this._smoothLookaheadM = 160;
      this.standBy(true);
    }

    // Grade complete segments, so the entry, apex and direction never depend
    // on the position of the scan window or the driver's speed.
    _corner({ sStart, sApex, sEnd, angle }, peakK, firstHalfK, secondHalfK, startsS, crestFlag) {
      const metric = Math.abs(angle);
      // RH Y-up: positive dyaw/ds turns LEFT, negative dyaw/ds turns RIGHT
      const sign = Math.sign(angle);
      const dir = sign > 0 ? 'LEFT' : 'RIGHT';
      const dirWord = sign > 0 ? 'left' : 'right';
      const dirCode = sign > 0 ? 'L' : 'R';
      let grade = 6, vSafe = 49.0, sev = 'fast', icon = `fast_${dirCode}`, call = `6 ${dir}`, shortCall = `6${dirCode}`, phraseCore = `six ${dirWord}`, prio = 1;
      if (metric > 2.35 || peakK > 0.032) {
        grade = 0; vSafe = 15.5; sev = 'danger'; icon = `hairpin_${dirCode}`; call = `HAIRPIN ${dir}`; shortCall = `HP${dirCode}`; phraseCore = `hairpin ${dirWord}, caution`; prio = 4;
      } else if (Math.abs(metric - Math.PI / 2) < .015) {
        grade = 1; vSafe = 19.5; sev = 'danger'; icon = `square_${dirCode}`; call = `90° ${dir}`; shortCall = `90°${dirCode}`; phraseCore = `square ${dirWord}`; prio = 4;
      } else if (metric > 0.72 || peakK > 0.022) {
        grade = 1; vSafe = 19.5; sev = 'danger'; icon = `sharp_${dirCode}`; call = `1 ${dir}`; shortCall = `1${dirCode}`; phraseCore = `one ${dirWord}, caution`; prio = 4;
      } else if (metric > 0.50 || peakK > 0.015) {
        grade = 2; vSafe = 24.5; sev = 'sharp'; icon = `sharp_${dirCode}`; call = `2 ${dir}`; shortCall = `2${dirCode}`; phraseCore = `two ${dirWord}`; prio = 3;
      } else if (metric > 0.34 || peakK > 0.0105) {
        grade = 3; vSafe = 29.5; sev = 'sharp'; icon = `med_${dirCode}`; call = `3 ${dir}`; shortCall = `3${dirCode}`; phraseCore = `three ${dirWord}`; prio = 2;
      } else if (metric > 0.21 || peakK > 0.0068) {
        grade = 4; vSafe = 34.5; sev = 'medium'; icon = `med_${dirCode}`; call = `4 ${dir}`; shortCall = `4${dirCode}`; phraseCore = `four ${dirWord}`; prio = 2;
      } else if (metric > 0.14) {
        grade = 5; vSafe = 40.5; sev = 'fast'; icon = `fast_${dirCode}`; call = `5 ${dir}`; shortCall = `5${dirCode}`; phraseCore = `five ${dirWord}`; prio = 1;
      }

      let mod = '';
      const tightens = secondHalfK > firstHalfK * 1.32 && secondHalfK > 0.006;
      const opens = firstHalfK > secondHalfK * 1.42 && firstHalfK > 0.008;
      if (startsS) { mod = 'S BEND'; }
      else if (tightens) { mod = 'TIGHTENS'; phraseCore += ', tightens'; vSafe = Math.max(14.0, vSafe - 2.5); }
      else if (crestFlag) { mod = 'OVER CREST'; phraseCore += ', over crest'; vSafe = Math.max(15.0, vSafe - 2.0); }
      else if (sEnd - sStart >= 104) { mod = 'LONG'; phraseCore += ', long'; }
      else if (opens) { mod = 'OPENS'; phraseCore += ', opens'; }
      else if (grade <= 1) { mod = 'CAUTION'; }

      return {
        id: 'c_' + dirCode + '_' + Math.round(sStart),
        kind: 'corner', grade, dirCode, vSafe, sStart, sApex, sEnd,
        call, shortCall, mod, sev, icon, phraseCore, priority: prio,
      };
    }

    _scanTrackEvents(car, track, horizonM) {
      const events = [];
      const feature = (icon, call, phraseCore, sStart, sEnd, vSafe, priority) => {
        events.push({
          id: icon + '_' + Math.round(sStart), icon, call, shortCall: call, phraseCore,
          kind: icon, grade: 4, dirCode: '', mod: '', sev: 'hazard', priority,
          sStart, sApex: sStart + 8, sEnd, vSafe,
        });
      };
      for (const seg of track.segments) {
        const pts = seg.pts;
        if (seg.sEnd < car.s - 36 || seg.sStart > car.s + horizonM) continue;
        if (seg.surfMode === 2) {
          feature('tunnel', 'TUNNEL', 'tunnel, keep center', pts[2].s, pts[pts.length - 3].s, 36, 3);
        } else if (seg.surfMode === 1) {
          feature('bridge', 'BRIDGE', 'narrow bridge', seg.sStart, seg.sEnd, 33, 3);
        } else if (seg.ford) {
          feature('water', 'WATER SPLASH', 'water splash, keep straight', seg.ford.start, seg.ford.end, 29, 3);
        } else if (seg.jumpS != null) {
          feature('straight', 'STRAIGHT', 'straight', seg.sStart, seg.jumpS - 45, 52, 1);
          feature('jump', 'JUMP', 'jump, keep straight', seg.jumpS, seg.jumpS + 48, 33, 3);
        } else if (seg.bends) {
          // The two arcs of a planned S are separate calls, even at low speed.
          for (const bend of seg.bends) {
            events.push(this._corner(bend, 1 / bend.radius, 0, 0, seg.bends.length === 2 && bend === seg.bends[0], false));
          }
        } else {
          // Group contiguous signed changes of heading on the unplanned spline.
          // In this right-handed track frame, increasing yaw means a left turn.
          let i = 0;
          while (i < pts.length - 1) {
            const start = i, sign = Math.sign(pts[i].curv);
            if (Math.abs(pts[i].curv) < .0011) { i++; continue; }
            let peak = start;
            while (i < pts.length - 1 && pts[i].curv * sign >= .0011) {
              if (Math.abs(pts[i].curv) > Math.abs(pts[peak].curv)) peak = i;
              i++;
            }
            const angle = pts[i].yaw - pts[start].yaw;
            const peakK = Math.abs(pts[peak].curv);
            if (peakK < .0026 || Math.abs(angle) < .095) continue;
            const mid = (start + i) / 2;
            let first = 0, second = 0, crest = false;
            for (let j = start; j < i; j++) {
              const k = Math.abs(pts[j].curv);
              if (j < mid) first = Math.max(first, k);
              else second = Math.max(second, k);
              if (pts[j].pitch > 0 && pts[j+1].pitch <= 0 && seg.elevProfile === 'crest_jump') crest = true;
            }
            events.push(this._corner({sStart: pts[start].s, sApex: pts[peak].s, sEnd: pts[i].s, angle},
              peakK, first, second, false, crest));
          }
        }
      }

      const queue = [];
      for (const ev of events) {
        if (ev.sEnd < car.s - 36 || ev.sStart > car.s + horizonM) continue;
        const last = queue[queue.length - 1];
        if (!last || ev.sStart - last.sStart >= 16) queue.push(ev);
        else if (ev.priority > last.priority) queue[queue.length - 1] = ev;
      }
      return queue;
    }

    // Keep a card's DOM identity as it moves from the queue to the centre.
    _showCard(ev, distance, preview, progress) {
      let card = this._cards.get(ev.id);
      if (!card) {
        const el = this._template.content.firstElementChild.cloneNode(true);
        el.querySelector('.pace-icon').innerHTML = PACE_SVG[ev.icon] || PACE_SVG.straight;
        el.classList.toggle('preview', preview);
        this._elBanner.appendChild(el);
        card = { el, dist: el.querySelector('text'), stroke: el.querySelector('.pace-progress') };
        this._cards.set(ev.id, card);
      }
      card.el.classList.toggle('preview', preview);
      const metres = distance + 'm';
      if (card.dist.textContent !== metres) {
        card.dist.textContent = metres;
        card.el.setAttribute('aria-label', ev.call + ' ' + metres);
      }
      if (!preview) card.stroke.style.strokeDashoffset = 100 * (1 - progress);
    }

    _renderCards(current, next, note) {
      for (const [key, card] of this._cards) {
        if (key === current?.id || key === next?.id) continue;
        this._cards.delete(key);
        card.el.setAttribute('aria-hidden', 'true');
        card.stroke.style.strokeDashoffset = 0;
        card.el.classList.add('passed');
        setTimeout(() => card.el.remove(), 330);
      }
      if (current) this._showCard(current, note.dist, false, note.progress);
      if (next) this._showCard(next, note.nextDist, true, 0);
    }

    standBy(force = false) {
      if (!force && this._active.key === 'stopped') return this._active;
      this.audio.cancelPaceVoice();
      this._active = {
        key: 'stopped', call: 'STAND BY', mod: '', dist: 0,
        sev: 'fast', icon: 'straight', dirCode: '', grade: 6, vSafe: 50,
        overspeed: false, tta: 9.9, progress: 0,
        nextCall: '', nextDist: 0, nextIcon: '', nextChained: false,
        spokenText: '', voiceLang: 'en-US', bannerVisible: false,
        lookaheadM: 0, eventCount: this._events.length, spokenCount: this._spokenCount,
      };
      this._clearCards();
      return this._active;
    }

    update(car, track, simTime) {
      const speedMs = Math.max(0, car.speed || 0);
      const dtSim = (this._lastSimTime !== undefined) ? Math.max(0.001, Math.min(0.1, simTime - this._lastSimTime)) : 0.016;
      this._lastSimTime = simTime;

      // Smoothed longitudinal acceleration for speed-change anticipation (boosting / heavy braking)
      const instAccel = (speedMs - this._prevSpeedMs) / dtSim;
      this._prevSpeedMs = speedMs;
      this._accelMs2 += (Math.max(-22, Math.min(22, instAccel)) - this._accelMs2) * Math.min(1, dtSim * 6.0);

      // Use a small restart margin to avoid flickering when creeping forward.
      const minSpeed = this._active.key === 'stopped' ? 5 : 4.5;
      if (car.reversing || this.audio.isPaused || car.showroom || speedMs < minSpeed) {
        if (car.reversing) this._lastSegment = null;
        return this.standBy();
      }

      // Kinematic speed-adaptive lookahead (compensates for acceleration + braking distance)
      const leadSec = this.timing === 'early' ? 4.9 : (this.timing === 'late' ? 2.6 : 3.7);
      const vPred = Math.max(8.0, Math.min(60.0, speedMs + this._accelMs2 * 0.60));
      const aBrake = 15.5 * (0.65 + 0.35 * (car.gripFactor || 0.85));
      const targetLookaheadM = Math.max(65, Math.min(340, vPred * leadSec + 34));
      this._smoothLookaheadM += (targetLookaheadM - this._smoothLookaheadM) * Math.min(1, dtSim * 4.5);
      const lookaheadM = Math.round(this._smoothLookaheadM);

      const tail = track.segments[track.segments.length - 1];
      if (tail !== this._lastSegment || Math.abs(car.s - this._lastScanS) >= 24) {
        this._lastScanS = car.s;
        this._lastSegment = tail;
        this._events = this._scanTrackEvents(car, track, 660);
        if (this._calledIds.size > 90) {
          const liveIds = new Set(this._events.map((e) => e.id));
          for (const oldId of this._calledIds) { if (!liveIds.has(oldId)) this._calledIds.delete(oldId); }
        }
        if (this._calledHistory.length > 48) {
          this._calledHistory = this._calledHistory.filter((h) => h.sApex > car.s - 120);
        }
      }

      const upcoming = this._events.filter(e => e.sStart > car.s);
      const nextEv = upcoming[0] || null;
      const secondEv = upcoming[1] || null;

      // 1. Speech Trigger: kinematic TTA + braking-distance anticipation + live dispatch-time distance
      const wasCalled = (e) => this._calledIds.has(e.id) || this._calledHistory.some((h) => h.kind === e.kind && h.dirCode === e.dirCode && Math.abs(h.sApex - e.sApex) < 24);
      const markCalled = (e) => { this._calledIds.add(e.id); this._calledHistory.push({ kind: e.kind, dirCode: e.dirCode, sApex: e.sApex }); };
      for (let idx = 0; idx < upcoming.length; idx++) {
        const ev = upcoming[idx];
        if (wasCalled(ev)) continue;
        const dist = ev.sStart - car.s;
        if (dist < 10) {
          markCalled(ev);
          continue;
        }
        const dBrake = Math.max(0, (vPred * vPred - ev.vSafe * ev.vSafe) / (2 * aBrake));
        const prioBonusSec = ev.priority >= 3 ? 0.65 : 0.0;
        const triggerDist = Math.max(
          30,
          Math.min(340, Math.max(vPred * (leadSec + prioBonusSec) + 14, dBrake + vPred * 1.75))
        );
        if (dist <= triggerDist) {
          // Real co-driver chaining: if next corner starts within 48m of this corner's exit, chain with "into ..."
          const chained = upcoming[idx + 1];
          const hasChain = !!(chained && !wasCalled(chained) && (chained.sStart - ev.sEnd) <= 48 && (chained.sStart - ev.sStart) <= 135);
          if (hasChain) markCalled(chained);
          markCalled(ev);

          const buildLivePhrase = () => {
            const liveD = ev.sStart - (car.s || 0);
            if (liveD < 8) return ''; // Stale — already inside corner, drop cleanly
            const distRound = Math.max(10, Math.round(liveD / 10) * 10);
            const curSpd = Math.max(0, car.speed || 0);
            const needBrake = ev.grade <= 2 && curSpd > ev.vSafe + 6.5;
            let p = needBrake ? `caution, ${distRound}, ${ev.phraseCore}` : `${distRound}, ${ev.phraseCore}`;
            if (hasChain) p += `, into ${chained.phraseCore}`;
            this._lastSpokenPhrase = p;
            return p;
          };

          const previewPhrase = buildLivePhrase();
          if (previewPhrase) {
            this._lastSpokenTime = simTime;
            this._spokenCount++;
            this.audio.speakPaceNote({
              getPhrase: buildLivePhrase,
              getSpeedMs: () => Math.max(0, car.speed || 0),
              speedMs,
            }, ev.priority >= 4, speedMs);
          }
          break;
        }
        break;
      }

      // Speech has a speed-dependent lead. Visual notes stay pinned until
      // their actual entry point, including when braking into a hairpin.
      const show = this.bannerEnabled && !!nextEv &&
        (nextEv.sStart - car.s <= 340 || this._cards.has(nextEv.id));
      const current = show ? nextEv : null;
      const next = show && secondEv && secondEv.sStart - car.s <= 540 ? secondEv : null;
      const rawDist = current ? current.sStart - car.s : 0;
      if (this._active.key !== current?.id) this._approachM = Math.max(1, rawDist);
      const progress = current ? Math.max(0, 1 - rawDist / this._approachM) : 0;
      const nextDist = next ? Math.ceil(next.sStart - car.s) : 0;
      const dBrakeHud = current ? Math.max(0, (speedMs * speedMs - current.vSafe * current.vSafe) / (2 * aBrake)) : 0;
      this._active = {
        key: current?.id ?? 'flat_out', call: current?.call ?? 'FLAT OUT', mod: current?.mod ?? '',
        dist: Math.ceil(rawDist), sev: current?.sev ?? 'fast', icon: current?.icon ?? 'straight',
        dirCode: current?.dirCode ?? '', grade: current?.grade ?? 6, vSafe: current?.vSafe ?? 50,
        overspeed: !!current && current.grade <= 3 && speedMs > current.vSafe + 4.8 && rawDist <= Math.max(48, dBrakeHud * 1.45 + 24),
        tta: current ? Number((rawDist / Math.max(1, speedMs)).toFixed(2)) : 9.9, progress,
        nextCall: next ? next.shortCall : '', nextDist, nextIcon: next?.icon ?? '', nextSev: next?.sev ?? 'fast',
        nextChained: !!next && next.sStart - current.sEnd <= 45,
        spokenText: this._lastSpokenPhrase, voiceLang: 'en-US', bannerVisible: show, lookaheadM,
        eventCount: upcoming.length, spokenCount: this._spokenCount,
      };
      this._renderCards(current, next, this._active);
      return this._active;
    }

    getState() { return Object.assign({}, this._active); }
  }

  // =========================================================================
  // 3B. PROCEDURAL WEBAUDIO CAR RADIO BGM ENGINE + MANGA FM TUNER CONTROLLER
  //     (4 Curated Zero-Dep Synth Stations, FM Static Sweep, Voice Ducking,
  //      Tunnel Reception Static, Spring Needle & 7-Bar Spectrum Visualizer)
  // =========================================================================
  const RADIO_STATIONS = [
    {
      freq: 88.4, name: 'PASSWAVE', genre: 'TOUGE SYNTH • 118 BPM', bpm: 118, swing: 0.0,
      chords: [[50, 53, 57, 60], [46, 50, 53, 57], [48, 52, 55, 57], [45, 48, 52, 55]],
      bass: [38, 38, 45, 38, 34, 34, 41, 34, 36, 36, 43, 36, 33, 33, 40, 33],
      lead: [69, 0, 72, 74, 0, 72, 69, 65, 67, 0, 69, 72, 0, 69, 67, 64],
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
      padType: 'sawtooth', bassType: 'sawtooth', leadType: 'triangle', cutoff: 1350,
    },
    {
      freq: 94.8, name: 'GRAVEL LO-FI', genre: 'ALPINE CHILL • 86 BPM', bpm: 86, swing: 0.045,
      chords: [[53, 57, 60, 64], [50, 53, 57, 60], [43, 46, 50, 53], [48, 52, 55, 58]],
      bass: [41, 0, 0, 41, 38, 0, 0, 38, 43, 0, 0, 43, 36, 0, 43, 36],
      lead: [69, 0, 0, 65, 67, 0, 64, 0, 62, 0, 65, 0, 64, 0, 60, 0],
      kick: [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
      padType: 'triangle', bassType: 'sine', leadType: 'sine', cutoff: 960,
    },
    {
      freq: 101.2, name: 'TOUGE TURBO', genre: 'ARCADE EURO • 136 BPM', bpm: 136, swing: 0.0,
      chords: [[57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67], [52, 56, 59, 64]],
      bass: [45, 57, 45, 57, 41, 53, 41, 53, 43, 55, 43, 55, 40, 52, 40, 52],
      lead: [69, 72, 76, 72, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 71],
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
      padType: 'sawtooth', bassType: 'sawtooth', leadType: 'sawtooth', cutoff: 1950,
    },
    {
      freq: 106.6, name: 'DRIFT FUNK', genre: 'CITY GROOVE • 112 BPM', bpm: 112, swing: 0.025,
      chords: [[52, 55, 59, 62], [45, 49, 52, 55], [50, 54, 57, 61], [47, 51, 54, 57]],
      bass: [40, 0, 40, 43, 0, 45, 47, 0, 38, 0, 38, 42, 0, 45, 47, 43],
      lead: [71, 0, 74, 0, 76, 74, 71, 0, 69, 0, 71, 74, 0, 71, 69, 67],
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0],
      padType: 'triangle', bassType: 'triangle', leadType: 'triangle', cutoff: 1550,
    },
  ];

  function midiToHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  class CarRadioEngine {
    constructor(audio) {
      this.audio = audio;
      this.enabled = true;
      this.stationIdx = 0;
      this.volume = DEFAULT_RADIO_VOLUME;
      this.tuningTimer = 0;
      this._ducking = false;
      this._tunnelStatic = 0;
      this._nodesReady = false;
      this._step = 0;
      this._bar = 0;
      this._nextStepTime = 0;
      this._beatEnergy = 0;
      this._eqLevels = [0.22, 0.28, 0.35, 0.30, 0.26, 0.20, 0.16];
      this._tuneTimeout = null;

      try {
        const savedOn = localStorage.getItem('hpt_radio_on');
        if (savedOn === '0' || savedOn === '1') this.enabled = savedOn === '1';
        const savedIdxRaw = localStorage.getItem('hpt_radio_idx');
        if (savedIdxRaw !== null && savedIdxRaw !== '') {
          const savedIdx = Number(savedIdxRaw);
          if (Number.isInteger(savedIdx) && savedIdx >= 0 && savedIdx < RADIO_STATIONS.length) this.stationIdx = savedIdx;
        }
        const savedVolRaw = localStorage.getItem('hpt_radio_vol_v2');
        if (savedVolRaw !== null && savedVolRaw !== '') {
          const savedVol = Number(savedVolRaw);
          if (Number.isFinite(savedVol) && savedVol >= 0 && savedVol <= 1) this.volume = savedVol;
        }
      } catch (_) {}

      this._elDeck    = document.getElementById('radioDeck');
      this._elFreq    = document.getElementById('radioFreq');
      this._elStation = document.getElementById('radioStation');
      this._elGenre   = document.getElementById('radioGenre');
      this._elNeedle  = document.getElementById('radioNeedle');
      this._elEqBars  = document.querySelectorAll('#radioEq i');

      if (this.audio) {
        this.audio._onSpeechState = (speaking) => { this._setDucking(!!speaking); };
      }
      this._syncUI(true);
    }

    _busTargetGain() { return this.enabled ? this.volume * 0.63 : 0.0; }

    _ensureNodes() {
      if (this._nodesReady || !this.audio || !this.audio.ready || !this.audio.ctx) return this._nodesReady;
      const ctx = this.audio.ctx;
      this._bus = ctx.createGain();
      this._bus.gain.value = this._busTargetGain();

      // Warm analog radio soft-saturator + presence lift so BGM cuts cleanly above engine rumble
      this._radioShaper = ctx.createWaveShaper();
      this._radioShaper.curve = this.audio._makeSoftClipCurve();

      this._toneLpf = ctx.createBiquadFilter();
      this._toneLpf.type = 'lowpass';
      this._toneLpf.frequency.value = 5400;
      this._toneLpf.Q.value = 0.7;

      this._presenceEq = ctx.createBiquadFilter();
      this._presenceEq.type = 'peaking';
      this._presenceEq.frequency.value = 1850;
      this._presenceEq.Q.value = 0.85;
      this._presenceEq.gain.value = 3.2;

      this._cabinEq = ctx.createBiquadFilter();
      this._cabinEq.type = 'peaking';
      this._cabinEq.frequency.value = 280;
      this._cabinEq.Q.value = 0.9;
      this._cabinEq.gain.value = 2.4;

      this._duckGain = ctx.createGain();
      this._duckGain.gain.value = 1.0;

      this._bus
        .connect(this._radioShaper)
        .connect(this._toneLpf)
        .connect(this._presenceEq)
        .connect(this._cabinEq)
        .connect(this._duckGain)
        .connect(this.audio.masterGain);

      // Continuous pink-noise FM static channel (for tuning sweep & tunnel interference)
      this._staticSrc = this.audio._noise('pink');
      this._staticBpf = ctx.createBiquadFilter();
      this._staticBpf.type = 'bandpass';
      this._staticBpf.frequency.value = 1850;
      this._staticBpf.Q.value = 1.6;
      this._staticGain = ctx.createGain();
      this._staticGain.gain.value = 0.0;
      this._staticSrc.connect(this._staticBpf).connect(this._staticGain).connect(this._bus);

      this._nextStepTime = ctx.currentTime + 0.05;
      this._nodesReady = true;
      return true;
    }

    _setDucking(on) {
      this._ducking = !!on;
      if (!this._nodesReady || !this.audio.ctx) return;
      const t = this.audio.ctx.currentTime;
      this._duckGain.gain.setTargetAtTime(this._ducking ? 0.54 : 1.0, t, 0.09);
    }

    _triggerTuningSweep() {
      this.tuningTimer = 0.34;
      if (this._elDeck) {
        this._elDeck.classList.add('is-tuning');
        if (this._tuneTimeout) clearTimeout(this._tuneTimeout);
        this._tuneTimeout = setTimeout(() => {
          this._tuneTimeout = null;
          if (this._elDeck) this._elDeck.classList.remove('is-tuning');
        }, 340);
      }
      if (this.audio.isPaused || this.audio.silenced || !this._ensureNodes()) return;
      const t = this.audio.ctx.currentTime;
      this._staticBpf.frequency.cancelScheduledValues(t);
      this._staticBpf.frequency.setValueAtTime(920, t);
      this._staticBpf.frequency.exponentialRampToValueAtTime(3200, t + 0.14);
      this._staticBpf.frequency.exponentialRampToValueAtTime(1550, t + 0.30);
      this._staticGain.gain.cancelScheduledValues(t);
      this._staticGain.gain.setValueAtTime(0.001, t);
      this._staticGain.gain.linearRampToValueAtTime(0.18, t + 0.04);
      this._staticGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.31);
    }

    setEnabled(on, silent) {
      const next = !!on;
      const changed = next !== this.enabled;
      this.enabled = next;
      try { localStorage.setItem('hpt_radio_on', this.enabled ? '1' : '0'); } catch (_) {}
      if (this.enabled && !silent) {
        this.audio.ensureUnlocked();
        this._ensureNodes();
        if (this._nodesReady) this._nextStepTime = this.audio.ctx.currentTime + 0.04;
        if (changed) this._triggerTuningSweep();
      }
      if (this._nodesReady && this.audio.ctx) {
        const t = this.audio.ctx.currentTime;
        this._bus.gain.setTargetAtTime(this._busTargetGain(), t, 0.06);
      }
      this._syncUI(false);
      return this.enabled;
    }

    toggle() { return this.setEnabled(!this.enabled, false); }

    setVolume(vol) {
      this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
      try { localStorage.setItem('hpt_radio_vol_v2', String(this.volume)); } catch (_) {}
      if (this._nodesReady && this.audio.ctx && this.enabled) {
        this._bus.gain.setTargetAtTime(this._busTargetGain(), this.audio.ctx.currentTime, 0.05);
      }
      return this.volume;
    }

    tune(deltaOrIdx, isAbsolute) {
      const n = RADIO_STATIONS.length;
      if (!this.enabled) this.enabled = true;
      if (isAbsolute) {
        this.stationIdx = ((Math.round(deltaOrIdx) % n) + n) % n;
      } else {
        const step = deltaOrIdx >= 0 ? 1 : -1;
        this.stationIdx = (this.stationIdx + step + n) % n;
      }
      this._step = 0;
      this._bar = 0;
      try {
        localStorage.setItem('hpt_radio_on', '1');
        localStorage.setItem('hpt_radio_idx', String(this.stationIdx));
      } catch (_) {}
      this.audio.ensureUnlocked();
      this._ensureNodes();
      if (this._nodesReady) {
        const t = this.audio.ctx.currentTime;
        this._nextStepTime = t + 0.10;
        this._bus.gain.setTargetAtTime(this._busTargetGain(), t, 0.05);
      }
      this._triggerTuningSweep();
      this._syncUI(false);
      return this.getState();
    }

    _syncUI(instant) {
      const st = RADIO_STATIONS[this.stationIdx] || RADIO_STATIONS[0];
      if (this._elDeck) {
        this._elDeck.classList.toggle('is-off', !this.enabled);
      }
      if (this._elFreq) {
        this._elFreq.textContent = this.enabled ? st.freq.toFixed(1) : 'OFF [B]';
      }
      if (this._elStation) this._elStation.textContent = st.name;
      if (this._elGenre) this._elGenre.textContent = st.genre;
      if (this._elNeedle) {
        const pct = Math.max(4, Math.min(96, ((st.freq - 87.5) / 20.5) * 100));
        if (instant) {
          this._elNeedle.style.transition = 'none';
          this._elNeedle.style.left = `${pct.toFixed(1)}%`;
          void this._elNeedle.offsetWidth;
          this._elNeedle.style.transition = '';
        } else {
          this._elNeedle.style.left = `${pct.toFixed(1)}%`;
        }
      }
      if (!this.enabled && this._elEqBars) {
        for (let i = 0; i < this._elEqBars.length; i++) this._elEqBars[i].style.height = '18%';
      }
    }

    _scheduleStep(st, stepIdx, barIdx, t) {
      const ctx = this.audio.ctx;
      const stepDur = 60 / st.bpm / 4;

      // 1. Analog Punch Kick
      if (st.kick[stepIdx]) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(132, t);
        osc.frequency.exponentialRampToValueAtTime(44, t + 0.11);
        g.gain.setValueAtTime(0.56, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
        osc.connect(g).connect(this._bus);
        osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch (_) {} };
        osc.start(t); osc.stop(t + 0.20);
        this._beatEnergy = Math.min(1.0, this._beatEnergy + 0.65);
      }

      // 2. Crisp Snare / Rim
      if (st.snare[stepIdx]) {
        const src = ctx.createBufferSource();
        src.buffer = this.audio.bufs.white;
        const f = ctx.createBiquadFilter();
        f.type = 'bandpass'; f.frequency.value = st.bpm < 100 ? 1550 : 2250; f.Q.value = 0.85;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.30, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + (st.bpm < 100 ? 0.11 : 0.15));
        src.connect(f).connect(g).connect(this._bus);
        src.onended = () => { try { src.disconnect(); f.disconnect(); g.disconnect(); } catch (_) {} };
        src.start(t); src.stop(t + 0.17);
        this._beatEnergy = Math.min(1.0, this._beatEnergy + 0.45);
      }

      // 3. Hi-Hat
      if (st.hat[stepIdx]) {
        const src = ctx.createBufferSource();
        src.buffer = this.audio.bufs.white;
        const f = ctx.createBiquadFilter();
        f.type = 'highpass'; f.frequency.value = 6800;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.115, t);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.048);
        src.connect(f).connect(g).connect(this._bus);
        src.onended = () => { try { src.disconnect(); f.disconnect(); g.disconnect(); } catch (_) {} };
        src.start(t); src.stop(t + 0.058);
      }

      // 4. Driving Bassline
      const bNote = st.bass[stepIdx];
      if (bNote > 0) {
        const osc = ctx.createOscillator();
        const f = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = st.bassType;
        osc.frequency.setValueAtTime(midiToHz(bNote), t);
        f.type = 'lowpass'; f.frequency.setValueAtTime(st.bassType === 'sawtooth' ? 680 : 420, t);
        g.gain.setValueAtTime(0.36, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + stepDur * 1.48);
        osc.connect(f).connect(g).connect(this._bus);
        osc.onended = () => { try { osc.disconnect(); f.disconnect(); g.disconnect(); } catch (_) {} };
        osc.start(t); osc.stop(t + stepDur * 1.58);
      }

      // 5. Poly Chord Pad / Electric Piano Stabs on bar start & syncopated hits
      if (stepIdx === 0 || (st.bpm < 120 && stepIdx === 8) || (st.bpm >= 120 && stepIdx === 6)) {
        const chord = st.chords[barIdx % st.chords.length];
        const dur = stepIdx === 0 ? stepDur * 7.5 : stepDur * 4.5;
        for (let ci = 0; ci < chord.length; ci++) {
          const osc = ctx.createOscillator();
          const f = ctx.createBiquadFilter();
          const g = ctx.createGain();
          osc.type = st.padType;
          osc.frequency.setValueAtTime(midiToHz(chord[ci]), t);
          osc.detune.value = (ci % 2 === 0 ? -4.5 : 4.5);
          f.type = 'lowpass'; f.frequency.setValueAtTime(st.cutoff * 1.35, t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(0.095, t + 0.022);
          g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
          osc.connect(f).connect(g).connect(this._bus);
          osc.onended = () => { try { osc.disconnect(); f.disconnect(); g.disconnect(); } catch (_) {} };
          osc.start(t); osc.stop(t + dur + 0.04);
        }
      }

      // 6. Melodic Lead / Arp Hook
      const lNote = st.lead[stepIdx];
      if (lNote > 0 && (barIdx % 2 === 0 || stepIdx % 2 === 0)) {
        const osc = ctx.createOscillator();
        const f = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = st.leadType;
        osc.frequency.setValueAtTime(midiToHz(lNote), t);
        f.type = 'lowpass'; f.frequency.setValueAtTime(st.cutoff * 1.65, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.145, t + 0.010);
        g.gain.exponentialRampToValueAtTime(0.0008, t + stepDur * 1.75);
        osc.connect(f).connect(g).connect(this._bus);
        osc.onended = () => { try { osc.disconnect(); f.disconnect(); g.disconnect(); } catch (_) {} };
        osc.start(t); osc.stop(t + stepDur * 1.85);
      }
    }

    update(dt, env, camMode) {
      if (this.tuningTimer > 0) this.tuningTimer = Math.max(0, this.tuningTimer - dt);
      this._beatEnergy = Math.max(0, this._beatEnergy - dt * 3.8);

      // Guard against stuck ducking if browser SpeechSynthesis silently drops onend
      if (this._ducking && !this.audio._speechBusy) {
        this._setDucking(false);
      }

      const st = RADIO_STATIONS[this.stationIdx] || RADIO_STATIONS[0];
      const activeAudio = this.enabled && !this.audio.silenced;

      if (activeAudio && this.audio.ready && this._ensureNodes()) {
        const ctx = this.audio.ctx;
        const now = ctx.currentTime;
        // Cockpit cabin warmth + subtle tunnel FM static (brighter, clearer stereo presence)
        const tun = env ? (env.tunnel || 0) : 0;
        this._toneLpf.frequency.setTargetAtTime(camMode === 'cockpit' ? (6400 - tun * 2200) : (5200 - tun * 1800), now, 0.12);
        this._cabinEq.gain.setTargetAtTime(camMode === 'cockpit' ? 3.4 : 1.6, now, 0.12);
        if (this.audio.isPaused) {
          // Silence any tunnel hiss or tuning sweep that preceded the pause.
          if (!this._menuMix) {
            this._staticGain.gain.cancelScheduledValues(now);
            this._staticGain.gain.setValueAtTime(0, now);
          }
        } else if (this.tuningTimer <= 0.01) {
          const tunNoise = tun > 0.38 ? (tun - 0.38) * 0.08 : 0;
          this._staticGain.gain.setTargetAtTime(tunNoise, now, 0.14);
        }
        this._menuMix = this.audio.isPaused;

        // Lookahead step scheduler (120ms horizon)
        if (this._nextStepTime < now - 0.25) this._nextStepTime = now + 0.02;
        const stepDur = 60 / st.bpm / 4;
        let guard = 0;
        while (this._nextStepTime < now + 0.12 && guard < 6) {
          const swingOff = (this._step % 2 === 1) ? st.swing * stepDur : 0;
          this._scheduleStep(st, this._step, this._bar, this._nextStepTime + swingOff);
          this._nextStepTime += stepDur;
          this._step = (this._step + 1) % 16;
          if (this._step === 0) this._bar = (this._bar + 1) % 4;
          guard++;
        }
      }

      // Live 7-bar Spectrum Equalizer animation
      if (this._elEqBars && this._elEqBars.length && this.enabled) {
        const phase = (performance.now() * 0.001) * (st.bpm / 60) * Math.PI * 2;
        const energy = this.audio.silenced ? 0.12 : (this.tuningTimer > 0 ? 0.85 : (0.32 + this._beatEnergy * 0.62));
        for (let i = 0; i < this._elEqBars.length; i++) {
          const wave = this.tuningTimer > 0
            ? (0.25 + 0.72 * Math.abs(Math.sin(phase * 3.7 + i * 2.1)))
            : (0.22 + 0.74 * Math.abs(Math.sin(phase * (0.5 + i * 0.17) + i * 0.9)) * energy);
          const pct = Math.round(Math.max(14, Math.min(100, wave * 100)));
          this._elEqBars[i].style.height = `${pct}%`;
        }
      }
    }

    getState() {
      const st = RADIO_STATIONS[this.stationIdx] || RADIO_STATIONS[0];
      return {
        enabled: this.enabled,
        stationIdx: this.stationIdx,
        stationCount: RADIO_STATIONS.length,
        freq: st.freq,
        station: st.name,
        genre: st.genre,
        bpm: st.bpm,
        volume: Number(this.volume.toFixed(2)),
        busGain: Number(this._busTargetGain().toFixed(2)),
        tuning: this.tuningTimer > 0,
        ducking: this._ducking,
      };
    }
  }

  // =========================================================================
  // GARAGE
  // =========================================================================
  const GARAGE_COPY = {
    en: {
      title: 'Garage', settings: 'Settings', reset: 'Reset', tune: 'Workshop',
      rotate: 'Drag to orbit', left: 'Rotate left', right: 'Rotate right',
      auto: 'Auto drive', take: 'Take control',
      types: ['All-round rally', 'Tarmac sprint', 'Wet stage', 'Sprint hatch', 'Sport hatch', 'Boxer classic', 'Three-cylinder'], fleet: 'Choose your car',
      tabs: ['Exterior', 'Performance'], prev: 'Previous car', next: 'Next car',
      slots: ['Paint', 'Rear wing', 'Fenders', 'Exhaust', 'Engine', 'Tires', 'Gearbox', 'Shift mode'],
      shift: ['Auto', 'Manual'],
      paint: ['Lagoon', 'Flame', 'Pearl', 'Graphite', 'Sunburst', 'Indigo', 'Rally blue', 'Crimson'],
      wide: ['Stock', 'Flared', 'Wide kit'], exhaust: ['Quad', 'Single', 'Twin'],
      gearbox: ['Stock', 'Short', 'Long'], power: 'Power',
      wing: ['GT wing', 'Ducktail', 'Twin deck'], tires: ['All-season', 'Sport', 'Rain'],
      engine: ['Stock', 'Torque', 'Turbo'],
      stats: ['Drive', 'Top speed', 'Fast corner grip', 'Rain resistance'],
      effects: { shift: 'Q − / E +', wing: 'Grip / drag', wide: 'Stability / mass', exhaust: 'Torque / power', tires: 'Dry / wet grip', gearbox: 'Drive / speed' },
    },
    zh: {
      title: '车库', settings: '设置', reset: '恢复原厂', tune: '车辆改装',
      rotate: '拖动环绕看车', left: '向左旋转', right: '向右旋转',
      auto: '自动驾驶', take: '接管驾驶',
      types: ['全能拉力', '公路竞速', '湿地越野', '短轴爆改', '五门掀背', '经典水平对置', '三缸短轴'], fleet: '选择车辆',
      tabs: ['外观', '性能'], prev: '上一辆', next: '下一辆',
      slots: ['车漆', '尾翼', '宽体', '排气', '发动机', '轮胎', '变速箱', '换挡模式'],
      shift: ['自动', '手动'],
      paint: ['湖蓝', '焰橙', '珍珠白', '石墨黑', '竞速黄', '靛蓝', '拉力蓝', '竞速红'],
      wide: ['原厂', '加宽轮眉', '竞技宽体'], exhaust: ['四出', '单边大口径', '中置双出'],
      gearbox: ['标准六速', '密齿六速', '长齿六速'], power: '动力',
      wing: ['GT 尾翼', '小鸭尾', '双层尾翼'], tires: ['四季胎', '运动胎', '雨胎'],
      engine: ['原厂', '高扭矩', '涡轮增压'],
      stats: ['驱动力', '基础极速', '高速抓地力', '抗湿滑'],
      effects: { shift: 'Q − / E +', wing: '下压力 / 风阻', wide: '稳定性 / 车重', exhaust: '扭矩 / 峰值功率', tires: '干地 / 湿地抓地', gearbox: '加速 / 极速' },
    },
    ja: {
      title: 'ガレージ', settings: '設定', reset: '純正に戻す', tune: 'カスタム',
      rotate: 'ドラッグで回転', left: '左に回転', right: '右に回転',
      auto: '自動走行', take: '運転を引き継ぐ',
      types: ['オールラウンド', '舗装路向け', 'ウェット向け', 'ショート', 'スポーツ', '水平対向', '3気筒'], fleet: '車を選択',
      tabs: ['外装', '性能'], prev: '前の車', next: '次の車',
      slots: ['カラー', 'ウィング', 'フェンダー', 'マフラー', 'エンジン', 'タイヤ', 'ギア比', '変速モード'],
      shift: ['オート', 'マニュアル'],
      paint: ['ラグーン', 'フレイム', 'パール', 'グラファイト', 'イエロー', 'インディゴ', 'ラリーブルー', 'クリムゾン'],
      wide: ['純正', 'フレア', 'ワイド'], exhaust: ['4本出し', 'シングル', '中央2本'],
      gearbox: ['標準', 'ショート', 'ロング'], power: '出力',
      wing: ['GT', 'ダックテール', '二段式'], tires: ['全天候', 'スポーツ', 'レイン'],
      engine: ['純正', '高トルク', 'ターボ'],
      stats: ['駆動力', '通常最高速', '高速グリップ', '耐ウェット'],
      effects: { shift: 'Q − / E +', wing: 'ダウンフォース / 空気抵抗', wide: '安定性 / 重量', exhaust: 'トルク / 出力', tires: 'ドライ / ウェット', gearbox: '加速 / 最高速' },
    },
  };

  const fleetNames = PV.CAR_SPECS.map(spec => spec.name);
  const factoryParts = PV.CAR_SPECS.map(({ paint, wing, wide, exhaust }) => ({
    paint, wing, wide, exhaust, engine: 0, tires: 0, gearbox: 0, shift: 0,
  }));
  const partKeys = Object.keys(factoryParts[0]);
  const validIndex = (i, n) => Number.isInteger(i) && i >= 0 && i < n;
  const garageKey = 'hpt_garage_v1';

  function garageState() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(garageKey)); } catch (_) {}
    const model = validIndex(saved?.model, fleetNames.length) ? saved.model : 0;
    const parts = factoryParts.map((stock, i) => {
      const setup = { ...stock };
      for (const k of partKeys) {
        const v = saved?.parts?.[i]?.[k];
        if (validIndex(v, GARAGE_COPY.en[k].length)) setup[k] = v;
      }
      return setup;
    });
    return { model, parts };
  }

  // Side profiles echo the rooflines and liveries of the full-size vehicles.
  function carProfile(i) {
    const roof = [
      'M36 19 58 7Q68 4 89 6L115 18', 'M13 19 48 10Q61 6 76 10L103 20', 'M14 19 19 5H101L116 17',
      'M16 20 22 5Q42 2 86 4L112 18', 'M14 20 28 7Q50 4 89 6L114 19',
      'M36 19 54 6H88L110 18', 'M16 20 34 7Q58 0 87 5L112 18',
    ][i];
    const glass = [
      'M45 18 60 9 71 8 71 18ZM75 8 88 9 107 18Z','M29 19 51 11Q64 9 75 12L93 19Z','M21 17 24 7H45V17ZM49 7H75V17H49ZM79 7H100L110 17H79Z',
      'M24 17 28 7H62V17ZM66 7H85L105 17Z','M22 17 34 9H43L40 17ZM44 17 48 9H68V17ZM72 9H88L107 17Z',
      'M44 18 56 9H68V18ZM72 9H87L104 18Z','M32 17 55 8H61V17ZM65 7H85L105 17Z',
    ][i];
    const stripe = i === 5 ? '#ffcf20' : i === 4 ? '#ffffff' : i >= 3 ? '#e2142b' : '#f87527';
    const nose = i === 1 ? 'L138 23 154 29 154 34H6L9 20Z' :
      i === 2 ? 'L146 18 150 21 150 32H11V19Z' : 'L144 22 151 27 150 33H10L9 22 14 20Z';
    const trim = i === 1 ?
      '<path d="M37 19 61 30H111V33H43Z" fill="#151e26" stroke="#eee"/><path d="M9 21H31L23 23H9Z" fill="#f23028"/><path d="M134 24 149 27 139 28Z" fill="white"/>' :
      i === 2 ?
      '<path d="M27 1H99V4H27ZM12 27H148V33H12Z" fill="#17232b"/><path d="M11 18H17V28H11Z" fill="#ff3627"/><circle cx="146" cy="22" r="3.7" fill="white"/>' :
      '<path d="M43 28h59l13-6H56Z" fill="' + (i === 5 ? stripe : '#fff') + '" opacity=".72"/><path d="M43 31 63 19h17L58 31Z" fill="' + stripe + '"/>' +
      '<path d="M11 21H9v6h10l4-5Z" fill="#ef4628"/><path d="M136 22 144 23 149 27h-9Z" fill="#fff"/>';
    const wheel = x => '<g transform="translate(' + x + ',30)"><circle r="10" fill="#0a0c0e" stroke="#65717b"/><circle r="6" fill="#3d434d" stroke="#c3c4ca" stroke-width="1.4"/><path d="M0-5v10M-5 0H5m-8 3 6-6m0 6-6-6" stroke="#90949b"/><circle r="2" fill="#22272e"/></g>';
    return '<svg class="gProfile" viewBox="0 0 160 45" fill="none" aria-hidden="true">' +
      '<g fill="var(--carColor)" stroke="#ceddea" stroke-opacity=".42" stroke-width=".8"><path d="' + roof + nose + '"/></g>' +
      '<path d="' + glass + '" fill="#17232b"/><path d="M10 26 150 28 148 33H10Z" fill="#000" opacity=".34"/>' +
      trim + '<path class="gSpoiler" fill="#b3b9be"/>' + wheel(33) + wheel(125) + '</svg>';
  }

  function setGarageText(id, text) {
    document.getElementById(id).textContent = text;
  }

  function orbitRadius(car, angle, radius) {
    // Keep the camera inside the same guardrails during inspection and takeover.
    const lateral = -Math.sin(angle + car.headingErr);
    const room = PV.TRACK_CFG.ROAD_HALF_W - 0.18 - Math.sign(lateral) * car.lat;
    return Math.min(radius, Math.max(3.5, room / Math.max(0.01, Math.abs(lateral))));
  }

  class Garage {
    constructor(car, onChange) {
      this.car = car;
      this.onChange = onChange;
      this.data = garageState();
      this.angle = this.orbit = 0.89;
      this.part = 'paint';
      this.bayView = this.tireView = this.focusZ = this.focusY = 0;
      this.page = document.getElementById('garage');
      this.view = document.getElementById('gView');
      this.readout = document.getElementById('gSpeed');
      this.bounds = null;
      new ResizeObserver(() => { this.bounds = null; }).observe(this.view);
      this.fleet = document.getElementById('gFleet');
      this.controls = document.getElementById('gParts');
      this.stats = document.getElementById('gStats');
      this.tuning = false;
      this.tabs = document.querySelectorAll('#gTabs button');
      this.tabs.forEach((tab, i) => tab.addEventListener('click', () => {
        this.tuning = i === 1;
        this.inspect(this.tuning ? 'engine' : 'paint');
        this.showGroup();
      }));
      document.getElementById('gPrev').addEventListener('click', () => this.next(-1));
      document.getElementById('gNext').addEventListener('click', () => this.next(1));
      this.fleet.innerHTML = fleetNames.map((name, i) =>
        '<button class="gModel" aria-label="' + name + '" data-model="' + i + '">' + carProfile(i) +
        '<b>' + (i === 4 ? 'A3 #20' : name) + '</b></button>'
      ).join('');
      this.fleet.addEventListener('click', e => {
        const button = e.target.closest('[data-model]');
        if (button) this.select(+button.dataset.model);
      });
      this.controls.addEventListener('click', e => {
        const button = e.target.closest('[data-part]');
        if (!button) return;
        const k = button.dataset.part;
        this.data.parts[this.data.model][k] = +button.dataset.value;
        this.inspect(k);
        if (k === 'exhaust') this.angle = 2.84;
        else if (k === 'wing' && Math.cos(this.angle) > 0) this.angle = 2.35;
        else if (k === 'wide') this.angle = 0.76;
        this.equip(true);
      });
      document.getElementById('gReset').addEventListener('click', () => {
        this.data.parts[this.data.model] = { ...factoryParts[this.data.model] };
        this.inspect(this.tuning ? 'engine' : 'paint');
        this.equip(true);
      });
      document.getElementById('gLeft').addEventListener('click', () => this.turn(-Math.PI / 4));
      document.getElementById('gRight').addEventListener('click', () => this.turn(Math.PI / 4));
      let grabX, pointer = null;
      this.view.addEventListener('pointerdown', e => {
        if (pointer !== null || e.button !== 0 || e.target.closest('button')) return;
        pointer = e.pointerId;
        grabX = e.clientX;
        this.view.setPointerCapture(pointer);
      });
      this.view.addEventListener('pointermove', e => {
        if (pointer !== e.pointerId) return;
        this.turn((grabX - e.clientX) * 5 / Math.max(240, this.view.clientWidth));
        grabX = e.clientX;
      });
      this.view.addEventListener('lostpointercapture', () => { pointer = null; });
      this.equip(false);
    }

    get visible() { return !this.page.hidden; }

    show(visible) {
      this.page.hidden = !visible;
      document.body.classList.toggle('garage-open', visible);
      this.car.showroom = this.car.autoDemo = visible;
      this.car.inspectBay = visible && this.tuning && this.part !== 'tires';
      if (visible) {
        this.bounds = null;
        this.centerSelection();
        // Open on the clear side of the car if the driver is near a wall.
        const {lat, headingErr} = this.car;
        if (Math.abs(lat) > 0.7 && lat * Math.sin(this.angle + headingErr) < 0) {
          this.angle = -this.angle - 2 * headingErr;
        }
        this.orbit = this.angle;
      }
    }

    showGroup() {
      this.page.classList.toggle('performance', this.tuning);
      this.tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === Number(this.tuning))));
      this.controls.closest('.gTune').scrollTop = 0;
    }

    centerSelection() {
      const btn = this.fleet.children[this.data.model];
      this.fleet.scrollLeft = btn.offsetLeft + (btn.offsetWidth - this.fleet.clientWidth) / 2;
    }

    next(delta) {
      this.select((this.data.model + delta + fleetNames.length) % fleetNames.length);
    }

    inspect(part) {
      this.part = part;
      this.car.inspectBay = this.tuning && part !== 'tires';
      if (this.car.inspectBay) this.angle = part === 'engine' ? -0.24 : 0.31;
      else if (part === 'tires') this.angle = 1.08;
      else if (part === 'paint') this.angle = 0.89;
    }

    turn(delta) {
      this.angle = (this.angle + delta) % (Math.PI * 2);
      this.onChange(false);
    }

    // Move the camera around the real car. The off-axis projection reserves
    // the workshop panel's space without squeezing the car or the road.
    frame(dt, renderer, eye, focus) {
      const car = this.car;
      const speed = Math.round(car.speed * 3.6);
      if (this.lastSpeed !== speed) {
        this.readout.textContent = speed;
        this.lastSpeed = speed;
      }
      const delta = this.angle - this.orbit;
      this.orbit += Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-16 * dt));
      const a = this.orbit, side = Math.sin(a), along = Math.cos(a);
      // Stay inside the guardrails on broadside views and use a longer lens
      // at either end. Match the road grade without following suspension shake.
      const yaw = car.yaw + a;
      const ease = 1 - Math.exp(-6.8 * dt);
      this.bayView += (Number(car.inspectBay) - this.bayView) * ease;
      this.tireView += (Number(this.part === 'tires') - this.tireView) * ease;
      // Widen the framing if the player drags around to the back.
      const bay = this.bayView * Math.max(0, Math.min(1, (along + 0.1) * 1.5));
      const tire = this.tireView * Math.max(0, 1 - Math.abs(along - 0.47));
      const normal = 1 - bay - tire;
      const distance = orbitRadius(car, a, (5.14 + 2.10 * along * along)*normal + 3.55*bay + 3.65*tire);
      const slope = along * Math.sin(car.pitch) - side * Math.sin(car.bank);
      const d = car.bonnet;
      this.focusZ = (d.z + d.depth*0.51)*bay + car.wheelOffsets[0][2]*tire*0.78;
      this.focusY = (d.y + 0.086 - 0.71)*bay - tire*0.24 + this.focusZ*Math.sin(car.pitch);
      focus[0] = car.pos[0] + this.focusZ*Math.sin(car.yaw);
      focus[1] = car.altitude + 0.71 + this.focusY;
      focus[2] = car.pos[2] + this.focusZ*Math.cos(car.yaw);
      const rise = 0.194 + slope + 0.80*bay;
      eye[0] = focus[0] + Math.sin(yaw) * distance;
      eye[1] = focus[1] + rise * distance;
      eye[2] = focus[2] + Math.cos(yaw) * distance;

      const box = this.bounds ||= this.view.getBoundingClientRect();
      const w = innerWidth, h = innerHeight;
      const span = (5.95 - 1.54 * along ** 4)*normal + bay*2.71 + tire*3.32;
      const tall = 2.86*normal + bay*2.28 + tire*1.86;
      const scale = Math.max(1, Math.min(box.width / span, box.height / tall));
      const cx = box.left + box.width * 0.5 + scale * 0.58 * side * along * normal;
      const cy = box.top + box.height * 0.49;
      const fov = 2 * Math.atan(h / (2 * scale * distance * (1.02 + 0.37*bay)));
      const proj = PV.M4.perspective(renderer.projMat, fov, w / h, renderer.nearPlane, renderer.farPlane);
      proj[8] = 1 - 2 * cx / w;
      proj[9] = 2 * cy / h - 1;
    }

    select(model) {
      if (this.data.model === model) return;
      this.data.model = model;
      this.centerSelection();
      this.equip(true);
    }

    equip(save) {
      const { model, parts } = this.data;
      const spec = parts[model];
      this.car.setAppearance(model, spec.paint, spec.wing, spec.wide, spec.exhaust);
      this.car.fitParts(model, spec.tires, spec.engine, spec.exhaust, spec.gearbox, spec.wing, spec.wide);
      this.car.setManual(!!spec.shift);
      document.body.classList.toggle('manual-mode', this.car.manual);
      if (save) {
        try { localStorage.setItem(garageKey, JSON.stringify(this.data)); } catch (_) {}
        this.sync();
        this.onChange(true);
      }
    }

    localize(lang) {
      const d = this.copy = GARAGE_COPY[lang];
      setGarageText('gTitle', d.title);
      setGarageText('gAuto', d.auto);
      setGarageText('fhGarageTxt', d.title);
      this.tabs.forEach((tab, i) => { tab.textContent = d.tabs[i]; });
      this.controls.closest('.gTune').setAttribute('aria-label', d.tune);
      document.getElementById('gPrev').setAttribute('aria-label', d.prev);
      document.getElementById('gNext').setAttribute('aria-label', d.next);
      setGarageText('gDrag', d.rotate);
      this.fleet.setAttribute('aria-label', d.fleet);
      document.getElementById('gLeft').setAttribute('aria-label', d.left);
      document.getElementById('gRight').setAttribute('aria-label', d.right);
      for (const [id, label] of [['gLang', I18N[lang].langName], ['gOptions', d.settings], ['gReset', d.reset]]) {
        const button = document.getElementById(id);
        button.setAttribute('aria-label', id === 'gLang' ? I18N[lang].ui.language : label);
        button.querySelector('span').textContent = label;
      }
      this.controls.innerHTML = partKeys.map((k, i) => {
        const isPaint = k === 'paint';
        const choices = d[k].map((name, j) => {
          const color = isPaint ? ' style="--paint:' + PV.CAR_PAINTS[j] + '"' : '';
          return '<button class="' + (isPaint ? 'gPaint' : 'gPick') + '" data-part="' + k +
            '" data-value="' + j + '" aria-label="' + name + '" title="' + name + '"' + color +
            '>' + (isPaint ? '' : name) + '</button>';
        }).join('');
        const effect = d.effects[k] || '';
        return '<div class="gGroup ' + (i < 4 ? 'gExterior' : 'gMechanical') + '"><div class="gLabel">' + d.slots[i] +
          (isPaint ? '<span id="gPaintName"></span>' : '<span class="gEffect">' + effect + '</span>') + '</div><div class="gChoices" role="group" aria-label="' +
          d.slots[i] + '">' + choices + '</div></div>';
      }).join('');
      const labels = [d.power, 'BOOST', ...d.stats];
      this.stats.innerHTML = labels.map((name, i) =>
        '<div class="gStat' + (i < 2 ? ' gMechanical' : '') + '">' + name + '<strong></strong></div>'
      ).join('');
      this.showGroup();
      this.sync();
    }

    sync() {
      const { model, parts } = this.data, spec = parts[model];
      this.bounds = null;
      const [name, suffix] = fleetNames[model].split(' ');
      const heading = document.getElementById('gName');
      heading.classList.toggle('gLongName', fleetNames[model].length > 10);
      heading.innerHTML = name + '<span>' + suffix + '</span>';
      const setup = this.car.setup, ratios = PV.getGearbox(this.car);
      setGarageText('gIdx', '0' + (model + 1) + ' / 0' + fleetNames.length);
      setGarageText('gClass', this.copy.types[model] + ' · #' + PV.CAR_SPECS[model].no + ' · AWD · ' + setup.ps + ' PS');
      setGarageText('gMass', setup.mass + ' kg');
      setGarageText('fhGarageSub', fleetNames[model] + ' · ' + this.copy.paint[spec.paint]);
      document.getElementById('gPaintName').textContent = this.copy.paint[spec.paint];
      const spoilers = ['M6 10H26V13H19V21H16V13H6Z','M9 18H23V21H9Z','M6 3H31V6H24V9H28V12H23V20H20V12H7V9H20V6H6Z'];
      const hatchSpoilers = ['M2 4H20L14 7H11L17 15H13L5 7H2Z','M12 6H26V9H12Z','M1 2H21L17 5H10L14 9H18V12H14L17 16H13L3 6H1Z'];
      for (const button of this.fleet.children) {
        const i = +button.dataset.model;
        button.setAttribute('aria-pressed', String(i === model));
        button.style.setProperty('--carColor', PV.CAR_PAINTS[parts[i].paint]);
        const aero = button.querySelector('.gSpoiler');
        const choices = PV.CAR_SPECS[i].hatch ? hatchSpoilers : spoilers;
        aero.setAttribute('d', choices[parts[i].wing]);
      }
      for (const button of this.controls.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(spec[button.dataset.part] === +button.dataset.value));
      }
      // Both speed bars use the same scale as the speedometer.
      const speedScale = 240;
      [
        [setup.ps, ' PS', 600],
        [setup.boostLimit * 3.6, ' km/h', speedScale],
        [setup.drive * ratios.drive * 100, '%', 165],
        [setup.baseLimit * 3.6, ' km/h', speedScale],
        [setup.highGrip * 100, '%', 142],
        [setup.wet * 100, '%', 220],
      ].forEach(([value, unit, scale], i) => {
        const row = this.stats.children[i];
        row.querySelector('strong').textContent = Math.round(value) + unit;
        row.style.setProperty('--amount', Math.min(100, value / scale * 100) + '%');
      });
    }
  }


  // =========================================================================
  // 4. MAIN ENGINE BOOTSTRAP, MANGA PAUSE SETTINGS & ZERO-FLASH STREAMING
  // =========================================================================
  function browserLanguage() {
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    const tags = preferences.map(tag => tag.toLowerCase().replace(/_/g, '-'));
    const supported = code => Object.prototype.hasOwnProperty.call(I18N, code);
    return tags.find(supported) || tags.map(tag => tag.split('-')[0]).find(supported) || 'en';
  }

  PV.boot = async function boot() {
    let currentLang = browserLanguage();
    try {
      const saved = localStorage.getItem('hpt_lang');
      if (Object.prototype.hasOwnProperty.call(I18N, saved)) currentLang = saved;
    } catch (_) {}
    const T = () => I18N[currentLang] || I18N.en;
    const screen = document.getElementById('bootScreen');
    const state = document.getElementById('bootState');
    const rail = document.getElementById('bootRail');
    const percent = document.getElementById('bootPercent');
    const fill = document.getElementById('bootFill');

    // Count completed tasks, not elapsed time. Give the browser a paint before
    // each synchronous WebGL / Canvas2D batch, including the very first one.
    function bootStep(completed) {
      const labels = T().bootSteps;
      const ratio = completed / (labels.length - 1);
      const value = Math.round(ratio * 100);
      state.textContent = labels[completed];
      rail.setAttribute('aria-valuenow', value);
      percent.textContent = value + '%';
      fill.style.transform = 'scaleX(' + ratio + ')';
      if (ratio < 1) return new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
    }
    try {
      screen.lang = currentLang;
      document.documentElement.lang = currentLang;
      document.title = T().brandTitle;
      screen.addEventListener('cancel', e => e.preventDefault());
      screen.addEventListener('keydown', e => e.stopPropagation());
      if (screen.showModal) screen.showModal();
      await bootStep(0);
      const canvas = document.getElementById('glCanvas');
      const renderer = new PV.FramePostRenderer(canvas);
      const gl = renderer.gl;
      let contextLost = false;
      canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); contextLost = true; }, false);
      canvas.addEventListener('webglcontextrestored', () => { location.reload(); }, false);
      await bootStep(1);
      const textures = PV.createTextures(gl);
      await bootStep(2);
      const skyBackdrop = new PV.SkyBackdrop(gl);
      const track = new PV.TrackGround(gl, textures);
      const trees = new PV.TreesFoliage(gl, textures);
      const blades = new PV.BladesFlowers(gl);
      await bootStep(3);
      const car = new PV.RallyCar(gl, textures);
      const fx = new PV.RainFX(gl, textures);
      const audio = new RallyAudio();
      const paceNotes = new PaceNoteEngine(audio);
      const radio = new CarRadioEngine(audio);
      const gameplay = new PV.GameplayController();
      gameplay.setMode(gameplay.mode, car);
      let mobileCtrl = null;

      await bootStep(4);
      trees.rebuildFromTrack(track);
      blades.rebuildFromTrack(track);

      await bootStep(5);
      const segLabel = (rawName) => (T().segments && T().segments[rawName]) || rawName || 'HILL PASS';

      // Cached DOM handles
      const elDriftVal    = document.getElementById('driftVal');
      const elDriftSub    = document.getElementById('driftSub');
      const elCpDist      = document.getElementById('cpDist');
      const elBoostPct    = document.getElementById('boostPct');
      const elBoostLabel  = document.getElementById('lblBoost');
      const elBoostFill   = document.getElementById('boostFill');
      const elDial        = document.getElementById('driveDial');
      const elGearNum     = document.getElementById('gearNum');
      const elSpeedNum    = document.getElementById('speedNum');
      const elSpeedLabel  = document.getElementById('lblSpeed');
      const elSpeedArc    = document.getElementById('speedArc');
      const elNeedle      = document.getElementById('speedNeedle');
      const elRpmArc      = document.getElementById('rpmArc');
      const elRpmNum      = document.getElementById('rpmNum');
      const elMuteBtn     = document.getElementById('muteBtn');
      const elSettingsBtn = document.getElementById('settingsBtn');
      const elWaveInfo    = document.getElementById('waveInfo');
      const elCamBtn      = document.getElementById('camBtn');
      const elWeather     = document.getElementById('weatherStatus');
      const elWetness     = document.getElementById('roadWetness');
      const elClock       = document.getElementById('stageClock');
      const elHud         = document.getElementById('hud');
      const elPauseOv     = document.getElementById('pauseOverlay');
      const elFpsBadge    = document.getElementById('fpsBadge');
      const elFpsVal      = document.getElementById('fpsVal');
      const elFpsMs       = document.getElementById('fpsMs');

      // DOM diff cache
      const _domCache = Object.create(null);
      function setTxt(idOrEl, val) {
        const el = typeof idOrEl === 'string' ? document.getElementById(idOrEl) : idOrEl;
        if (!el) return;
        const key = el.id || '';
        if (key && _domCache[key] === val) return;
        if (key) _domCache[key] = val;
        el.textContent = val;
      }

      // Pause, Settings & Driving Preferences State
      let settingsOpen = true;
      let hasStartedDrive = false;
      let activeSettingsTab = 'graphics';
      let pauseBlend = 0.0;
      let pauseNeedsRender = true;
      let fovOffsetDeg = 0;
      let showFpsEnabled = false;
      try { showFpsEnabled = localStorage.getItem('hpt_show_fps') === '1'; } catch (_) {}
      let eyeAdaptLum = 1.0, eyeExposure = 1.0, eyeGlare = 0.0;
      let avgFrameMs = 16.67;
      function applyShowFps(on) {
        showFpsEnabled = !!on;
        if (elFpsBadge) elFpsBadge.classList.toggle('hidden-opt', !showFpsEnabled);
        try { localStorage.setItem('hpt_show_fps', showFpsEnabled ? '1' : '0'); } catch (_) {}
      }
      function updateFpsBadge(fpsNum, msNum) {
        if (!showFpsEnabled || !elFpsBadge) return;
        setTxt(elFpsVal, String(fpsNum));
        setTxt(elFpsMs, `${msNum.toFixed(1)}ms`);
        const tier = fpsNum >= 50 ? 'high' : (fpsNum >= 30 ? 'mid' : 'low');
        if (elFpsBadge.getAttribute('data-tier') !== tier) elFpsBadge.setAttribute('data-tier', tier);
      }
      applyShowFps(showFpsEnabled);
      let hudSwayEnabled = true;
      let simTime = 0, paused = false, frameCount = 0, fps = 60, lastFpsTime = performance.now(), fpsFrames = 0, nanCount = 0;
      let stageTime = 0, showcaseTravel = 0;

      let camMode = 'chase';
      let seatTravel = 0, seatView = false;
      let camOrbit = null;
      let handoff = null;
      const garage = new Garage(car, sound => {
        if (sound) {
          audio.ensureUnlocked();
          audio.playUiSound('select');
        }
        pauseNeedsRender = true;
      });
      document.getElementById('startBtn').addEventListener('click', () => closeSettings());
      document.getElementById('gOptions').addEventListener('click', () => setSettingsTab(activeSettingsTab));
      document.getElementById('fhGarageBtn').addEventListener('click', () => setSettingsTab('garage'));
      document.getElementById('gLang').addEventListener('click', () => {
        applyLanguage(({ en: 'zh', zh: 'ja', ja: 'en' })[currentLang]);
        pauseNeedsRender = true;
      });

      function syncVolume(id, level) {
        const value = Math.round(level * 100);
        document.getElementById(id).value = value;
        setTxt(id + 'Val', value + '%');
      }

      function syncSettingsUI() {
        const d = T(), u = d.ui;
        const g = renderer.getEffectiveGraphics ? renderer.getEffectiveGraphics() : {
          dpr: renderer.quality.dpr, shadowSize: renderer.quality.shadowSize,
          ssr: renderer.quality.ssr, lensQuality: renderer.quality.lensQuality || 2,
          kuwahara: renderer.quality.kuwahara, bloom: renderer.quality.bloom,
        };

        setTxt('fhQualPill', renderer.quality.label);
        setTxt('fhLangPill', d.langName);
        setTxt('fhFpsPill', `${fps} FPS • ${renderer.width}×${renderer.height}`);
        const sp = track.sampleAtS(car.s);
        setTxt('fhStagePill', `S${String(track.sectorCount || 1).padStart(2, '0')} • ${segLabel(sp ? sp.seg.name : 'ALPINE PASS')}`);

        // Preset cards
        document.querySelectorAll('#fhQualGrid .mg-card').forEach((btn) => {
          btn.classList.toggle('selected', btn.dataset.qual === renderer.qualityKey);
        });
        document.querySelectorAll('#fhLangGrid .mg-card').forEach((btn) => {
          btn.classList.toggle('selected', btn.dataset.lang === currentLang);
        });

        // Graphics fine controls
        const elDpr = document.getElementById('optDpr');
        if (elDpr) elDpr.value = String(Math.round(g.dpr * 100));
        setTxt('optDprVal', `${g.dpr.toFixed(2)}x`);
        document.querySelectorAll('#optShadowSeg .mg-seg-btn').forEach((b) => {
          b.classList.toggle('on', Number(b.dataset.shadow) === g.shadowSize);
        });
        document.querySelectorAll('#optLensSeg .mg-seg-btn').forEach((b) => {
          b.classList.toggle('on', Number(b.dataset.lens) === Math.round(g.lensQuality));
        });
        const setToggle = (id, on) => {
          const el = document.getElementById(id);
          if (!el) return;
          el.classList.toggle('on', !!on);
          setTxt(el, on ? u.on : u.off);
        };
        setToggle('optSsr', g.ssr);
        setToggle('optKuw', g.kuwahara);
        setToggle('optBloom', g.bloom);
        setToggle('fhAudioToggle', !audio.muted);
        setToggle('fhSpatialToggle', audio.spatialEnabled);
        updateAudioBtn(audio.muted);
        setToggle('optPaceVoice', audio.voiceOn);
        setToggle('optRadioToggle', radio.enabled);
        syncVolume('fhMasterVol', audio.masterVol);
        syncVolume('fhEngineVol', audio.engineVol);
        syncVolume('fhEnvVol', audio.envVol);
        syncVolume('fhVoiceVol', audio.voiceVol);
        syncVolume('fhRadioVol', radio.volume);
        setToggle('optPaceHud', paceNotes.bannerEnabled);
        setToggle('optHudSway', hudSwayEnabled);
        setToggle('optShowFps', showFpsEnabled);
        if (mobileCtrl) {
          setToggle('optMobileCtrl', mobileCtrl.enabled);
          setToggle('optMobileAutoGas', mobileCtrl.autoGas);
        }
        document.querySelectorAll('#optModeSeg .mg-seg-btn').forEach((b) => {
          b.classList.toggle('on', b.dataset.mode === gameplay.mode);
        });

        // Driving & Audio segmented controls
        document.querySelectorAll('#optTimingSeg .mg-seg-btn').forEach((b) => {
          b.classList.toggle('on', b.dataset.timing === paceNotes.timing);
          if (u.timing && u.timing[b.dataset.timing]) b.textContent = u.timing[b.dataset.timing];
        });
        document.querySelectorAll('#optCamSeg .mg-seg-btn').forEach((b) => {
          b.classList.toggle('on', b.dataset.cam === camMode);
        });
        const gearboxCopy = GARAGE_COPY[currentLang];
        setTxt('lblOptShift', gearboxCopy.slots[7] + ' · Q− E+');
        document.querySelectorAll('#optShiftSeg button').forEach(b => {
          b.textContent = gearboxCopy.shift[+b.dataset.shift];
          b.classList.toggle('on', +b.dataset.shift === +car.manual);
          b.setAttribute('aria-pressed', String(+b.dataset.shift === +car.manual));
        });
        document.getElementById('optFov').value = fovOffsetDeg;
        setTxt('optFovVal', fovOffsetDeg === 0 ? 'STD' : `${fovOffsetDeg > 0 ? '+' : ''}${fovOffsetDeg}°`);

        // Live acoustic readout tags
        const ast = audio.getState();
        const spKey = ast.tunnel > 0.35 ? 'tunnel' : (ast.bridge > 0.35 ? 'bridge' : 'outdoor');
        setTxt('fhAcSpace', `${u.spaceLbl}: ${u.space[spKey] || spKey}`);
        setTxt('fhAcView', `${u.micLbl}: ${u.mic[camMode] || camMode}`);
        setTxt('fhAcSurf', `${u.surfLbl}: ${u.surf[ast.surface] || ast.surface}`);
        setTxt('fhAcBass', `${u.bassLbl}: +${ast.bassBoostDb}dB`);
      }

      function applyLanguage(lang, remember = true) {
        if (!Object.prototype.hasOwnProperty.call(I18N, lang)) return currentLang;
        currentLang = lang;
        garage.localize(lang);
        // Only a deliberate choice overrides the next browser-language match.
        if (remember) {
          try { localStorage.setItem('hpt_lang', lang); } catch (_) {}
        }
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : (lang === 'ja' ? 'ja-JP' : 'en');
        const d = T(), u = d.ui;
        document.title = d.brandTitle;
        // Co-Driver speech ALWAYS stays unified English ('en-US')!
        audio.speechLang = 'en-US';

        // HUD labels
        setTxt('lblDriftScore', d.driftScore);
        elSpeedNum.setAttribute('aria-label', d.speed);
        elGearNum.setAttribute('aria-label', d.gear);
        setTxt('hintDrift', d.hintDrift);
        setTxt('hintBoost', d.hintBoost);
        setTxt('hintRadio', d.hintRadio);
        setTxt('hintView', d.hintView);
        setTxt('hintStage', d.hintStage);
        setTxt('hintPause', d.hintPause);
        setTxt('settingsBtnTxt', d.settingsBtn);

        // Bottom-right retained buttons
        setTxt(elCamBtn, d.cam[camMode] || d.cam.chase);

        // Manga Settings menu labels
        setTxt('fhBrandTitle', d.brandTitle);
        setTxt('fhPauseSub', d.pauseSub);
        setTxt('fhResumeTxt', u.resume);
        setTxt('fhResumeSub', u.resumeSub);
        setTxt('fhTabGraphicsTxt', u.graphics);
        setTxt('fhTabGraphicsSub', u.graphicsSub);
        setTxt('fhTabAudioTxt', u.audio);
        setTxt('fhTabAudioSub', u.audioSub);
        setTxt('fhTabDrivingTxt', u.driving);
        setTxt('fhTabDrivingSub', u.drivingSub);
        setTxt('fhTabLanguageTxt', u.language);
        setTxt('fhTabLanguageSub', u.languageSub);
        setTxt('fhNewStageTxt', u.newStage);
        setTxt('fhNewStageSub', u.newStageSub);

        setTxt('fhGfxTitle', u.gfxTitle);
        setTxt('fhAudTitle', u.audTitle);
        setTxt('fhDrvTitle', u.drvTitle);
        setTxt('fhLangTitle', u.langTitle);

        setTxt('lblOptDpr', u.optDpr); setTxt('lblOptShadow', u.optShadow);
        setTxt('lblOptSsr', u.optSsr); setTxt('lblOptKuw', u.optKuw);
        setTxt('lblOptLens', u.optLens); setTxt('lblOptBloom', u.optBloom);
        setTxt('fhLblMasterVol', u.masterVol); setTxt('fhLblEngineVol', u.engineVol);
        setTxt('fhLblEnvVol', u.envVol); setTxt('fhLblVoiceVol', u.voiceVol);
        setTxt('fhLblRadioVol', u.radioVol); setTxt('lblOptRadio', u.optRadio);
        setTxt('fhLblSpatial', u.spatialToggle); setTxt('lblOptPaceVoice', u.optPaceVoice);
        setTxt('lblOptCallTiming', u.optCallTiming);
        setTxt('lblOptCam', u.optCam); setTxt('lblOptFov', u.optFov);
        setTxt('lblOptPaceHud', u.optPaceHud); setTxt('lblOptHudSway', u.optHudSway);
        setTxt('lblOptShowFps', u.optShowFps);
        setTxt('lblOptGameMode', u.optGameMode); setTxt('optModeStage', u.modeStage); setTxt('optModeCruise', u.modeCruise);
        setTxt('lblOptMobileCtrl', u.optMobileCtrl); setTxt('lblOptMobileAutoGas', u.optMobileAutoGas);
        if (mobileCtrl) mobileCtrl.applyLabels(lang);
        setTxt('optCamChase', d.cam.chase); setTxt('optCamCockpit', d.cam.cockpit);

        setTxt('fhFootResume', u.footResume);
        setTxt('fhFootTabs', u.footTabs);
        setTxt('fhFootMute', u.footMute);
        setTxt('fhFootView', u.footView);
        setTxt('fhFootStatus', u.footStatus);

        document.querySelectorAll('[data-qname]').forEach((el) => {
          const k = el.dataset.qname;
          if (d.qual[k]) {
            el.textContent = d.qual[k].name;
            const badge = el.parentElement.querySelector('.mg-card-badge');
            if (badge) badge.textContent = PV.QUALITY_PRESETS[k].dpr.toFixed(2) + 'x';
          }
        });
        document.querySelectorAll('[data-qdesc]').forEach((el) => {
          const k = el.dataset.qdesc;
          if (d.qual[k]) el.textContent = d.qual[k].desc;
        });

        delete _domCache.waveInfo; delete _domCache.cpDist; delete _domCache.driftSub; delete _domCache.boostPct;
        updateLaunchCopy();
        syncSettingsUI();
        updateHUD();
        return currentLang;
      }

      const panels = { graphics: 'fhPanelGraphics', audio: 'fhPanelAudio', driving: 'fhPanelDriving', language: 'fhPanelLanguage' };
      const ALL_TABS = Object.keys(panels);
      function setSettingsTab(tab) {
        const inGarage = tab === 'garage';
        if (inGarage !== garage.visible) {
          handoff = null;
          seatTravel = inGarage || camMode === 'chase' ? 0 : 1;
          garage.show(inGarage);
          paused = !inGarage;
          pauseBlend = inGarage ? 0 : 1;
          audio.setPaused(paused);
          updateCamera(0, true);
          pauseNeedsRender = true;
          elPauseOv.setAttribute('aria-hidden', String(inGarage));
        }
        if (inGarage) return;
        activeSettingsTab = ALL_TABS.indexOf(tab) >= 0 ? tab : 'graphics';
        document.querySelectorAll('.mg-nav[data-tab]').forEach((b) => {
          b.classList.toggle('active', b.dataset.tab === activeSettingsTab);
        });
        ALL_TABS.forEach((k) => {
          const p = document.getElementById(panels[k]);
          if (p) p.classList.toggle('active', k === activeSettingsTab);
        });
        syncSettingsUI();
      }

      function updateLaunchCopy() {
        const d = T(), u = d.ui;
        if (!hasStartedDrive) {
          setTxt('fhResumeTxt', currentLang === 'zh' ? '开始驾驶' : (currentLang === 'ja' ? 'ステージ開始' : 'START STAGE'));
          setTxt('fhResumeSub', currentLang === 'zh' ? '进入山道拉力实机赛段' : (currentLang === 'ja' ? '山道ラリーステージへ出発' : 'Launch into the mountain rally stage'));
          setTxt('fhPauseSub', currentLang === 'zh' ? '准备出发 // 山道拉力赛段' : (currentLang === 'ja' ? '出走準備 // 山道ラリーステージ' : 'READY // MOUNTAIN RALLY STAGE'));
        } else {
          setTxt('fhResumeTxt', u.resume);
          setTxt('fhResumeSub', u.resumeSub);
          setTxt('fhPauseSub', d.pauseSub);
        }
        document.querySelector('#startBtn span').textContent = garage.copy.take;
      }

      function openSettings(tab, instant, silent) {
        if (tab) setSettingsTab(tab);
        keys.clear();
        if (mobileCtrl) mobileCtrl.clearAll();
        paceNotes.standBy();
        settingsOpen = true;
        paused = !garage.visible;
        if (instant) pauseBlend = paused ? 1.0 : 0.0;
        pauseNeedsRender = true;
        document.body.classList.add('pause-open');
        if (elPauseOv) elPauseOv.setAttribute('aria-hidden', String(garage.visible));
        elHud.style.transitionDelay = '';
        elHud.inert = true;
        const envNow = track.getAcousticEnv ? track.getAcousticEnv(car.s, _acousticEnv) : _acousticEnv;
        audio.update(car, envNow, garage.visible ? 'chase' : camMode, 0.016);
        audio.setPaused(paused);
        if (!silent) audio.playUiSound('pause');
        updateLaunchCopy();
        syncSettingsUI();
      }

      // The pass is endless. Only the first takeover or a fresh course starts a run.
      function beginRun() {
        if (hasStartedDrive) return;
        hasStartedDrive = true;
        window.ShortGame?.start();
      }
      function finishRun() {
        if (!hasStartedDrive) return;
        hasStartedDrive = false;
        window.ShortGame?.finish();
      }

      function closeSettings(instant) {
        const takeover = garage.visible;
        if (takeover) {
          // Capture the last displayed pose, including an unfinished drag, before
          // hiding the garage. Player input is active throughout the camera move.
          const dx = camPos[0] - camLook[0], dz = camPos[2] - camLook[2];
          const radius = Math.hypot(dx, dz);
          const proj = renderer.projMat;
          handoff = {
            start: simTime, yaw: Math.atan2(dx, dz), radius,
            focusY: garage.focusY, focusZ: garage.focusZ,
            rise: (camPos[1] - camLook[1]) / radius,
            halfHeight: radius / proj[5], shiftX: proj[8], shiftY: proj[9],
          };
          camOrbit = null;
          seatTravel = 0;
          if (camMode !== 'chase') setCameraMode('chase');
          garage.show(false);
          instant = true;
        }
        elHud.inert = false;
        beginRun();
        settingsOpen = false;
        paused = false;
        if (takeover) {
          updateCamera(0, true);
          elHud.style.transitionDelay = '0.14s';
          nextHudTime = simTime;
        }
        if (instant) pauseBlend = 0.0;
        document.body.classList.remove('pause-open');
        if (elPauseOv) elPauseOv.setAttribute('aria-hidden', 'true');
        audio.ensureUnlocked();
        audio.setPaused(false);
        audio.playUiSound('resume');
        updateLaunchCopy();
      }

      function applyQuality(q) {
        renderer.setQuality(q);
        pauseNeedsRender = true;
        syncSettingsUI();
      }

      function wetnessLabel(d) {
        return d.ui.roadWetness + ' ' + Math.round(car.roadWetness * 100) + '%';
      }
      function clockLabel() {
        const mins = PV.LIGHT.clockMinutes;
        return String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0');
      }
      function setCameraMode(m) {
        camMode = (m === 'cockpit') ? 'cockpit' : 'chase';
        setTxt(elCamBtn, T().cam[camMode] || (camMode === 'cockpit' ? 'COCKPIT' : 'CHASE'));
      }
      function applyCamModeUI(m, immediate = false) {
        setCameraMode(m);
        if (immediate) {
          handoff = null;
          seatTravel = camMode === 'cockpit' ? 1 : 0;
          updateCamera(0, true);
        }
        pauseNeedsRender = true;
        syncSettingsUI();
        return camMode;
      }
      function updateAudioBtn(muted) { if (!elMuteBtn) return; elMuteBtn.setAttribute('data-muted', muted ? '1' : '0'); elMuteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false'); }

      function resetRunWithNewSeed(customSeed) {
        handoff = null;
        const nextSeed = (typeof customSeed === 'number' && Number.isFinite(customSeed))
          ? (customSeed >>> 0)
          : ((Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0);
        PV.startWeather();
        track.reset(nextSeed);
        trees.rebuildFromTrack(track);
        blades.rebuildFromTrack(track);
        paceNotes.reset();
        car.reset();
        boostView = headLon = 0;
        seatTravel = camMode === 'cockpit' ? 1 : 0;
        gameplay.setMode(gameplay.mode, car);
        gameplay.reset();
        fx.clear();
        simTime = stageTime = showcaseTravel = nextHudTime = 0;
        car.step(0.016, { steer: 0, throttle: 0, brake: 0, handbrake: false, boost: false }, track);
        updateCamera(0.016, true);
        pauseNeedsRender = true;
        return nextSeed;
      }

      // === WIRE ALL MANGA SETTINGS MENU CONTROLS ===
      if (elSettingsBtn) elSettingsBtn.addEventListener('click', () => { openSettings(activeSettingsTab); elSettingsBtn.blur(); });
      const elResumeBtn = document.getElementById('fhResumeBtn');
      if (elResumeBtn) elResumeBtn.addEventListener('click', () => closeSettings());
      const elNewStageBtn = document.getElementById('fhNewStageBtn');
      function startNewStage() {
        finishRun();
        resetRunWithNewSeed();
        if (settingsOpen) closeSettings();
        else beginRun();
      }
      elNewStageBtn.addEventListener('click', startNewStage);

      document.querySelectorAll('.mg-nav[data-tab]').forEach((btn) => {
        btn.addEventListener('click', () => { audio.playUiSound('select'); setSettingsTab(btn.dataset.tab); });
      });
      document.querySelectorAll('#fhQualGrid .mg-card').forEach((btn) => {
        btn.addEventListener('click', () => { audio.playUiSound('select'); applyQuality(btn.dataset.qual); });
      });
      document.querySelectorAll('#fhLangGrid .mg-card').forEach((btn) => {
        btn.addEventListener('click', () => { audio.playUiSound('select'); applyLanguage(btn.dataset.lang); });
      });

      // Graphics Fine Controls
      const elOptDpr = document.getElementById('optDpr');
      if (elOptDpr) elOptDpr.addEventListener('input', () => {
        const dpr = (Number(elOptDpr.value) || 100) / 100;
        renderer.setCustomOption('dpr', dpr);
        pauseNeedsRender = true;
        syncSettingsUI();
      });
      document.querySelectorAll('#optShadowSeg .mg-seg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          audio.playUiSound('select');
          renderer.setCustomOption('shadowSize', Number(b.dataset.shadow));
          pauseNeedsRender = true; syncSettingsUI();
        });
      });
      document.querySelectorAll('#optLensSeg .mg-seg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          audio.playUiSound('select');
          renderer.setCustomOption('lensQuality', Number(b.dataset.lens));
          pauseNeedsRender = true; syncSettingsUI();
        });
      });
      const wireGfxToggle = (id, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('click', () => {
          const g = renderer.getEffectiveGraphics();
          renderer.setCustomOption(key, !g[key]);
          audio.playUiSound('select');
          pauseNeedsRender = true; syncSettingsUI();
        });
      };
      wireGfxToggle('optSsr', 'ssr');
      wireGfxToggle('optKuw', 'kuwahara');
      wireGfxToggle('optBloom', 'bloom');

      // Audio & Co-Driver Controls
      const elMasterVol = document.getElementById('fhMasterVol');
      const elEngineVol = document.getElementById('fhEngineVol');
      const elEnvVol    = document.getElementById('fhEnvVol');
      const elVoiceVol  = document.getElementById('fhVoiceVol');
      if (elMasterVol) elMasterVol.addEventListener('input', () => {
        const v = Number(elMasterVol.value) || 0;
        setTxt('fhMasterVolVal', `${v}%`);
        audio.setVolumes(v / 100, undefined, undefined, undefined);
      });
      if (elEngineVol) elEngineVol.addEventListener('input', () => {
        const v = Number(elEngineVol.value) || 0;
        setTxt('fhEngineVolVal', `${v}%`);
        audio.setVolumes(undefined, v / 100, undefined, undefined);
      });
      if (elEnvVol) elEnvVol.addEventListener('input', () => {
        const v = Number(elEnvVol.value) || 0;
        setTxt('fhEnvVolVal', `${v}%`);
        audio.setVolumes(undefined, undefined, v / 100, undefined);
      });
      if (elVoiceVol) elVoiceVol.addEventListener('input', () => {
        const v = Number(elVoiceVol.value) || 0;
        setTxt('fhVoiceVolVal', `${v}%`);
        audio.setVolumes(undefined, undefined, undefined, v / 100);
      });
      const elRadioVol = document.getElementById('fhRadioVol');
      if (elRadioVol) elRadioVol.addEventListener('input', () => {
        const v = Number(elRadioVol.value) || 0;
        setTxt('fhRadioVolVal', `${v}%`);
        radio.setVolume(v / 100);
      });
      const elRadioTg = document.getElementById('optRadioToggle');
      if (elRadioTg) elRadioTg.addEventListener('click', () => {
        radio.toggle();
        audio.playUiSound('select');
        syncSettingsUI();
      });
      const elRadioPwr = document.getElementById('radioPwrBtn');
      const elRadioPrev = document.getElementById('radioPrevBtn');
      const elRadioNext = document.getElementById('radioNextBtn');
      if (elRadioPwr) elRadioPwr.addEventListener('click', () => { radio.toggle(); syncSettingsUI(); elRadioPwr.blur(); });
      if (elRadioPrev) elRadioPrev.addEventListener('click', () => { radio.tune(-1, false); syncSettingsUI(); elRadioPrev.blur(); });
      if (elRadioNext) elRadioNext.addEventListener('click', () => { radio.tune(1, false); syncSettingsUI(); elRadioNext.blur(); });
      const elAudioTg = document.getElementById('fhAudioToggle');
      if (elAudioTg) elAudioTg.addEventListener('click', () => {
        const m = audio.toggle();
        updateAudioBtn(m);
        if (!m) audio.playUiSound('select');
        syncSettingsUI();
      });
      const resetTab = {
        graphics() { applyQuality(renderer.defaultQuality); },
        audio() {
          audio.setVolumes(...DEFAULT_VOLUMES);
          audio.setSpatialEnabled(true);
          audio.setVoiceEnabled(true);
          audio.setMuted(false);
          radio.setVolume(DEFAULT_RADIO_VOLUME);
          radio.setEnabled(true, true);
          paceNotes.setTiming('normal');
          syncSettingsUI();
        },
        driving() {
          fovOffsetDeg = 0;
          hudSwayEnabled = true;
          applyShowFps(false);
          paceNotes.setBannerEnabled(true);
          gameplay.setMode('stage', car);
          mobileCtrl.setEnabled(mobileCtrl.defaultEnabled);
          mobileCtrl.setAutoGas(true);
          if (car.manual) setShiftMode(0);
          applyCamModeUI('chase');
          updateCamera(0.016, true);
          updateHUD();
        },
        language() {
          try { localStorage.removeItem('hpt_lang'); } catch (_) {}
          applyLanguage(browserLanguage(), false);
        },
      };
      const resetTemplate = document.getElementById('fhResetTemplate');
      for (const tab of ALL_TABS) {
        const header = document.getElementById(panels[tab]).querySelector('.mg-head');
        const button = resetTemplate.content.firstElementChild.cloneNode(true);
        if (tab === 'graphics') button.id = 'fhResetBtn';
        button.addEventListener('click', () => {
          resetTab[tab]();
          audio.playUiSound('select');
        });
        header.appendChild(button);
      }
      const elSpatialTg = document.getElementById('fhSpatialToggle');
      if (elSpatialTg) elSpatialTg.addEventListener('click', () => {
        audio.setSpatialEnabled(!audio.spatialEnabled);
        audio.playUiSound('select'); syncSettingsUI();
      });
      const elPaceVoiceTg = document.getElementById('optPaceVoice');
      if (elPaceVoiceTg) elPaceVoiceTg.addEventListener('click', () => {
        audio.setVoiceEnabled(!audio.voiceOn);
        audio.playUiSound('select'); syncSettingsUI();
      });
      document.querySelectorAll('#optTimingSeg .mg-seg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          paceNotes.setTiming(b.dataset.timing);
          audio.playUiSound('select'); syncSettingsUI();
        });
      });

      // Driving & HUD Controls
      function setShiftMode(shift) {
        garage.data.parts[garage.data.model].shift = shift;
        garage.equip(true);
        syncSettingsUI();
      }
      document.querySelectorAll('#optShiftSeg button').forEach(b => {
        b.addEventListener('click', () => setShiftMode(+b.dataset.shift));
      });
      for (const [id, delta] of [['mDown', -1], ['mUp', 1]]) {
        document.getElementById(id).addEventListener('pointerdown', e => {
          e.preventDefault();
          if (!settingsOpen) car.shift(delta);
        });
      }
      document.querySelectorAll('#optCamSeg .mg-seg-btn').forEach((b) => {
        b.addEventListener('click', () => { audio.playUiSound('select'); applyCamModeUI(b.dataset.cam); });
      });
      const elOptFov = document.getElementById('optFov');
      if (elOptFov) elOptFov.addEventListener('input', () => {
        fovOffsetDeg = Number(elOptFov.value) || 0;
        updateCamera(0.016, true);
        pauseNeedsRender = true; syncSettingsUI();
      });
      const elPaceHudTg = document.getElementById('optPaceHud');
      if (elPaceHudTg) elPaceHudTg.addEventListener('click', () => {
        paceNotes.setBannerEnabled(!paceNotes.bannerEnabled);
        audio.playUiSound('select'); syncSettingsUI();
      });
      const elHudSwayTg = document.getElementById('optHudSway');
      if (elHudSwayTg) elHudSwayTg.addEventListener('click', () => {
        hudSwayEnabled = !hudSwayEnabled;
        if (!hudSwayEnabled && elHud) {
          elHud.style.setProperty('--hx', '0px'); elHud.style.setProperty('--hy', '0px');
          elHud.style.setProperty('--hrx', '0deg'); elHud.style.setProperty('--hry', '0deg');
          elHud.style.setProperty('--hrz', '0deg'); elHud.style.setProperty('--hscale', '1');
        }
        audio.playUiSound('select'); syncSettingsUI();
      });
      const elShowFpsTg = document.getElementById('optShowFps');
      if (elShowFpsTg) elShowFpsTg.addEventListener('click', () => {
        applyShowFps(!showFpsEnabled);
        updateFpsBadge(fps, avgFrameMs);
        audio.playUiSound('select'); syncSettingsUI();
      });
      document.querySelectorAll('#optModeSeg .mg-seg-btn').forEach((b) => {
        b.addEventListener('click', () => {
          gameplay.setMode(b.dataset.mode, car);
          audio.playUiSound('select'); syncSettingsUI(); updateHUD();
        });
      });
      mobileCtrl = new PV.MobileTouchController({
        onToggleCam: () => applyCamModeUI(camMode === 'chase' ? 'cockpit' : 'chase'),
        onOpenSettings: () => openSettings(activeSettingsTab),
      });
      const elMobileTg = document.getElementById('optMobileCtrl');
      if (elMobileTg) elMobileTg.addEventListener('click', () => {
        mobileCtrl.setEnabled(!mobileCtrl.enabled);
        audio.playUiSound('select'); syncSettingsUI();
      });
      const elMobileAgTg = document.getElementById('optMobileAutoGas');
      if (elMobileAgTg) elMobileAgTg.addEventListener('click', () => {
        mobileCtrl.setAutoGas(!mobileCtrl.autoGas);
        audio.playUiSound('select'); syncSettingsUI();
      });

      // Wire Bottom-Right Retained Controls
      if (elMuteBtn) elMuteBtn.addEventListener('click', () => { updateAudioBtn(audio.toggle()); elMuteBtn.blur(); });
      if (elCamBtn) elCamBtn.addEventListener('click', () => {
        applyCamModeUI(camMode === 'chase' ? 'cockpit' : 'chase');
        elCamBtn.blur();
      });

      const keys = new Set();
      let gamepadsEnabled = typeof navigator.getGamepads === 'function';
      const driveKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight']);
      // A hidden tab can be driving, already paused, or in the moving garage.
      // Silence all three without changing the saved mute/volume settings.
      let pageHidden = false;
      function syncAudioFocus() {
        audio.setBackgrounded(pageHidden || document.hidden || !document.hasFocus());
      }
      window.addEventListener('blur', () => {
        keys.clear();
        audio.setBackgrounded(true);
      });
      window.addEventListener('focus', syncAudioFocus);
      window.addEventListener('pagehide', event => {
        pageHidden = true;
        syncAudioFocus();
        if (!event.persisted) finishRun();
      });
      window.addEventListener('pageshow', () => { pageHidden = false; syncAudioFocus(); });
      document.addEventListener('visibilitychange', () => {
        syncAudioFocus();
        if (document.hidden && !settingsOpen) openSettings(activeSettingsTab, true, true);
      });
      syncAudioFocus();
      // Some browsers require another gesture to resume after the screen locks.
      function unlockAudio() {
        if (audio.backgrounded) syncAudioFocus();
        audio.ensureUnlocked();
      }
      window.addEventListener('pointerdown', unlockAudio, true);
      window.addEventListener('keydown', unlockAudio, true);
      window.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && !e.repeat) {
          e.preventDefault();
          if (settingsOpen) closeSettings();
          else openSettings(activeSettingsTab);
          return;
        }
        if (e.code === 'KeyM' && !e.repeat) { updateAudioBtn(audio.toggle()); return; }
        if (e.code === 'KeyG' && !e.repeat) {
          if (garage.visible) closeSettings();
          else if (settingsOpen) setSettingsTab('garage');
          else openSettings('garage', true);
          return;
        }
        if (e.code === 'KeyR' && !garage.visible && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
          e.preventDefault();
          startNewStage();
          return;
        }
        if (garage.visible && e.code === 'KeyW' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
          closeSettings();
          keys.add(e.code);
          return;
        }
        if (settingsOpen) {
          if (garage.visible && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
            e.preventDefault();
            if (!e.repeat) garage.next(e.code === 'ArrowLeft' ? -1 : 1);
            return;
          }
          if (!e.repeat && (e.code === 'Enter' || e.code === 'Space')) {
            if (e.target.closest?.('button:focus-visible')) return;
            e.preventDefault();
            closeSettings();
            return;
          }
          if (!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^(Digit|Numpad)[1-4]$/.test(e.code)) {
            e.preventDefault();
            audio.playUiSound('select');
            setSettingsTab(ALL_TABS[Number(e.code.slice(-1)) - 1]);
          } else if (!garage.visible && !e.repeat && (e.code === 'ArrowUp' || e.code === 'ArrowDown')) {
            e.preventDefault();
            const idx = ALL_TABS.indexOf(activeSettingsTab);
            const dir = e.code === 'ArrowDown' ? 1 : -1;
            audio.playUiSound('hover');
            setSettingsTab(ALL_TABS[(idx + dir + ALL_TABS.length) % ALL_TABS.length]);
          }
          return;
        }
        if (driveKeys.has(e.code)) {
          if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
          // A held menu shortcut must not turn into a driving input on repeat.
          if (!e.repeat) keys.add(e.code);
          return;
        }
        if (!e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && (e.code === 'KeyQ' || e.code === 'KeyE')) {
          car.shift(e.code === 'KeyQ' ? -1 : 1);
        }
        if (e.code === 'KeyV' && !e.repeat) applyCamModeUI(camMode === 'chase' ? 'cockpit' : 'chase');
        if (e.code === 'KeyB' && !e.repeat) { radio.toggle(); syncSettingsUI(); }
        if (e.code === 'BracketLeft' && !e.repeat) { radio.tune(-1, false); syncSettingsUI(); }
        if (e.code === 'BracketRight' && !e.repeat) { radio.tune(1, false); syncSettingsUI(); }
      });
      window.addEventListener('keyup', (e) => keys.delete(e.code));
      window.addEventListener('resize', () => {
        renderer.resize(window.innerWidth, window.innerHeight);
        garage.bounds = null;
        if (garage.visible) garage.centerSelection();
        pauseNeedsRender = true;
      });

      // Reusable input & acoustic env objects (zero GC per frame)
      const _inputReuse = { steer: 0, throttle: 0, brake: 0, handbrake: false, boost: false };
      const coasting = { steer: 0, throttle: 0, brake: 0, handbrake: false, boost: false };
      const _acousticEnv = { tunnel: 0, bridge: 0, surfMode: 0, themeId: 0, bridgeStyle: 'none', waterNearby: 0, forestFactor: 0, exposure: 0.5 };
      const _upVecReuse = [0, 1, 0];
      const _dtHudReuse = {};
      let dialSpeed = -1, dialRpm = -1, dialCharge = -1;

      function readInput() {
        let steer = 0, throttle = 0, brake = 0, handbrake = false, boost = false;
        if (keys.has('KeyA') || keys.has('ArrowLeft')) steer -= 1;
        if (keys.has('KeyD') || keys.has('ArrowRight')) steer += 1;
        if (keys.has('KeyW') || keys.has('ArrowUp')) throttle = 1;
        if (keys.has('KeyS') || keys.has('ArrowDown')) brake = 1;
        if (keys.has('Space')) handbrake = true;
        if (keys.has('ShiftLeft') || keys.has('ShiftRight')) boost = true;
        // Embedded games can expose the API but deny it via Permissions Policy.
        let pads;
        if (gamepadsEnabled) {
          try { pads = navigator.getGamepads(); }
          catch (error) {
            if (error.name !== 'SecurityError') throw error;
            gamepadsEnabled = false;
          }
        }
        let gp = null;
        if (pads) for (const pad of pads) {
          if (pad && pad.connected) { gp = pad; break; }
        }
        if (gp) {
          const axis = gp.axes[0] || 0;
          // Rescale the live range continuously from zero at the deadzone.
          if (Math.abs(axis) > 0.12) steer = Math.sign(axis) * (Math.abs(axis) - 0.12) / 0.88;
          if (gp.buttons[7] && gp.buttons[7].value > 0.1) throttle = gp.buttons[7].value;
          if (gp.buttons[6]?.value > 0.1) brake = gp.buttons[6].value;
          if (gp.buttons[4] && gp.buttons[4].pressed) handbrake = true;
          if (gp.buttons[5] && gp.buttons[5].pressed) boost = true;
        }
        _inputReuse.steer = steer; _inputReuse.throttle = throttle; _inputReuse.brake = brake;
        _inputReuse.handbrake = handbrake; _inputReuse.boost = boost;
        if (mobileCtrl) mobileCtrl.mergeInput(_inputReuse, settingsOpen);
        return _inputReuse;
      }

      const camPos = [0, 3, -8], camLook = [0, 1, 10];
      let springSwing = 0, springSwingVel = 0, camRoll = 0;
      let boostView = 0, headLon = 0;
      let reverseView = 0, smoothCamYaw = 0, smoothCamPitch = 0, smoothDistBack = 5.5, smoothFov = 55.0, smoothHeight = 1.72, smoothShake = 0.0;
      let nextHudTime = 0;
      let hudX = 0, hudY = 0, hudRX = 0, hudRY = 0, hudRZ = 0, hudScale = 1.0;
      let prevCamYawForHud = 0, prevSpeedForHud = 0;

      // Orbit the moving chase rig around the car. A straight eye-position
      // blend from the front would cross the windshield and the passenger cell.
      function blendHandoff() {
        const h = handoff, proj = renderer.projMat;
        const dx = camPos[0] - car.pos[0], dz = camPos[2] - car.pos[2];
        const yaw = Math.atan2(dx, dz), reach = Math.hypot(dx, dz);
        if (h.arc === undefined) {
          const delta = h.yaw - yaw;
          h.arc = Math.atan2(Math.sin(delta), Math.cos(delta));
          h.duration = 0.44 + 0.46 * Math.abs(h.arc) / Math.PI;
        }
        const t = (simTime - h.start) / h.duration;
        if (t >= 1) {
          handoff = null;
          return;
        }
        const ease = t * t * (3 - 2 * t), remaining = 1 - ease;
        const turn = h.arc * remaining, angle = yaw + turn - car.yaw;
        const side = Math.sin(angle), along = Math.cos(angle);
        const distance = h.radius * remaining + reach * ease;
        // Tighten the arc broadside, then return to the exact chase distance.
        const clearance = orbitRadius(car, angle, Math.min(distance, 5.14 + 2.10 * along * along));
        const radius = clearance + (distance - clearance) * ease ** 4;
        const slope = along * Math.sin(car.pitch) - side * Math.sin(car.bank);
        const offsetX = h.focusZ * Math.sin(car.yaw) * remaining;
        const offsetZ = h.focusZ * Math.cos(car.yaw) * remaining;
        const focusY = car.altitude + 0.71 + h.focusY * remaining;
        const height = focusY + radius * ((0.194 + slope) * ease + h.rise * remaining);
        camPos[0] = car.pos[0] + offsetX + Math.sin(yaw + turn) * radius;
        camPos[1] = height * remaining + camPos[1] * ease;
        camPos[2] = car.pos[2] + offsetZ + Math.cos(yaw + turn) * radius;

        // Keep the car in frame until the camera clears the flank. Then bring
        // the road ahead into view, including the normal grade and reverse aim.
        const lead = ease ** 3, sin = Math.sin(turn), cos = Math.cos(turn);
        const x = camLook[0] - car.pos[0], z = camLook[2] - car.pos[2];
        camLook[0] = car.pos[0] + offsetX + (x * cos + z * sin) * lead;
        camLook[1] = focusY * (1 - lead) + camLook[1] * lead;
        camLook[2] = car.pos[2] + offsetZ + (z * cos - x * sin) * lead;

        // Interpolate framing at car depth so a shorter radius doesn't zoom
        // into the doors. Leave enough horizontal space in portrait.
        const aspect = renderer.width / renderer.height;
        const half = h.halfHeight * remaining + reach / proj[5] * ease;
        proj[5] = radius / Math.max(half, 2.7 * Math.abs(sin) / aspect);
        proj[0] = proj[5] / aspect;
        proj[8] = h.shiftX * remaining;
        proj[9] = h.shiftY * remaining;
        renderer.workshopLight = remaining;
      }

      function updateCamera(dt, snap) {
        boostView += ((car.boosting ? 1 : 0) - boostView) * (1 - Math.exp(-6.5 * dt));
        const sp = track.sampleAtS(car.s);
        const spAhead = track.sampleAtS(car.s + 16.0);
        const roadYaw = sp ? sp.yaw : car.yaw;
        // Follow the driver's heading promptly, keeping some road preview in a slide.
        const driving = !car.autoDemo && !car.reversing;
        const targetYaw = driving
          ? roadYaw + car.headingErr * 0.70 - car.driftAngle * 0.30 * Math.min(1, car.speed / 15)
          : roadYaw + car.headingErr * 0.44 + car.driftAngle * 0.14;
        const targetPitch = car.pitch;
        if (snap) {
          smoothCamYaw = targetYaw;
          smoothCamPitch = targetPitch;
        } else {
          let dy = targetYaw - smoothCamYaw;
          while (dy > Math.PI) dy -= Math.PI * 2;
          while (dy < -Math.PI) dy += Math.PI * 2;
          smoothCamYaw += dy * (1.0 - Math.exp(-(driving ? 16 : 10.5) * dt));
          smoothCamPitch += (targetPitch - smoothCamPitch) * (1.0 - Math.exp(-7.5 * dt));
        }
        const sy = Math.sin(smoothCamYaw), cy = Math.cos(smoothCamYaw);
        const rx = -cy, rz = sy;

        const targetSwing = -car.driftAngle * 0.68 - 0.04;
        if (snap) {
          springSwing = targetSwing; springSwingVel = 0;
        } else {
          const omega = 6.8;
          const acc = omega * omega * (targetSwing - springSwing) - 2.0 * omega * springSwingVel;
          springSwingVel += acc * dt;
          springSwing += springSwingVel * dt;
        }

        const speedFrac = Math.min(1, car.speed / 38.0);
        const targetShake = speedFrac * (0.009 + (car.inPuddle ? 0.006 : 0.0) + (car.onVerge ? 0.022 : 0.0) + Math.abs(car.driftAngle) * 0.018) + (car.impactShake || 0) * 0.095;
        smoothShake = snap ? targetShake : (smoothShake + (targetShake - smoothShake) * (1.0 - Math.exp(-8.0 * dt)));
        const shX = Math.sin(simTime * 34.0) * smoothShake;
        const shY = Math.cos(simTime * 47.0) * smoothShake * 0.80;

        // Pull back and lift gently to expose the road behind the rear bumper.
        const backing = Math.min(1, Math.max(0, -car.vLong / 4));
        // Leave space for the center dial below the tail lamps. In portrait,
        // fit the fenders inside the narrower horizontal field of view.
        const portraitRoom = Math.max(0, Math.min(2.2, renderer.height / renderer.width * 2.8 - 4.1));
        // See over the Trail X rack. Back up proportionally to keep the
        // bumper clear of the dial. Reverse already has an elevated camera.
        const rackLift = car.modelId === 2 ? 0.52 * (1 - backing) : 0;
        const targetDistBack = 6.25 + rackLift * 1.72 + portraitRoom + speedFrac * 0.48 + Math.abs(car.driftAngle) * 0.40 + boostView * 0.58 - (car.weightShift || 0) * 0.16 + backing * 1.3;
        const targetHeight = 1.72 + rackLift + Math.abs(car.driftAngle) * 0.08 - boostView * 0.06 + backing * 1.55;
        const targetFovDeg = 54.0 + fovOffsetDeg + speedFrac * 4.2 + boostView * 6.2;
        if (snap) {
          reverseView = backing;
          smoothDistBack = targetDistBack;
          smoothHeight = targetHeight;
          smoothFov = targetFovDeg;
        } else {
          const kCam = 1.0 - Math.exp(-6.5 * dt);
          reverseView += (backing - reverseView) * kCam;
          smoothDistBack += (targetDistBack - smoothDistBack) * kCam;
          smoothHeight += (targetHeight - smoothHeight) * kCam;
          smoothFov += (targetFovDeg - smoothFov) * (1.0 - Math.exp(-5.8 * dt));
        }
        const pitchBackY = -Math.sin(smoothCamPitch) * smoothDistBack * 0.72;
        const tx = car.pos[0] - sy * smoothDistBack + rx * springSwing + shX;
        const ty = car.altitude + smoothHeight + pitchBackY + shY;
        const tz = car.pos[2] - cy * smoothDistBack + rz * springSwing;

        const aheadY = spAhead ? spAhead.pos[1] : (car.altitude + Math.sin(smoothCamPitch) * 16.0);
        const aim = 13.5 - 12 * reverseView;
        const lx = car.pos[0] + sy * aim + rx * (springSwing * 0.16);
        const ly = car.altitude * 0.35 + aheadY * 0.65 + 0.74 + Math.sin(smoothCamPitch) * 1.1;
        const lz = car.pos[2] + cy * aim + rz * (springSwing * 0.16);

        const targetRoll = -car.driftAngle * 0.095 - (car.bank || 0) * 0.34;
        // Dolly along a reversible path between two live poses. Both continue
        // following the vehicle as it accelerates, drifts or shifts origin.
        const orbit = camOrbit && camOrbit.dist > .1;
        const entering = camMode === 'cockpit' && !car.showroom && !orbit && !handoff;
        seatTravel = Math.max(0, Math.min(1, seatTravel + (entering ? dt : -dt) / .72));
        const seat = car.showroom || orbit ? 0 : seatTravel * seatTravel * (3 - 2 * seatTravel);
        const remaining = (smoothDistBack - .4) * (1 - seat);
        const inside = seat > 0 && remaining < .87;
        if (inside !== seatView) {
          seatView = inside;
          document.body.classList.toggle('cockpit-mode', inside);
          if (!inside) updateDial(T());
        }
        renderer.nearPlane = 0.25;
        if (car.showroom) {
          garage.frame(dt, renderer, camPos, camLook);
          camRoll = 0;
        } else if (seat > 0) {
          renderer.nearPlane = .25 - .20 * seat;
          const m = car.modelMat;
          const al = PV.COCKPIT_V4_ALIGN || { yOff: 0.21, zOff: -0.14 };
          const headLat = Math.max(-0.022, Math.min(0.022, -car.driftAngle * 0.032));
          const targetLon = Math.max(-0.016, Math.min(0.016, -0.01 * boostView + car.weightShift * 0.012));
          headLon += (targetLon - headLon) * (1 - Math.exp(-10 * dt));
          const idleVibe = Math.sin(simTime * 52.0) * 0.0005 * (1.0 - speedFrac * 0.5);
          const ex = 0.338 + headLat, ey = 0.898 + al.yOff + idleVibe, ez = -0.260 + al.zOff + headLon;
          camPos[0] = m[0]*ex + m[4]*ey + m[8]*ez  + m[12];
          camPos[1] = m[1]*ex + m[5]*ey + m[9]*ez  + m[13];
          camPos[2] = m[2]*ex + m[6]*ey + m[10]*ez + m[14];
          // Local -X looks into a right turn.
          const kx = 0.30 - car.steeringWheel * 0.17 - car.driftAngle * 1.15;
          const ky = 0.70 + al.yOff + Math.sin(smoothCamPitch) * 0.55, kz = 12.0;
          camLook[0] = m[0]*kx + m[4]*ky + m[8]*kz  + m[12];
          camLook[1] = m[1]*kx + m[5]*ky + m[9]*kz  + m[13];
          camLook[2] = m[2]*kx + m[6]*ky + m[10]*kz + m[14];
          const outside = 1 - seat;
          camPos[0] += (tx - camPos[0]) * outside;
          camPos[1] += (ty - camPos[1]) * outside;
          camPos[2] += (tz - camPos[2]) * outside;
          // Guide the lens through the rear window even with a high reverse
          // camera or a sideways drift. Ease across to the driver at the end.
          const align = Math.max(0, Math.min(1, (4.2 - remaining) / 2.9));
          const guide = align * align * (3 - 2 * align);
          const offset = Math.min(1, remaining / 1.05);
          const x = ex * (1 - offset * offset * (3 - 2 * offset));
          const y = ey + .074 * offset, z = ez - remaining;
          for (let i = 0; i < 3; ++i) {
            const path = m[i]*x + m[i+4]*y + m[i+8]*z + m[i+12];
            camPos[i] += (path - camPos[i]) * guide;
          }
          camLook[0] += (lx - camLook[0]) * outside;
          camLook[1] += (ly + (car.altitude + .5 - ly) * reverseView - camLook[1]) * outside;
          camLook[2] += (lz - camLook[2]) * outside;
          const roll = targetRoll * outside + (-car.bank + car.bodyRoll * .72) * seat;
          camRoll = snap ? roll : camRoll + (roll - camRoll) * (1 - Math.exp(-10 * dt));
        } else if (orbit) {
          const oy = car.yaw + camOrbit.yawOff;
          camPos[0] = car.pos[0] - Math.sin(oy) * camOrbit.dist;
          camPos[1] = car.altitude + camOrbit.height;
          camPos[2] = car.pos[2] - Math.cos(oy) * camOrbit.dist;
          camLook[0] = car.pos[0];
          camLook[1] = car.altitude + 0.72;
          camLook[2] = car.pos[2];
          camRoll = 0;
        } else {
          camPos[0] = tx; camPos[1] = ty; camPos[2] = tz;
          camLook[0] = lx; camLook[1] = ly + (car.altitude + 0.5 - ly) * reverseView; camLook[2] = lz;
          camRoll = snap ? targetRoll : (camRoll + (targetRoll - camRoll) * (1.0 - Math.exp(-8.5 * dt)));
        }

        // A short, phase-locked jolt at contact. The chase rig trails the
        // chassis, while the driver's head dips relative to the moving seat.
        if (car.landingImpact && !car.showroom && !orbit) {
          const t = car.landingAge;
          const stroke = car.landingImpact * Math.exp(-9 * t) * Math.sin(33 * t);
          const rattle = car.landingImpact * Math.exp(-14 * t) * Math.sin(73 * t);
          camPos[1] -= (.085 - .05 * seat) * stroke;
          camLook[1] += (.52 - .84 * seat) * stroke + (.18 - .09 * seat) * rattle;
        }
        renderer.workshopLight = car.showroom ? 1 : 0;
        if (!car.showroom) {
          const cabinFov = 70 + fovOffsetDeg + speedFrac * 3.5 + boostView * 3.2;
          const degrees = smoothFov + (cabinFov - smoothFov) * seat;
          PV.M4.perspective(renderer.projMat, degrees * Math.PI / 180, renderer.width / renderer.height, renderer.nearPlane, renderer.farPlane);
          if (handoff) blendHandoff();
        }
        renderer.camPos[0]=camPos[0]; renderer.camPos[1]=camPos[1]; renderer.camPos[2]=camPos[2];
        renderer.carPos[0]=car.pos[0]; renderer.carPos[1]=car.altitude; renderer.carPos[2]=car.pos[2];
        renderer.carFwd[0]=car.fwd[0]; renderer.carFwd[1]=car.fwd[1]; renderer.carFwd[2]=car.fwd[2];
        const frontWheel = car.wheelOffsets[1], rearWheel = car.wheelOffsets[3];
        renderer.carAxles[0] = frontWheel[0]; renderer.carAxles[1] = frontWheel[2];
        renderer.carAxles[2] = rearWheel[0]; renderer.carAxles[3] = rearWheel[2];
        renderer.carAirHeight = car.airHeight;
        renderer.carRight[0]=car.right[0]; renderer.carRight[1]=car.right[1]; renderer.carRight[2]=car.right[2];

        const roll = camRoll * (1 - renderer.workshopLight);
        const cr = Math.cos(roll), sr = Math.sin(roll);
        _upVecReuse[0] = rx * sr; _upVecReuse[1] = cr; _upVecReuse[2] = rz * sr;
        PV.M4.lookAt(renderer.viewMat, camPos, camLook, _upVecReuse);
        PV.M4.multiply(renderer.vpMat, renderer.projMat, renderer.viewMat);
        renderer.updateShadowMatrix(renderer.carPos, car.fwd);

        if (elHud && !settingsOpen && hudSwayEnabled) {
          let dyawHud = smoothCamYaw - prevCamYawForHud;
          while (dyawHud > Math.PI) dyawHud -= Math.PI * 2;
          while (dyawHud < -Math.PI) dyawHud += Math.PI * 2;
          const yawRate = snap ? 0 : Math.max(-2.5, Math.min(2.5, dyawHud / Math.max(dt, 0.008)));
          const longAccel = snap ? 0 : Math.max(-14.0, Math.min(14.0, (car.speed - prevSpeedForHud) / Math.max(dt, 0.008)));
          prevCamYawForHud = smoothCamYaw;
          prevSpeedForHud = car.speed;

          const bumpX = Math.sin(simTime * 31.0) * smoothShake * 62.0;
          const bumpY = Math.cos(simTime * 43.0) * smoothShake * 38.0;
          const tgtX = Math.max(-17.5, Math.min(17.5, -car.driftAngle * 18.5 - yawRate * 6.5 + bumpX));
          const tgtY = Math.max(-3.6, Math.min(5.8, -longAccel * 0.24 + boostView * 2.4 - Math.sin(smoothCamPitch) * 4.8 + bumpY));
          const tgtRX = Math.max(-0.95, Math.min(0.95, longAccel * 0.055 + Math.sin(smoothCamPitch) * 1.8 - 0.40 * boostView));
          const tgtRY = Math.max(-2.6, Math.min(2.6, car.driftAngle * 3.1 + yawRate * 1.05));
          const tgtRZ = Math.max(-1.85, Math.min(1.85, camRoll * 17.5 + car.driftAngle * 0.95));
          const tgtSc = 1.0 + boostView * 0.011 + speedFrac * 0.004;
          const kHud = snap ? 1.0 : (1.0 - Math.exp(-9.5 * dt));
          hudX += (tgtX - hudX) * kHud;
          hudY += (tgtY - hudY) * kHud;
          hudRX += (tgtRX - hudRX) * kHud;
          hudRY += (tgtRY - hudRY) * kHud;
          hudRZ += (tgtRZ - hudRZ) * kHud;
          hudScale += (tgtSc - hudScale) * kHud;
          // Keep the dial between the touch targets even under full steering lock.
          const sway = mobileCtrl?.enabled ? 0.12 : 0.36;
          elHud.style.setProperty('--hx', `${(hudX * sway).toFixed(2)}px`);
          elHud.style.setProperty('--hy', `${(hudY * sway).toFixed(2)}px`);
          elHud.style.setProperty('--hrx', `${(hudRX * sway).toFixed(2)}deg`);
          elHud.style.setProperty('--hry', `${(hudRY * sway).toFixed(2)}deg`);
          elHud.style.setProperty('--hrz', `${(hudRZ * sway).toFixed(2)}deg`);
          elHud.style.setProperty('--hscale', (1 + (hudScale - 1) * sway).toFixed(4));
        }
      }

      function updateDial(d) {
        const { kmh, rpm, gearLabel, boostPct, unlimited } = PV.getDrivetrainTelemetry(car, _dtHudReuse);
        // Keep the keyboard hints independent of instrument visibility.
        if (kmh < 5 || kmh > 20) elHud.classList.toggle('moving', kmh > 20);
        if (seatView) return;

        setTxt(elSpeedNum, String(Math.round(kmh)));
        setTxt(elGearNum, gearLabel);
        const speed = Math.min(240, Math.round(kmh * 10) / 10);
        if (speed !== dialSpeed) {
          dialSpeed = speed;
          elSpeedArc.setAttribute('stroke-dashoffset', (240 - speed).toFixed(1));
          elNeedle.setAttribute('transform', `rotate(${(speed * 216 / 240 - 108).toFixed(2)})`);
        }
        if (rpm !== dialRpm) {
          dialRpm = rpm;
          setTxt(elRpmNum, String(rpm));
          elRpmArc.setAttribute('stroke-dashoffset', 8000 - Math.min(rpm, 8000));
          elDial.classList.toggle('redline', rpm >= 6500);
        }
        if (dialCharge !== boostPct) {
          dialCharge = boostPct;
          elBoostFill.setAttribute('stroke-dashoffset', 100 - boostPct);
        }
        setTxt(elBoostPct, unlimited ? '∞' : boostPct + '%');
        setTxt(elBoostLabel, car.boosting ? d.boostActive : d.boost);
        elDial.classList.toggle('boosting', car.boosting);
        elDial.classList.toggle('reverse', car.reversing);
        setTxt(elSpeedLabel, car.reversing ? d.reverse : '');
      }

      function updateHUD() {
        const d = T();
        setTxt(elClock, clockLabel());
        setTxt(elWeather, d.weather[PV.LIGHT.weatherKey]);
        setTxt(elWetness, wetnessLabel(d));
        updateDial(d);
        setTxt(elDriftVal, car.driftScore.toLocaleString('en-US'));
        const bankNow = Math.round(car.driftBank || 0);
        if (bankNow >= 15) {
          setTxt(elDriftSub, `+${bankNow} ${d.perfectDrift} x${car.driftCombo.toFixed(1)}`);
        } else if (gameplay.mode === 'cruise') {
          setTxt(elDriftSub, `${d.ui.modeCruise} • x${car.driftCombo.toFixed(1)}`);
        } else {
          setTxt(elDriftSub, `BEST ${gameplay.bestScore.toLocaleString('en-US')} • x${car.driftCombo.toFixed(1)}`);
        }
        const cpLeft = Math.max(0, Math.round(car.nextCheckpointS - car.s));
        setTxt(elCpDist, `${d.nextCp} • ${cpLeft}m`);
        if (!settingsOpen && cpLeft <= 105 && !car.checkpointWarned) {
          car.checkpointWarned = true;
          audio.triggerChime('100, approaching checkpoint');
        }
        if (elWaveInfo) {
          const sp = track.sampleAtS(car.s);
          const mins = Math.floor(stageTime / 60), secs = (stageTime % 60).toFixed(2).padStart(5, '0');
          const gp = car.gradePct || 0;
          const gradeTag = gp >= 3 ? `↗+${gp}%` : (gp <= -3 ? `↘${gp}%` : '→0%');
          const kmStr = ((car.s - showcaseTravel) / 1000).toFixed(2);
          setTxt(elWaveInfo, `S${String(track.sectorCount || 1).padStart(2,'0')} • ${segLabel(sp ? sp.seg.name : 'ALPINE PASS')} • ${kmStr}km • ${gradeTag} • ${String(mins).padStart(2,'0')}:${secs}`);
        }
        if (!settingsOpen) paceNotes.update(car, track, simTime);
      }

      function stepSim(dt) {
        PV.updateWeather(dt);
        const preview = car.showroom, prevS = car.s;
        const input = preview ? coasting : readInput();
        // Stay close to 120 Hz for tire and suspension integration while
        // consuming the full frame interval, including on high refresh displays.
        const subSteps = Math.max(1, Math.min(12, Math.round(dt * 120)));
        const subDt = dt / subSteps;
        let backfire = false;
        for (let si = 0; si < subSteps; si++) {
          simTime += subDt;
          const airborne = car.airborne;
          car.step(subDt, input, track);
          if (airborne && !car.airborne && !preview) fx.spawnLanding(car, renderer.quality.rainScale, si * subDt);
          backfire = backfire || car.backfireEvent;
          if (car.perfectDriftEvent) audio.triggerChime('nice drift');
        }
        car.backfireEvent = backfire;
        if (car.reversing) paceNotes.standBy();
        // ZERO-FLASH ORIGIN SHIFT & SEGMENT STREAMING:
        // Rebuild car matrices + trees + blades synchronously on origin/segment shift so
        // neither the car, cockpit camera, nor roadside grass EVER vanishes for 1 frame!
        track.updateStream(
          car.s, car.pos,
          (dx, dy, dz) => {
            car.pos[0] -= dx; car.pos[2] -= dz;
            car.rebuildMatrices();
            camPos[0] -= dx; camPos[2] -= dz;
            camLook[0] -= dx; camLook[2] -= dz;
            fx.shiftOrigin(dx, dy, dz);
          },
          () => {
            trees.rebuildFromTrack(track);
            blades.rebuildFromTrack(track);
          }
        );
        fx.update(dt, car, renderer.quality.rainScale);
        if (preview) {
          showcaseTravel += car.s - prevS;
        } else {
          stageTime += dt;
          gameplay.update(dt, car, track, stageTime, audio, currentLang);
        }
        const env = track.getAcousticEnv ? track.getAcousticEnv(car.s, _acousticEnv) : _acousticEnv;
        if (car.wallImpactVel > 0.8) {
          audio.playWallImpact(car.wallImpactVel, car.surfaceType);
          car.wallImpactVel = 0;
        }
        const listeningFrom = preview ? 'chase' : camMode;
        audio.update(car, env, listeningFrom, dt);
        radio.update(dt, env, listeningFrom);
        // Calibrated Silky Filmic Eye-Adaptation (dual-stage low-pass filtered, ZERO sudden flashbang!)
        const tunNow = env.tunnel;
        const targetSceneLum = 1.0 - tunNow * 0.72;
        const isDarkening = targetSceneLum < eyeAdaptLum;
        const tauEye = isDarkening ? 1.85 : 1.15;
        eyeAdaptLum += (targetSceneLum - eyeAdaptLum) * (1.0 - Math.exp(-dt / tauEye));
        let tgtExp = 1.0, tgtGlare = 0.0;
        if (isDarkening) {
          const ratio = targetSceneLum / Math.max(0.22, eyeAdaptLum);
          tgtExp = Math.max(0.56, Math.min(1.04, 0.52 + 0.52 * Math.sqrt(Math.max(0.0, ratio))));
          tgtGlare = 0.0;
        } else {
          const deltaBright = Math.max(0.0, targetSceneLum - eyeAdaptLum);
          const tunnelComp = Math.max(0.0, (0.55 - eyeAdaptLum) * 0.08);
          tgtExp = Math.max(1.0, Math.min(1.28, 1.0 + tunnelComp + Math.pow(deltaBright, 1.25) * 0.42));
          tgtGlare = Math.max(0.0, Math.min(0.42, Math.pow(deltaBright, 1.35) * 0.58));
        }
        eyeExposure += (tgtExp - eyeExposure) * (1.0 - Math.exp(-dt / 0.28));
        eyeGlare += (tgtGlare - eyeGlare) * (1.0 - Math.exp(-dt / 0.24));
        updateCamera(dt, false);
        if (!Number.isFinite(car.pos[0]) || !Number.isFinite(car.pos[1]) || !Number.isFinite(car.pos[2])) nanCount++;
      }

      function renderFrame() {
        renderer.beginShadowPass();
        trees.drawShadows(renderer);
        car.drawShadow(renderer);
        renderer.endShadowPass();

        renderer.beginMainPass();
        const activeSeg = track.segmentAt(car.s);
        const themeId = activeSeg ? activeSeg.themeId || 0 : 0;
        skyBackdrop.draw(renderer, simTime, themeId);
        track.draw(renderer, simTime);
        blades.draw(renderer, simTime);
        trees.draw(renderer, simTime);
        const isCockpitNow = seatView;
        const tunFac = track.tunnelFactor(car.s, activeSeg);
        renderer.prepareVehicleLights(track.segments, car, tunFac);
        car.draw(renderer, simTime, isCockpitNow, track.sectorCount || 1);
        const speedNorm = Math.min(1.35, Math.max(0.0, (car.speed - 14.0) / 22.0) + boostView * 0.38);
        fx.draw(renderer, simTime, tunFac > 0.45, speedNorm, themeId, track.originOffset);

        renderer.finishPostPass(simTime, speedNorm, fx.splashDropEnergy, tunFac, pauseBlend, isCockpitNow ? 1.0 : 0.0, eyeExposure, eyeGlare);

        // Keep pace notes and instruments at 20 Hz across refresh rates.
        if (!settingsOpen && simTime + 1e-6 >= nextHudTime) {
          updateHUD();
          nextHudTime = Math.max(nextHudTime + 0.05, simTime + 0.001);
        }
        frameCount++;
      }

      // The car seen in the workshop is already travelling on the live stage.
      applyLanguage(currentLang, false);
      updateAudioBtn(audio.muted);
      car.speed = car.vLong = 22;
      car.resetGearbox();
      car.showroom = true;
      car.step(0.016, coasting, track);
      openSettings('garage', true, true);
      renderFrame();

      if (gl.isContextLost()) throw new Error('WebGL context lost during startup');
      bootStep(6);
      if (screen.open) screen.close();
      screen.classList.add('leaving');
      setTimeout(() => screen.remove(), 340);

      let lastTime = performance.now();
      function loop(now) {
        requestAnimationFrame(loop);
        if (contextLost) return;
        const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
        lastTime = now;
        fpsFrames++;
        if (now - lastFpsTime >= 250) {
          const elapsed = now - lastFpsTime;
          fps = Math.round((fpsFrames * 1000) / elapsed);
          avgFrameMs = elapsed / Math.max(1, fpsFrames);
          updateFpsBadge(fps, avgFrameMs);
          fpsFrames = 0; lastFpsTime = now;
        }
        const targetPause = settingsOpen && !car.showroom ? 1.0 : 0.0;
        if (Math.abs(pauseBlend - targetPause) > 0.003) {
          pauseBlend += (targetPause - pauseBlend) * (1.0 - Math.exp(-13.5 * rawDt));
          if (Math.abs(pauseBlend - targetPause) <= 0.004) pauseBlend = targetPause;
          pauseNeedsRender = true;
        }
        if (!paused) {
          stepSim(rawDt);
          renderFrame();
        } else {
          // The music clock must keep advancing even when the scene is frozen.
          if (audio.isPaused) radio.update(rawDt, null, 'chase');
          if (pauseNeedsRender) {
            renderFrame();
            pauseNeedsRender = false;
          }
        }
      }
      requestAnimationFrame(loop);

      const __hptDebug = /(?:^|[?&])debug=1(?:&|$)/.test(location.search || '') || !!global.__HPT_DEBUG || !!navigator.webdriver;
      if (__hptDebug) {
      global.__G = {
        stats() {
          const sp = track.sampleAtS(car.s);
          return {
            s: Number(car.s.toFixed(1)),
            kmh: Math.round(car.speed * 3.6),
            segment: sp ? sp.seg.type : 'unknown',
            segmentName: sp ? sp.seg.name : 'unknown',
            themeId: sp ? (sp.seg.themeId || 0) : 0,
            themeName: sp ? (sp.seg.themeName || 'SWITCHBACK PASS') : 'SWITCHBACK PASS',
            seed: track.seed || 0,
            gradePct: car.gradePct || 0,
            altitude: Number((car.pos[1] || 0).toFixed(1)),
            pitchDeg: Number(((car.pitch || 0) * 180 / Math.PI).toFixed(2)),
            bankDeg: Number(((car.bank || 0) * 180 / Math.PI).toFixed(2)),
            quality: renderer.qualityKey,
            graphics: renderer.getEffectiveGraphics ? renderer.getEffectiveGraphics() : {},
            language: currentLang,
            settingsOpen,
            showroom: !!car.showroom, automatic: !!car.autoDemo, model: car.modelId,
            stageTime: +stageTime.toFixed(3), setup: { ...car.setup },
            pauseBlend: +pauseBlend.toFixed(3),
            fovOffsetDeg,
            hudSwayEnabled,
            showFps: showFpsEnabled,
            tunnelFactor: Number((track.tunnelFactor ? track.tunnelFactor(car.s) : 0).toFixed(3)),
            eyeAdaptLum: Number(eyeAdaptLum.toFixed(3)),
            eyeExposure: Number(eyeExposure.toFixed(3)),
            eyeGlare: Number(eyeGlare.toFixed(3)),
            originResets: track.originResets,
            sectorCount: track.sectorCount || 1,
            checkpoints: car.checkpoints,
            driftScore: car.driftScore,
            gameMode: gameplay.mode,
            stageRank: gameplay.rank,
            mobileMode: mobileCtrl ? mobileCtrl.enabled : false,
            boost: Math.floor(car.boost),
            shiftMode: car.manual ? 'manual' : 'auto', gear: PV.getDrivetrainTelemetry(car).gearLabel,
            boosting: !!car.boosting,
            lat: Number((car.lat || 0).toFixed(2)),
            clock: clockLabel(),
            weather: PV.LIGHT.weatherKey,
            rain: +PV.rainFraction().toFixed(3),
            roadWetness: +car.roadWetness.toFixed(3),
            inPuddle: car.inPuddle,
            onVerge: !!car.onVerge,
            steerInput: +car.steerInput.toFixed(4),
            frontSteerDeg: +(car.frontSteer * 180 / Math.PI).toFixed(2),
            reversing: car.reversing,
            longitudinalKmh: +(car.vLong * 3.6).toFixed(2),
            counterSteer: car.counterSteerActive,
            braking: car.isBraking,
            speedKmh: Math.round((car.speed || 0) * 3.6),
            headingDeg: Number(((car.headingErr || 0) * 180 / Math.PI).toFixed(1)),
            slipDeg: Number((car.driftAngle * 180 / Math.PI).toFixed(1)),
            gripFactor: Number((car.gripFactor || 0.85).toFixed(2)),
            understeer: Number((car.understeer || 0).toFixed(2)),
            weightShift: Number((car.weightShift || 0).toFixed(2)),
            surfaceType: car.surfaceType || 'gravel',
            fps, frames: frameCount, nanCount,
            simTime: Number(simTime.toFixed(1)),
          };
        },
        openSettings(tab) { openSettings(tab || 'graphics', true); renderFrame(); return true; },
        closeSettings() { closeSettings(true); renderFrame(); return true; },
        isSettingsOpen() { return settingsOpen; },
        setShowFps(v) { applyShowFps(!!v); updateFpsBadge(fps, avgFrameMs); syncSettingsUI(); return showFpsEnabled; },
        setEyeAdapt(lum) {
          eyeAdaptLum = Math.max(0.22, Math.min(1.0, Number(lum) || 1.0));
          const tunNow = track.tunnelFactor(car.s);
          const targetSceneLum = 1.0 - tunNow * 0.72;
          if (targetSceneLum < eyeAdaptLum) {
            eyeExposure = Math.max(0.56, Math.min(1.04, 0.52 + 0.52 * Math.sqrt(Math.max(0.0, targetSceneLum / Math.max(0.22, eyeAdaptLum)))));
            eyeGlare = 0.0;
          } else {
            const dB = Math.max(0.0, targetSceneLum - eyeAdaptLum);
            eyeExposure = Math.max(1.0, Math.min(1.28, 1.0 + Math.max(0.0, (0.55 - eyeAdaptLum) * 0.08) + Math.pow(dB, 1.25) * 0.42));
            eyeGlare = Math.max(0.0, Math.min(0.42, Math.pow(dB, 1.35) * 0.58));
          }
          renderFrame();
          return { eyeAdaptLum, eyeExposure, eyeGlare };
        },
        getGameplayState() { return gameplay.getState(); },
        setGameMode(m) { const res = gameplay.setMode(m, car); syncSettingsUI(); updateHUD(); return res; },
        setMobileMode(on) { const res = mobileCtrl ? mobileCtrl.setEnabled(!!on) : false; syncSettingsUI(); return res; },
        setMobileAutoGas(on) { const res = mobileCtrl ? mobileCtrl.setAutoGas(!!on) : false; syncSettingsUI(); return res; },
        getMobileState() { return mobileCtrl ? mobileCtrl.getState() : null; },
        setLanguage(lang) { const l = applyLanguage(lang); renderFrame(); return l; },
        getLanguage() { return currentLang; },
        getAudioState() { return audio.getState(); },
        getPaceNote() { return paceNotes.getState(); },
        getRadioState() { return radio.getState(); },
        setRadioEnabled(on) { const res = radio.setEnabled(!!on, false); syncSettingsUI(); return res; },
        tuneRadio(deltaOrIdx, isAbs) { const res = radio.tune(deltaOrIdx, !!isAbs); syncSettingsUI(); return res; },
        setAudioMuted(m) { const res = audio.setMuted(m); updateAudioBtn(res); return res; },
        setCustomGraphics(key, val) { renderer.setCustomOption(key, val); syncSettingsUI(); renderFrame(); return renderer.getEffectiveGraphics(); },
        testOriginShift() {
          // Force an origin shift (simulating >2400m drive) and verify car.modelMat + blades sync on exact frame!
          const dx = 2600, dz = 1800;
          car.pos[0] += dx; car.pos[2] += dz;
          track.translateSegments(dx, dz);
          track.endPos[0] += dx; track.endPos[2] += dz;
          track.updateStream(
            car.s, car.pos,
            (ox, oy, oz) => {
              car.pos[0] -= ox; car.pos[2] -= oz;
              car.rebuildMatrices();
              camPos[0] -= ox; camPos[2] -= oz;
              camLook[0] -= ox; camLook[2] -= oz;
              fx.shiftOrigin(ox, oy, oz);
            },
            () => { trees.rebuildFromTrack(track); blades.rebuildFromTrack(track); }
          );
          updateCamera(0.016, true);
          renderFrame();
          const m = car.modelMat;
          const carModelDelta = Math.hypot(m[12] - car.pos[0], m[13] - car.pos[1], m[14] - car.pos[2]);
          return {
            originResets: track.originResets,
            carPos: [+car.pos[0].toFixed(3), +car.pos[1].toFixed(3), +car.pos[2].toFixed(3)],
            modelMatPos: [+m[12].toFixed(3), +m[13].toFixed(3), +m[14].toFixed(3)],
            carModelDelta: +carModelDelta.toFixed(5),
            nanCount,
          };
        },
        setSeed(seed) { const s = resetRunWithNewSeed(seed); renderFrame(); return s; },
        resetRandom() { const s = resetRunWithNewSeed(); renderFrame(); return s; },
        getThemes() { return (PV.THEMES || []).map((t, i) => ({ id: i, key: t.key, name: t.name, templates: t.pool })); },
        setTheme(themeIdOrKey, carS) {
          const list = PV.THEMES || [];
          const idx = typeof themeIdOrKey === 'number'
            ? Math.max(0, Math.min(list.length - 1, themeIdOrKey))
            : list.findIndex((t) => t.key === themeIdOrKey);
          if (idx < 0 || !list[idx]) return false;
          const tplType = list[idx].pool[0];
          const tplType2 = list[idx].pool[1 % list[idx].pool.length];
          track.reset(track.seed || 20261123, true);
          track.segments.forEach((s) => track._disposeSeg(s));
          track.segments = []; track.nextSegId = 0;
          track.endPos = [0, 0, 0]; track.endYaw = 0; track.endS = 0;
          track.macroStageIdx = idx; track.macroStageStep = 0;
          track._appendSegment(tplType, false, idx);
          track._appendSegment(tplType2, false, idx);
          for (let i = 2; i < PV.TRACK_CFG.ACTIVE_SEGS; i++) track._appendNextRuleSegment();
          trees.rebuildFromTrack(track);
          blades.rebuildFromTrack(track);
          if (fx.clear) fx.clear();
          paceNotes.reset();
          car.s = typeof carS === 'number' ? carS : 48.0;
          car.lat = 0.0; car.speed = 35.8; car.vLong = 35.8; car.vLat = 0.0; car.headingErr = 0.0; car.yawRate = 0.0; car.driftAngle = 0.0;
          car.resetGearbox();
          car.step(0.016, { steer: 0, throttle: 0, brake: 0, handbrake: false, boost: false }, track);
          updateCamera(0.016, true);
          updateHUD();
          renderFrame();
          return true;
        },
        setSegment(type) {
          if (!PV.TEMPLATES[type]) return false;
          track.reset();
          track.segments.forEach((s) => track._disposeSeg(s));
          track.segments = []; track.nextSegId = 0;
          track.endPos = [0, 0, 0]; track.endYaw = 0; track.endS = 0;
          track._appendSegment(type);
          for (let i = 1; i < PV.TRACK_CFG.ACTIVE_SEGS; i++) track._appendNextRuleSegment();
          trees.rebuildFromTrack(track);
          blades.rebuildFromTrack(track);
          if (fx.clear) fx.clear();
          paceNotes.reset();
          car.s = 38.0; car.lat = 0.0; car.speed = 35.8;
          car.step(0.016, { steer: 0, throttle: 0, brake: 0, handbrake: false, boost: false }, track);
          updateCamera(0.016, true);
          updateHUD();
          renderFrame();
          return true;
        },
        setPair(seg0, seg1, carS) {
          if (!PV.TEMPLATES[seg0] || !PV.TEMPLATES[seg1]) return false;
          track.reset();
          track.segments.forEach((s) => track._disposeSeg(s));
          track.segments = []; track.nextSegId = 0;
          track.endPos = [0, 0, 0]; track.endYaw = 0; track.endS = 0;
          track._appendSegment(seg0);
          track._appendSegment(seg1);
          for (let i = 2; i < PV.TRACK_CFG.ACTIVE_SEGS; i++) track._appendNextRuleSegment();
          trees.rebuildFromTrack(track);
          blades.rebuildFromTrack(track);
          if (fx.clear) fx.clear();
          paceNotes.reset();
          car.s = typeof carS === 'number' ? carS : (track.segments[0].sEnd - 34.0);
          car.lat = 0.0; car.speed = 35.8;
          car.step(0.016, { steer: 0, throttle: 0, brake: 0, handbrake: false, boost: false }, track);
          updateCamera(0.016, true);
          updateHUD();
          renderFrame();
          return true;
        },
        setCamMode(m) { camOrbit = null; const k = applyCamModeUI(m, true); updateCamera(0.016, true); renderFrame(); return k; },
        setCamOrbit(yawOff, dist, height) {
          handoff = null;
          camOrbit = (dist && dist > 0.1) ? { yawOff: yawOff || 0, dist, height: height || 1.5 } : null;
          updateCamera(0.016, true);
          renderFrame();
          return !!camOrbit;
        },
        setQuality(q) { applyQuality(q); renderFrame(); return renderer.qualityKey; },
        setWeather(w) { const k = PV.applyWeather(w); updateHUD(); renderFrame(); return k; },
        setKuwahara(on) { renderer.setCustomOption('kuwahara', !!on); syncSettingsUI(); renderFrame(); return renderer.getEffectiveGraphics().kuwahara; },
        setRain(density, opacity) {
          if (typeof density === 'number') PV.LIGHT.rainDensity = Math.max(0, Math.min(2, density));
          if (typeof opacity === 'number') PV.LIGHT.rainOpacity = Math.max(0, Math.min(2, opacity));
          return { density: PV.LIGHT.rainDensity, opacity: PV.LIGHT.rainOpacity };
        },
        triggerDrift() {
          car.driftHoldTimer = 1.6;
          car.driftAngle = 0.44;
          car.steerInput = -0.82;
          car.speed = 36.1;
          const spNow = track.sampleAtS(car.s);
          if (spNow) {
            car.yaw = spNow.yaw + car.driftAngle;
            const cy = Math.cos(car.yaw), sy = Math.sin(car.yaw);
            car.fwd = [sy, Math.sin(car.pitch), cy];
            car.right = [-cy, 0, sy];
            car.rebuildMatrices();
          }
          fx.spawnBurst(car, 20, 14);
          fx.update(0.05, car, 1.0); fx.update(0.05, car, 1.0);
          updateCamera(0.016, true);
          updateHUD();
          renderFrame();
          return true;
        },
        triggerPuddle() {
          car.inPuddle = true; car.puddleIntensity = 1.0;
          fx.spawnBurst(car, 20, 10);
          fx.update(0.04, car, 1.0);
          renderFrame();
          return true;
        },
        step(seconds, dt) {
          const h = dt || 0.05;
          const n = Math.max(1, Math.round(seconds / h));
          for (let i = 0; i < n; i++) stepSim(h);
          updateHUD();
          renderFrame();
          return this.stats();
        },
        pause(v) { paused = !!v; return paused; },
        setPaused(v) { paused = !!v; return paused; },
        stepOnce(dt) { stepSim(dt || 0.016); return this.stats(); },
        renderOnce() { renderFrame(); return this.stats(); },
        benchPerf(numFrames) {
          const N = Math.max(5, Math.min(60, numFrames || 20));
          const wasPaused = paused;
          paused = true;
          renderFrame(); gl.finish();
          const t0 = performance.now();
          for (let i = 0; i < N; i++) { stepSim(0.016); renderFrame(); }
          gl.finish();
          const ms = (performance.now() - t0) / N;
          paused = wasPaused;
          return { frames: N, avgMsPerFrame: +ms.toFixed(2), estFps: Math.round(1000 / Math.max(0.1, ms)), quality: renderer.qualityKey, width: renderer.width, height: renderer.height };
        },
        getSegments() {
          return track.segments.map((s) => ({
            id: s.id, type: s.type, len: s.len, surfMode: s.surfMode, themeId: s.themeId,
            hillMode: s.hillMode, landform: s.landform, hasLake: !!s.hasLake, hasCloudSea: !!s.hasCloudSea,
            veg: s.vegPreset ? s.vegPreset.key : 'none', arch: s.archPreset ? s.archPreset.key : 'none',
            elev: s.elevProfile, vis: !!s._vis,
          }));
        },
        auditTopology(numSegs) {
          const N = numSegs || 60;
          track.reset(20261124, false);
          let specials = 0, backToBack = 0, damCount = 0, maxAbsYaw = 0, minNonAdjDist = 1e9, selfIntersections = 0;
          const allPts = [];
          let prevSpec = false;
          const seen = new Set();
          for (let step = 0; step < N; step++) {
            for (const s of track.segments) {
              if (seen.has(s.id)) continue;
              seen.add(s.id);
              const isSpec = s.surfMode !== 0;
              if (isSpec) { specials++; if (prevSpec) backToBack++; }
              prevSpec = isSpec;
              if (s.themeId === 7 || /dam/i.test(s.type)) damCount++;
              const ox = track.originOffset[0], oz = track.originOffset[2];
              for (let i = 0; i < s.pts.length; i += 4) {
                const p = s.pts[i];
                maxAbsYaw = Math.max(maxAbsYaw, Math.abs(p.yaw));
                allPts.push({ id: s.id, x: p.pos[0] + ox, z: p.pos[2] + oz });
              }
            }
            if (track.segments.length >= 6) {
              const targetS = track.segments[3].sEnd + 10.0;
              const spA = track.sampleAtS(targetS);
              track.updateStream(targetS, spA ? spA.pos : [0, 0, 0], null, null);
            }
          }
          for (let i = 0; i < allPts.length; i++) {
            const a = allPts[i];
            for (let j = i + 1; j < allPts.length; j++) {
              const b = allPts[j];
              if (Math.abs(a.id - b.id) <= 1) continue;
              const d = Math.hypot(a.x - b.x, a.z - b.z);
              if (d < minNonAdjDist) minNonAdjDist = d;
              if (d < 28.0) selfIntersections++;
            }
          }
          const total = seen.size;
          return {
            totalSegs: total, specials, backToBack,
            activeSegs: track.segments.length,
            disposedSegs: track.disposedSegs || 0,
            maxSeamGap: Number((track.maxSeamGap ? track.maxSeamGap() : -1).toFixed(5)),
            regularPct: total ? Math.round((total - specials) / total * 100) : 0,
            damCount, maxAbsYaw: +maxAbsYaw.toFixed(3),
            minNonAdjDist: +minNonAdjDist.toFixed(1),
            selfIntersections,
          };
        },
        runInvariants() {
          let maxWheelErr = 0;
          const savedS = car.s, savedLat = car.lat;
          for (let k = 0; k < 40; k++) {
            const sTest = track.segments[0].sStart + 20 + k * 14;
            const sp = track.sampleAtS(sTest);
            if (!sp) continue;
            const yRoad = track.sampleRoadSurfaceY(sTest, 0);
            const yCenter = sp.pos[1] + (sp.seg.surfMode !== 0 ? 0.03 : 0.04);
            maxWheelErr = Math.max(maxWheelErr, Math.abs(yRoad - yCenter));
          }
          car.s = savedS; car.lat = savedLat;
          return {
            nanCount,
            activeSegments: track.segments.length,
            maxRoadProfileDelta: Number(maxWheelErr.toFixed(4)),
            carAltitude: Number(car.pos[1].toFixed(3)),
            roadYAtCar: Number(track.sampleRoadSurfaceY(car.s, car.lat).toFixed(3)),
            carGroundDelta: Number((car.pos[1] - track.sampleRoadSurfaceY(car.s, car.lat)).toFixed(4)),
          };
        },
      };
      if (PV.setCaptureTime) {
        global.__G.setTime = key => {
          const phase = PV.setCaptureTime(key);
          updateCamera(0, true);
          syncSettingsUI();
          updateHUD();
          renderFrame();
          return phase;
        };
      }
      global.__READY = true;
      global.__FAIL = null;
      }
    } catch (err) {
      console.error('HILL PASS TRAIL boot error:', err);
      state.textContent = err && err.message === 'WebGL2 not supported' ? T().bootGL : T().bootError;
      rail.hidden = percent.hidden = true;
      const retry = document.getElementById('bootRetry');
      retry.hidden = false;
      retry.textContent = T().bootRetry;
      retry.addEventListener('click', () => location.reload());
      retry.focus();
      if (/(?:^|[?&])debug=1(?:&|$)/.test(location.search || '') || !!global.__HPT_DEBUG || !!navigator.webdriver) {
        global.__READY = false;
        global.__FAIL = String(err && err.stack ? err.stack : err);
      }
    }
  };

  window.addEventListener('DOMContentLoaded', () => PV.boot());
})(window);
