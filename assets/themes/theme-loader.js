/*
 * 季節主題載入器
 * - 依日期自動套用 THEMES 裡的主題；網址加 ?theme=<id> 可強制預覽，?theme=none 完全關閉
 * - 每個主題自成一個資料夾：assets/themes/<id>/<id>.css + <id>.js，JS 內呼叫 SeasonalTheme.register 註冊
 * - 右下角按鈕讓訪客關閉特效，記在 localStorage（以「主題-檔期年份」記錄，明年同主題會再出現）
 * 新增主題：在 THEMES 加一筆，再建立對應資料夾即可
 */
(function () {
  // 日期格式 MM-DD，含頭含尾；start 大於 end 代表跨年（例如 12-01 ~ 01-06）
  var THEMES = [
    { id: 'christmas', start: '12-01', end: '12-31', label: '聖誕特效', icon: 'fa-solid fa-snowflake' },
    // 農曆春節每年日期不同（最早 1/21、元宵最晚 3/5 前後），元旦起一路掛到二月底
    { id: 'lunar', start: '01-01', end: '02-28', label: '春節特效', icon: 'fa-solid fa-coins' }
  ];
  var STORAGE_KEY = 'seasonal-theme-off';

  function toNum(mmdd) {
    var p = mmdd.split('-');
    return Number(p[0]) * 100 + Number(p[1]);
  }

  // 找出某天適用的主題，回傳 { theme, season }（season 為檔期開始的年份），沒有則回傳 null
  function pick(date) {
    var d = (date.getMonth() + 1) * 100 + date.getDate();
    for (var i = 0; i < THEMES.length; i++) {
      var s = toNum(THEMES[i].start);
      var e = toNum(THEMES[i].end);
      var wrap = s > e;
      if (wrap ? (d >= s || d <= e) : (d >= s && d <= e)) {
        return { theme: THEMES[i], season: wrap && d <= e ? date.getFullYear() - 1 : date.getFullYear() };
      }
    }
    return null;
  }

  function findTheme(id) {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === id) return THEMES[i];
    }
    return null;
  }

  // localStorage 在無痕模式或被封鎖時可能拋錯，一律包 try/catch
  function readOff() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function writeOff(value) {
    try {
      if (value) localStorage.setItem(STORAGE_KEY, value);
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) { /* 無法記住就算了，不影響當次切換 */ }
  }

  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/[^\/]*$/, '') : 'assets/themes/';
  var modules = {};
  var state = null;
  var button = null;

  window.SeasonalTheme = {
    pick: pick,
    // 主題 JS 載入後呼叫，傳入 { mount: function (ctx) {}, unmount: function () {} }
    register: function (id, mod) {
      modules[id] = mod;
      if (state && state.theme.id === id && state.enabled) mount();
    }
  };

  // 決定要套用哪個主題：網址參數優先，其次依日期
  var param = null;
  try { param = new URLSearchParams(location.search).get('theme'); } catch (e) { /* 舊瀏覽器忽略參數 */ }
  if (param === 'none') return;

  var picked = param ? (findTheme(param) ? { theme: findTheme(param), season: new Date().getFullYear() } : null) : pick(new Date());
  if (!picked) return;

  state = {
    theme: picked.theme,
    key: picked.theme.id + '-' + picked.season,
    loaded: false,
    mounted: false,
    // 網址強制預覽時忽略先前的關閉紀錄
    enabled: param ? true : readOff() !== picked.theme.id + '-' + picked.season
  };

  // 先載 CSS 再載 JS，避免裝飾元素在樣式就緒前閃一下
  function load() {
    if (state.loaded) return;
    state.loaded = true;
    var dir = base + state.theme.id + '/' + state.theme.id;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = dir + '.css';
    link.onload = link.onerror = function () {
      var js = document.createElement('script');
      js.src = dir + '.js';
      document.body.appendChild(js);
    };
    document.head.appendChild(link);
  }

  function mount() {
    var mod = modules[state.theme.id];
    if (state.mounted || !mod) return;
    document.documentElement.classList.add('theme-' + state.theme.id);
    mod.mount({
      reducedMotion: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
    state.mounted = true;
  }

  function unmount() {
    var mod = modules[state.theme.id];
    if (!state.mounted || !mod) return;
    mod.unmount();
    document.documentElement.classList.remove('theme-' + state.theme.id);
    state.mounted = false;
  }

  function updateButton() {
    button.setAttribute('aria-pressed', String(state.enabled));
    button.title = (state.enabled ? '關閉' : '開啟') + state.theme.label;
    button.setAttribute('aria-label', button.title);
    button.classList.toggle('is-off', !state.enabled);
  }

  // 開關按鈕的樣式跟著載入器走，主題關閉時也要能顯示
  var style = document.createElement('style');
  style.textContent =
    '.theme-toggle{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:60;' +
    'width:40px;height:40px;padding:0;border-radius:50%;border:1px solid var(--tint-border,#ddd);background:#fff;' +
    'color:var(--primary,#5e2ced);font-size:16px;cursor:pointer;box-shadow:0 8px 20px rgba(94,44,237,.15);' +
    'transition:transform .25s ease,opacity .25s ease}' +
    '.theme-toggle:hover{transform:translateY(-2px)}' +
    '.theme-toggle.is-off{color:var(--text,#888);opacity:.6}' +
    '.theme-toggle.is-off::after{content:"";position:absolute;left:9px;right:9px;top:50%;height:2px;' +
    'background:currentColor;transform:rotate(-45deg)}';
  document.head.appendChild(style);

  button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  button.innerHTML = '<i class="' + state.theme.icon + '" aria-hidden="true"></i>';
  button.addEventListener('click', function () {
    state.enabled = !state.enabled;
    writeOff(state.enabled ? null : state.key);
    if (state.enabled) {
      load();
      mount();
    } else {
      unmount();
    }
    updateButton();
  });
  updateButton();
  document.body.appendChild(button);

  if (state.enabled) load();
})();
