/*
 * 春節主題：掉落紅包袋與金幣、橫幅兩側鞭炮串、大頭貼福字斗方、兩側春聯、左下角元寶金幣堆
 * 造型延續聖誕主題的 Q 版粗描邊風格
 * 所有元素都由 mount 動態加入、unmount 全數移除，不改動原本的頁面結構
 */
(function () {
  var nodes = [];
  var INK = '#4a1410';
  var RED = '#e53935';
  var GOLD = '#ffd54f';
  var GOLD_DARK = '#f2a900';

  // 春聯內容：上聯貼右邊、下聯貼左邊
  var COUPLET_RIGHT = '程式無蟲天天順';
  var COUPLET_LEFT = '專案上線步步高';

  // 四角星芒（火花、金光共用）
  function spark(x, y, s, cls) {
    return '<path class="' + cls + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" ' +
      'd="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
  }

  // 紅包袋
  function envelopeSvg() {
    return '<svg viewBox="0 0 40 56" aria-hidden="true">' +
      '<rect x="3" y="3" width="34" height="50" rx="5" fill="' + RED + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M4 13 Q20 27 36 13" fill="none" stroke="#9c1c1c" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="20" cy="31" r="8.5" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<rect x="16.5" y="27.5" width="7" height="7" rx="1.2" fill="' + RED + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '</svg>';
  }

  // 方孔金幣
  function coinSvg() {
    return '<svg viewBox="0 0 40 40" aria-hidden="true">' +
      '<circle cx="20" cy="20" r="17" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="20" cy="20" r="12" fill="none" stroke="' + GOLD_DARK + '" stroke-width="2.5"/>' +
      '<rect x="15" y="15" width="10" height="10" rx="1.5" fill="#fff6d6" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M9 14 Q12 8 18 6.5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  // 鞭炮串：中間一條金繩，鞭炮左右交錯，尾端一顆火花
  function crackersSvg() {
    var out = '<svg viewBox="0 0 44 150" aria-hidden="true">' +
      '<path d="M22 0 L22 112" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M22 0 L22 112" stroke="' + GOLD_DARK + '" stroke-width="2" stroke-linecap="round"/>';
    for (var i = 0; i < 6; i++) {
      var y = 10 + i * 19;
      var angle = i === 5 ? 0 : (i % 2 ? -42 : 42);
      out += '<g transform="translate(22 ' + y + ') rotate(' + angle + ')">' +
        '<rect x="-5" y="2" width="10" height="20" rx="3" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<path d="M-3.8 6.5 L3.8 6.5 M-3.8 17.5 L3.8 17.5" stroke="' + GOLD + '" stroke-width="2.4"/>' +
        '</g>';
    }
    out += '<circle cx="22" cy="4" r="4.5" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      spark(22, 138, 1.25, 'lny-spark') +
      '</svg>';
    return out;
  }

  // 元寶金幣堆（size 為寬度 px，高度依比例）
  function pileSvg(size) {
    function flat(x, y) {
      return '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="7" fill="' + GOLD + '"/>' +
        '<ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="9" ry="3" fill="none" stroke="' + GOLD_DARK + '" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 150 104" width="' + size + '" height="' + Math.round(size * 104 / 150) + '" aria-hidden="true">' +
      '<g stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">' +
      // 後排立著的金幣
      '<circle cx="112" cy="58" r="17" fill="' + GOLD + '"/>' +
      '<rect x="107" y="53" width="10" height="10" rx="1.5" fill="#fff6d6" stroke-width="2.4"/>' +
      // 兩疊平放的金幣
      flat(28, 92) + flat(28, 83) + flat(28, 74) +
      flat(122, 92) + flat(122, 83) +
      // 元寶
      '<path d="M34 58 C32 44 50 44 58 58 L92 58 C100 44 118 44 116 58 C114 80 98 92 75 92 C52 92 36 80 34 58 Z" fill="' + GOLD + '"/>' +
      '<ellipse cx="75" cy="57" rx="20" ry="15" fill="#ffe082"/>' +
      '</g>' +
      '<path d="M44 68 C48 78 58 84 70 86" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.8"/>' +
      // 元寶表情
      '<g stroke="none">' +
      '<ellipse cx="68" cy="74" rx="2.6" ry="3.2" fill="' + INK + '"/>' +
      '<ellipse cx="84" cy="74" rx="2.6" ry="3.2" fill="' + INK + '"/>' +
      '<circle cx="69" cy="72.6" r="1" fill="#fff"/>' +
      '<circle cx="85" cy="72.6" r="1" fill="#fff"/>' +
      '<ellipse cx="61" cy="80" rx="4" ry="2.4" fill="#ff8a65" opacity="0.75"/>' +
      '<ellipse cx="91" cy="80" rx="4" ry="2.4" fill="#ff8a65" opacity="0.75"/>' +
      '</g>' +
      '<path d="M72 80 Q76 84 80 80" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      spark(44, 26, 1.5, 'lny-spark') +
      spark(100, 18, 1.1, 'lny-spark lny-spark-late') +
      spark(134, 40, 0.9, 'lny-spark') +
      '</svg>';
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    node.className = className;
    if (html) node.innerHTML = html;
    return node;
  }

  function add(parent, node) {
    parent.appendChild(node);
    nodes.push(node);
    return node;
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  // 掉落物：以紅包袋為主，每四個穿插一枚金幣；數量依螢幕寬度調整，上限 18 個
  function buildFall(layer) {
    var fall = el('div', 'lny-fall');
    var count = Math.min(18, 7 + Math.round(window.innerWidth / 110));
    for (var i = 0; i < count; i++) {
      var coin = i % 4 === 3;
      var item = el('span', 'lny-drop' + (coin ? ' lny-drop-coin' : ''), '<i>' + (coin ? coinSvg() : envelopeSvg()) + '</i>');
      var duration = rand(10, 18);
      item.style.left = rand(0, 100).toFixed(2) + '%';
      item.style.setProperty('--size', (coin ? rand(16, 22) : rand(18, 26)).toFixed(1) + 'px');
      item.style.setProperty('--drift', rand(-40, 40).toFixed(0) + 'px');
      // 負延遲讓紅包一開始就散布在畫面中，而不是從頂端一起落下
      item.style.animationDuration = duration.toFixed(1) + 's';
      item.style.animationDelay = (-rand(0, duration)).toFixed(1) + 's';
      item.style.setProperty('--sway', rand(2.2, 4).toFixed(1) + 's');
      fall.appendChild(item);
    }
    layer.appendChild(fall);
  }

  function coupletHtml(text) {
    return text.split('').map(function (ch) { return '<span>' + ch + '</span>'; }).join('');
  }

  function onVisibility() {
    document.documentElement.classList.toggle('lny-paused', document.hidden);
  }

  SeasonalTheme.register('lunar', {
    mount: function (ctx) {
      // 全畫面裝飾層：fixed + overflow hidden，不會擋點擊也不會產生橫向捲軸
      var layer = add(document.body, el('div', 'lny-layer'));
      layer.setAttribute('aria-hidden', 'true');
      add(layer, el('div', 'lny-couplet lny-couplet-left', coupletHtml(COUPLET_LEFT)));
      add(layer, el('div', 'lny-couplet lny-couplet-right', coupletHtml(COUPLET_RIGHT)));
      add(layer, el('div', 'lny-pile', pileSvg(150)));
      if (!ctx.reducedMotion) {
        buildFall(layer);
      }

      var banner = document.querySelector('.card-banner');
      if (banner) {
        add(banner, el('div', 'lny-crackers lny-crackers-left', crackersSvg())).setAttribute('aria-hidden', 'true');
        add(banner, el('div', 'lny-crackers lny-crackers-right', crackersSvg())).setAttribute('aria-hidden', 'true');
      }

      // 福字錨點放在大頭貼正後方（高度 0），斗方再往上定位到大頭貼右上緣
      var avatar = document.querySelector('.avatar');
      if (avatar) {
        var anchor = el('div', 'lny-fu-anchor', '<div class="lny-fu"><span>福</span></div>');
        anchor.setAttribute('aria-hidden', 'true');
        avatar.parentNode.insertBefore(anchor, avatar.nextSibling);
        nodes.push(anchor);
      }

      document.addEventListener('visibilitychange', onVisibility);
      onVisibility();
    },

    unmount: function () {
      nodes.forEach(function (node) {
        if (node.parentNode) node.parentNode.removeChild(node);
      });
      nodes = [];
      document.removeEventListener('visibilitychange', onVisibility);
      document.documentElement.classList.remove('lny-paused');
    }
  });
})();
