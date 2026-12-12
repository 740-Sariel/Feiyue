/* ============================================================
 * 《绯月契约》游戏引擎
 * 功能: 对话/选项流程、数值、存档、音效、设置、自动播放、横竖屏适配
 * ============================================================ */

(function () {
  'use strict';

  const SAVE_KEY = 'crimson_moon_saves_v1';
  const SETTINGS_KEY = 'crimson_moon_settings_v1';

  /* ---------- DOM 引用 ---------- */
  const $ = (sel) => document.querySelector(sel);
  const el = {
    bg: $('#bg'), bgOverlay: $('#bg-overlay'), portrait: $('#portrait'),
    dialogueBox: $('#dialogue-box'), speaker: $('#speaker'), text: $('#text'),
    choices: $('#choices'), nextHint: $('#next-hint'),
    statsBar: $('#stats-bar'), statX: $('#stat-x'), statM: $('#stat-m'), statL: $('#stat-l'),
    statXv: $('#stat-x-value'), statMv: $('#stat-m-value'), statLv: $('#stat-l-value'),
    chapterBadge: $('#chapter-badge'), skipBtn: $('#skip-btn'),
    titleScreen: $('#title-screen'), mainMenu: $('#main-menu'), gameUI: $('#game-ui'),
    settingsPanel: $('#settings-panel'), savePanel: $('#save-panel'),
    nameModal: $('#name-modal'), nameInput: $('#name-input'),
    endingScreen: $('#ending-screen'), endingTitle: $('#ending-title'),
    endingDesc: $('#ending-desc'), toast: $('#toast')
  };

  /* ---------- 状态 ---------- */
  const state = {
    playerName: '{name}',
    currentScene: 'p01',
    stats: { x: 10, m: 5, l: 0, curse: 0 },
    history: [],
    settings: {
      bgm: true, bgmVol: 0.4, sfx: true, sfxVol: 0.6,
      textSpeed: 35, fontScale: 1, auto: false, autoDelay: 1600
    },
    typing: false, typeTimer: null, fullText: '', typeIndex: 0,
    autoTimer: null, awaitingChoice: false, inGame: false
  };

  let audio = null;

  /* ================= 音效系统 (Web Audio API) ================= */
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.bgmNodes = [];
      this.bgmTimer = null;
      this.step = 0;
    }
    ensure() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    }
    // 短促点击/对话音
    blip(freq = 880, dur = 0.06, type = 'sine', vol = null) {
      if (!state.settings.sfx) return;
      const ctx = this.ensure(); if (!ctx) return;
      const v = vol != null ? vol : state.settings.sfxVol;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(v * 0.15, ctx.currentTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + dur + 0.02);
    }
    click() { this.blip(760, 0.05, 'triangle'); }
    type() { this.blip(1200 + Math.random() * 200, 0.02, 'sine', state.settings.sfxVol * 0.35); }
    choice() { this.blip(520, 0.12, 'triangle'); setTimeout(() => this.blip(780, 0.14, 'triangle'), 90); }
    statUp() { this.blip(660, 0.1, 'sine'); setTimeout(() => this.blip(990, 0.14, 'sine'), 100); }
    chapter() {
      [523, 659, 784].forEach((f, i) => setTimeout(() => this.blip(f, 0.3, 'sine'), i * 160));
    }
    death() {
      if (!state.settings.sfx) return;
      const ctx = this.ensure(); if (!ctx) return;
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 1.2);
      gain.gain.setValueAtTime(state.settings.sfxVol * 0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.3);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 1.35);
    }
    success() {
      [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => this.blip(f, 0.5, 'sine'), i * 220));
    }
    // 简易氛围 BGM（分解和弦循环）
    startBgm() {
      this.stopBgm();
      if (!state.settings.bgm) return;
      const ctx = this.ensure(); if (!ctx) return;
      const scale = [196, 233, 293, 349, 392, 466, 587, 698];
      const playNote = () => {
        if (!state.settings.bgm || !state.inGame) return;
        const f = scale[this.step % scale.length];
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(state.settings.bgmVol * 0.06, ctx.currentTime + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.4);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + 2.5);
        this.step++;
      };
      playNote();
      this.bgmTimer = setInterval(playNote, 900);
    }
    stopBgm() {
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
    }
  }

  /* ================= 工具函数 ================= */
  function fmt(text) {
    if (!text) return '';
    return String(text).replace(/\{name\}/g, state.playerName);
  }
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.toast.classList.remove('show'), 1800);
  }
  function clamp(v) { return Math.max(0, Math.min(100, v)); }

  /* ================= 界面切换 ================= */
  function showScreen(name) {
    ['title-screen', 'main-menu', 'game-ui', 'settings-panel', 'save-panel', 'ending-screen'].forEach(id => {
      const node = document.getElementById(id);
      if (node) node.classList.remove('active');
    });
    if (name === 'game') el.gameUI.classList.add('active');
    else if (name) document.getElementById(name)?.classList.add('active');
  }

  /* ================= 存档系统 ================= */
  function loadSettings() {
    try {
      const s = JSON.parse(localStorage.getItem(SETTINGS_KEY));
      if (s) Object.assign(state.settings, s);
    } catch (e) { /* ignore */ }
    applySettingsToUI();
  }
  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
  }
  function getSaves() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function writeSave(slot, data) {
    const saves = getSaves();
    saves[slot] = { ...data, time: Date.now() };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saves));
  }
  function doSave(slot) {
    writeSave(slot, {
      playerName: state.playerName,
      currentScene: state.currentScene,
      stats: { ...state.stats },
      history: state.history.slice(-40)
    });
    audio?.click();
    toast('已保存到存档 ' + slot);
    renderSavePanel();
  }
  function doLoad(slot) {
    const saves = getSaves();
    const data = saves[slot];
    if (!data) { toast('该存档为空'); return; }
    state.playerName = data.playerName || '{name}';
    state.stats = Object.assign({ x: 10, m: 5, l: 0, curse: 0 }, data.stats);
    state.history = data.history || [];
    state.inGame = true;
    showScreen('game');
    audio?.click();
    toast('已读取存档 ' + slot);
    gotoScene(data.currentScene || 'p01', false);
  }

  /* ================= 数值条 ================= */
  function updateStats(animate = true) {
    el.statXv.textContent = Math.round(state.stats.x);
    el.statMv.textContent = Math.round(state.stats.m);
    el.statLv.textContent = Math.round(state.stats.l);
    el.statX.style.width = clamp(state.stats.x) + '%';
    el.statM.style.width = clamp(state.stats.m) + '%';
    el.statL.style.width = clamp(state.stats.l) + '%';
    [el.statX, el.statM, el.statL].forEach(bar => {
      bar.classList.toggle('high', parseInt(bar.style.width) >= 80);
    });
  }

  /* ================= 打字机效果 ================= */
  function typeText(text, done) {
    clearInterval(state.typeTimer);
    state.fullText = text;
    state.typeIndex = 0;
    state.typing = true;
    el.text.textContent = '';
    el.nextHint.classList.remove('show');
    const speed = state.settings.textSpeed;
    state.typeTimer = setInterval(() => {
      // 支持一次多字以调节速度
      const step = speed <= 12 ? 2 : 1;
      state.typeIndex += step;
      if (state.typeIndex >= text.length) {
        state.typeIndex = text.length;
        el.text.textContent = text;
        clearInterval(state.typeTimer);
        state.typing = false;
        el.nextHint.classList.add('show');
        if (done) done();
        return;
      }
      el.text.textContent = text.slice(0, state.typeIndex);
      if (state.typeIndex % 3 === 0) audio?.type();
    }, Math.max(8, speed));
  }
  function finishTyping() {
    if (state.typing) {
      clearInterval(state.typeTimer);
      state.typing = false;
      el.text.textContent = state.fullText;
      el.nextHint.classList.add('show');
    }
  }

  /* ================= 场景渲染 ================= */
  function applyBackground(key) {
    const src = STORY.bg[key] || STORY.bg.ruins;
    const filter = STORY.bgFilter[key] || '';
    el.bg.style.backgroundImage = `url("${src}")`;
    el.bg.style.filter = filter;
  }
  function applyPortrait(p) {
    el.portrait.classList.remove('dimmed');
    if (!p) { el.portrait.classList.remove('show'); el.portrait.src = ''; return; }
    el.portrait.src = `assets/ren_${p}.webp`;
    el.portrait.classList.add('show');
  }

  function gotoScene(id, record = true) {
    const scene = STORY.scenes[id];
    if (!scene) { console.error('场景不存在:', id); return; }
    state.currentScene = id;
    clearTimeout(state.autoTimer);

    // 章节标题
    if (scene.chapter) {
      el.chapterBadge.textContent = scene.chapter;
      el.chapterBadge.classList.add('show');
      audio?.chapter();
      setTimeout(() => el.chapterBadge.classList.remove('show'), 2200);
    }
    if (scene.bg) applyBackground(scene.bg);

    // 结局判定
    if (scene.type === 'judge') { doJudge(); return; }
    // 死亡判定
    if (scene.type === 'judgeDeath') {
      if (state.stats.curse >= 3) gotoScene(scene.death, record);
      else gotoScene(scene.next, record);
      return;
    }

    applyPortrait(scene.portrait || null);

    // 选项
    if (scene.type === 'choice' && scene.options) {
      state.awaitingChoice = true;
      finishTyping();
      el.portrait.classList.add('dimmed');
      el.speaker.textContent = '选择';
      el.text.textContent = fmt(scene.text);
      el.choices.innerHTML = '';
      scene.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerHTML = `<span class="choice-num">${idx + 1}</span><span>${opt.label}</span>`;
        btn.addEventListener('click', () => {
          if (state.typing) return;
          audio?.choice();
          applyEffects(opt.eff);
          el.choices.innerHTML = '';
          state.awaitingChoice = false;
          gotoScene(opt.goto, true);
        });
        el.choices.appendChild(btn);
      });
      return;
    }

    // 普通对话
    state.awaitingChoice = false;
    el.choices.innerHTML = '';
    el.speaker.textContent = fmt(scene.speaker || '');
    const full = fmt(scene.text || '');
    typeText(full, () => {
      if (state.settings.auto && !scene.ending) {
        state.autoTimer = setTimeout(() => advance(scene), state.settings.autoDelay);
      }
    });

    // 结局
    if (scene.ending) {
      setTimeout(() => showEnding(scene.ending), 900);
    }

    if (record) state.history.push(id);
  }

  function applyEffects(eff) {
    if (!eff) return;
    const before = { ...state.stats };
    if (eff.x) state.stats.x = clamp(state.stats.x + eff.x);
    if (eff.m) state.stats.m = clamp(state.stats.m + eff.m);
    if (eff.l) state.stats.l = clamp(state.stats.l + eff.l);
    if (eff.curse) state.stats.curse = (state.stats.curse || 0) + eff.curse;
    const changed = eff.x || eff.m || eff.l;
    if (changed) { updateStats(true); audio?.statUp(); }
    else updateStats(false);
  }

  function advance(scene) {
    if (state.typing) { finishTyping(); return; }
    if (state.awaitingChoice) return;
    if (scene.next) gotoScene(scene.next, true);
  }

  function doJudge() {
    const s = state.stats;
    let target;
    if (s.curse >= 4) target = 'end_death_01';
    else if (s.x >= 80 && s.m >= 80 && s.l >= 80) target = 'end_true_01';
    else target = 'end_fail_01';
    gotoScene(target, true);
  }

  /* ================= 结局画面 ================= */
  function showEnding(kind) {
    const conf = {
      success: {
        title: 'TRUE END · 绯月之下',
        desc: `诅咒终结，轮回打破。\n${state.playerName}与夜见涟，终于得到了名为「未来」的礼物。\n\n攻略成功！`,
        cls: 'ending-success'
      },
      fail: {
        title: 'BAD END · 未尽的轮回',
        desc: '巫女牺牲，绯月退去。\n可他仍将独自走向下一次轮回，带着关于你的、新的记忆。\n\n攻略失败……',
        cls: 'ending-fail'
      },
      death: {
        title: 'DEAD END · 蚀的盛宴',
        desc: `${state.playerName}被「蚀」吞噬，连转世的机会都没有。\n深渊之中，有什么永远熄灭了。\n\n游戏结束。`,
        cls: 'ending-death'
      }
    }[kind];
    if (!conf) return;
    state.inGame = false;
    audio?.stopBgm();
    if (kind === 'success') audio?.success();
    if (kind === 'death') audio?.death();
    el.endingTitle.textContent = conf.title;
    el.endingDesc.textContent = conf.desc;
    el.endingScreen.className = 'screen ending-screen active ' + conf.cls;
  }

  /* ================= 新游戏 / 命名 ================= */
  function openNameModal() {
    el.nameInput.value = '';
    el.nameModal.classList.add('active');
    setTimeout(() => el.nameInput.focus(), 100);
  }
  function startGame() {
    const name = el.nameInput.value.trim().slice(0, 12) || '星巫女';
    state.playerName = name;
    state.stats = Object.assign({}, STORY.meta.initial);
    state.history = [];
    state.inGame = true;
    el.nameModal.classList.remove('active');
    showScreen('game');
    updateStats(false);
    audio?.click();
    audio?.startBgm();
    gotoScene('p01', true);
  }

  /* ================= 设置面板 ================= */
  function applySettingsToUI() {
    $('#set-bgm').checked = state.settings.bgm;
    $('#set-sfx').checked = state.settings.sfx;
    $('#set-bgm-vol').value = state.settings.bgmVol * 100;
    $('#set-sfx-vol').value = state.settings.sfxVol * 100;
    $('#set-speed').value = state.settings.textSpeed;
    $('#set-font').value = state.settings.fontScale;
    $('#set-auto').checked = state.settings.auto;
    document.documentElement.style.setProperty('--font-scale', state.settings.fontScale);
  }
  function bindSettings() {
    $('#set-bgm').addEventListener('change', e => {
      state.settings.bgm = e.target.checked;
      if (state.settings.bgm) audio?.startBgm(); else audio?.stopBgm();
      saveSettings();
    });
    $('#set-sfx').addEventListener('change', e => {
      state.settings.sfx = e.target.checked; saveSettings(); audio?.click();
    });
    $('#set-bgm-vol').addEventListener('input', e => {
      state.settings.bgmVol = e.target.value / 100; saveSettings();
    });
    $('#set-sfx-vol').addEventListener('input', e => {
      state.settings.sfxVol = e.target.value / 100; saveSettings();
    });
    $('#set-speed').addEventListener('input', e => {
      state.settings.textSpeed = 50 - e.target.value; saveSettings();
    });
    $('#set-font').addEventListener('input', e => {
      state.settings.fontScale = e.target.value;
      document.documentElement.style.setProperty('--font-scale', state.settings.fontScale);
      saveSettings();
    });
    $('#set-auto').addEventListener('change', e => {
      state.settings.auto = e.target.checked; saveSettings();
    });
    $('#settings-close').addEventListener('click', () => {
      el.settingsPanel.classList.remove('active'); audio?.click();
    });
  }

  /* ================= 存档面板 ================= */
  function renderSavePanel() {
    const saves = getSaves();
    const grid = $('#save-grid');
    grid.innerHTML = '';
    for (let i = 1; i <= 3; i++) {
      const data = saves[i];
      const card = document.createElement('div');
      card.className = 'save-card' + (data ? ' filled' : '');
      if (data) {
        const t = new Date(data.time);
        const ts = t.toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
        card.innerHTML = `
          <div class="save-slot">存档 ${i}</div>
          <div class="save-info">
            <div class="save-name">${data.playerName || '星巫女'}</div>
            <div class="save-meta">初心 ${data.stats?.x ?? 0} · 慕心 ${data.stats?.m ?? 0} · 恋心 ${data.stats?.l ?? 0}</div>
            <div class="save-time">${ts}</div>
          </div>`;
      } else {
        card.innerHTML = `<div class="save-slot">存档 ${i}</div><div class="save-empty">— 空 —</div>`;
      }
      const loadBtn = document.createElement('button');
      loadBtn.className = 'save-btn load'; loadBtn.textContent = '读取';
      loadBtn.disabled = !data;
      loadBtn.addEventListener('click', () => { doLoad(i); el.savePanel.classList.remove('active'); });
      const saveBtn = document.createElement('button');
      saveBtn.className = 'save-btn save'; saveBtn.textContent = '保存';
      saveBtn.disabled = !state.inGame;
      saveBtn.addEventListener('click', () => doSave(i));
      const actions = document.createElement('div');
      actions.className = 'save-actions';
      actions.appendChild(loadBtn); actions.appendChild(saveBtn);
      card.appendChild(actions);
      grid.appendChild(card);
    }
  }
  function openSavePanel(fromGame) {
    renderSavePanel();
    $('#save-close').textContent = fromGame ? '返回游戏' : '返回';
    el.savePanel.classList.add('active');
    audio?.click();
  }

  /* ================= 事件绑定 ================= */
  function bindEvents() {
    // 标题页
    $('#btn-start').addEventListener('click', () => { audio?.click(); openNameModal(); });
    $('#btn-continue').addEventListener('click', () => { audio?.click(); openSavePanel(false); });
    $('#btn-settings').addEventListener('click', () => { audio?.click(); el.settingsPanel.classList.add('active'); });

    // 命名
    $('#name-confirm').addEventListener('click', startGame);
    el.nameInput.addEventListener('keydown', e => { if (e.key === 'Enter') startGame(); });

    // 对话推进
    el.dialogueBox.addEventListener('click', () => {
      if (state.typing) { finishTyping(); return; }
      const scene = STORY.scenes[state.currentScene];
      if (scene) advance(scene);
    });
    el.nextHint.addEventListener('click', () => {
      const scene = STORY.scenes[state.currentScene];
      if (scene) advance(scene);
    });

    // 游戏内工具按钮
    $('#btn-save').addEventListener('click', () => openSavePanel(true));
    $('#btn-settings-game').addEventListener('click', () => { audio?.click(); el.settingsPanel.classList.add('active'); });
    $('#btn-auto').addEventListener('click', () => {
      state.settings.auto = !state.settings.auto;
      $('#set-auto').checked = state.settings.auto;
      saveSettings();
      toast(state.settings.auto ? '自动播放：开' : '自动播放：关');
      if (!state.settings.auto) clearTimeout(state.autoTimer);
      else { const sc = STORY.scenes[state.currentScene]; if (sc && !state.typing) state.autoTimer = setTimeout(() => advance(sc), state.settings.autoDelay); }
    });
    $('#btn-skip').addEventListener('click', () => {
      audio?.click();
      // 快进：把当前文字速度设为极快
      state.settings.textSpeed = state.settings.textSpeed > 10 ? 8 : 35;
      toast(state.settings.textSpeed === 8 ? '快进：开' : '快进：关');
    });
    $('#btn-title').addEventListener('click', () => {
      audio?.click();
      state.inGame = false;
      audio?.stopBgm();
      showScreen('title-screen');
    });

    // 存档面板关闭
    $('#save-close').addEventListener('click', () => {
      el.savePanel.classList.remove('active');
      audio?.click();
      if (state.inGame) showScreen('game');
      else showScreen('title-screen');
    });

    // 结局页按钮
    $('#ending-restart').addEventListener('click', () => { audio?.click(); openNameModal(); });
    $('#ending-title-btn').addEventListener('click', () => { audio?.click(); showScreen('title-screen'); });

    // 键盘
    document.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') {
        if (state.inGame && !el.nameModal.classList.contains('active') && !el.savePanel.classList.contains('active') && !el.settingsPanel.classList.contains('active')) {
          e.preventDefault();
          if (state.typing) finishTyping();
          else { const sc = STORY.scenes[state.currentScene]; if (sc) advance(sc); }
        }
      }
    });

    // 首次交互初始化音频
    document.addEventListener('pointerdown', () => audio?.ensure(), { once: true });
  }

  /* ================= 横竖屏提示 ================= */
  function bindOrientation() {
    const hint = $('#rotate-hint');
    function check() {
      // 仅在较窄的横屏手机短暂提示（不强制）
      if (window.innerWidth < 900 && window.innerHeight < 480 && window.matchMedia('(orientation: landscape)').matches) {
        // 布局已适配，无需强制旋转提示
        hint.classList.remove('show');
      } else hint.classList.remove('show');
    }
    window.addEventListener('resize', check);
    check();
  }

  /* ================= 初始化 ================= */
  function init() {
    audio = new AudioEngine();
    loadSettings();
    bindSettings();
    bindEvents();
    bindOrientation();
    showScreen('title-screen');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
