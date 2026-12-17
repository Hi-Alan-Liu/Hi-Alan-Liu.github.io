/*
 * 聖誕主題：飄雪、聖誕老人雪橇、大頭貼聖誕帽、橫幅燈串、聖誕樹與聖誕老人
 * 角色採 Q 版胖胖風格（參考 Tsum Tsum）：圓滾滾造型、深色粗描邊、豆豆眼加腮紅
 * 所有元素都由 mount 動態加入、unmount 全數移除，不改動原本的頁面結構
 */
(function () {
  var nodes = [];
  var INK = '#3b2350';
  var uid = 0;

  // 豆豆眼（含亮點）與腮紅；cx、cy 為兩眼中心，gap 為兩眼距離，r 為眼睛大小
  function face(cx, cy, gap, r) {
    var out = '';
    [cx - gap / 2, cx + gap / 2].forEach(function (x, i) {
      var cheek = i ? x + r * 2 : x - r * 2;
      out += '<ellipse cx="' + x + '" cy="' + cy + '" rx="' + r + '" ry="' + r * 1.25 + '" fill="' + INK + '"/>' +
        '<circle cx="' + (x + r * 0.35) + '" cy="' + (cy - r * 0.45) + '" r="' + r * 0.4 + '" fill="#fff"/>' +
        '<ellipse cx="' + cheek + '" cy="' + (cy + r * 2.4) + '" rx="' + r * 1.6 + '" ry="' + r + '" fill="#ff8fab" opacity="0.7"/>';
    });
    return out;
  }

  // 聖誕樹：圓胖的三層樹冠，中間有表情（size 為寬度 px，高度依比例）
  function treeSvg(size) {
    return '<svg viewBox="0 0 120 140" width="' + size + '" height="' + Math.round(size * 140 / 120) + '" aria-hidden="true">' +
      '<g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' +
      '<rect x="48" y="108" width="24" height="22" rx="7" fill="#a8693a"/>' +
      '<path d="M60 22 C50 22 44 34 41 42 C31 46 30 56 35 62 C23 68 19 80 25 87 C11 93 11 110 26 114 Q60 124 94 114 C109 110 109 93 95 87 C101 80 97 68 85 62 C90 56 89 46 79 42 C76 34 70 22 60 22 Z" fill="#43b36d"/>' +
      '</g>' +
      // 樹冠亮面
      '<path d="M48 36 C44 44 41 49 39 54 M29 76 C26 82 24 88 24 94" stroke="#8fe0ab" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      // 彩帶
      '<path d="M36 62 Q60 72 85 62 M25 87 Q60 100 95 87" stroke="#ffd54f" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      face(60, 76, 22, 3.6) +
      '<path d="M55 84 Q60 89 65 84" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      // 彩球
      '<g stroke="' + INK + '" stroke-width="2">' +
      '<circle cx="50" cy="48" r="4.5" fill="#ff5b6e"/>' +
      '<circle cx="71" cy="51" r="4.5" fill="#6ec6ff"/>' +
      '<circle cx="31" cy="104" r="5" fill="#b388ff"/>' +
      '<circle cx="60" cy="108" r="5" fill="#ff5b6e"/>' +
      '<circle cx="89" cy="104" r="5" fill="#ffd54f"/>' +
      '</g>' +
      '<path class="xmas-star" d="M60 2 L65.5 12.5 L77 14 L68.5 22 L70.5 33.5 L60 28 L49.5 33.5 L51.5 22 L43 14 L54.5 12.5 Z" fill="#ffd54f" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '</svg>';
  }

  // 聖誕老人：一顆圓滾滾的頭，紅帽、白鬍子（畫在 120x130 的座標內；wave 時右手會揮動）
  function santaArt(wave) {
    var clip = 'xmas-santa-clip-' + (++uid);
    return '<defs><clipPath id="' + clip + '"><circle cx="60" cy="74" r="44"/></clipPath></defs>' +
      '<g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' +
      // 靴子
      '<ellipse cx="42" cy="119" rx="12" ry="8" fill="#4a2c1d"/>' +
      '<ellipse cx="78" cy="119" rx="12" ry="8" fill="#4a2c1d"/>' +
      // 垂下的帽尖
      '<path d="M36 44 C38 14 70 2 96 14 C106 19 110 28 106 36 C98 28 86 30 82 40 Z" fill="#e53935"/>' +
      '<circle cx="60" cy="74" r="44" fill="#ffd9bf"/>' +
      '</g>' +
      '<g clip-path="url(#' + clip + ')">' +
      // 帽子本體與大鬍子都裁在圓頭裡
      '<path d="M10 62 C34 46 86 46 110 62 L110 0 L10 0 Z" fill="#e53935"/>' +
      '<path d="M12 76 C22 96 36 98 46 94 C54 102 66 102 74 94 C84 98 98 96 108 76 L108 130 L12 130 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '</g>' +
      // 帽緣白毛：先畫粗描邊再畫白色
      '<path d="M18 60 C34 44 86 44 102 60" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/>' +
      '<path d="M18 60 C34 44 86 44 102 60" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>' +
      // 圓頭外框再描一次，蓋住被裁切的邊
      '<circle cx="60" cy="74" r="44" fill="none" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle cx="106" cy="38" r="9" fill="#fff" stroke="' + INK + '" stroke-width="3.5"/>' +
      face(60, 72, 24, 3.8) +
      // 八字鬍與鼻子
      '<path d="M60 88 C52 80 38 84 40 92 C46 96 55 94 60 90 C65 94 74 96 80 92 C82 84 68 80 60 88 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="83" r="5" fill="#ff9e80" stroke="' + INK + '" stroke-width="2.5"/>' +
      // 手套
      '<g stroke="' + INK + '" stroke-width="3.5">' +
      '<circle' + (wave ? ' class="xmas-wave"' : '') + ' cx="108" cy="86" r="9" fill="#2ea85c"/>' +
      '<circle cx="12" cy="92" r="9" fill="#2ea85c"/>' +
      '</g>';
  }

  // 站立的聖誕老人（size 為寬度 px，高度依比例）
  function santaSvg(size) {
    return '<svg viewBox="-2 -2 124 134" width="' + size + '" height="' + Math.round(size * 134 / 124) + '" aria-hidden="true">' +
      santaArt(true) + '</svg>';
  }

  // 麋鹿：圓滾滾的身體、臉朝右；lead 為帶頭的紅鼻子魯道夫
  function reindeer(x, y, lead) {
    var antlers = 'M2 -18 C-2 -30 -10 -32 -14 -36 M0 -26 L-8 -24 M14 -18 C18 -30 26 -32 30 -36 M16 -26 L24 -24';
    return '<g transform="translate(' + x + ' ' + y + ')" stroke="' + INK + '" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="' + antlers + '" stroke-width="7" fill="none"/>' +
      '<path d="' + antlers + '" stroke="#e0b07a" stroke-width="3" fill="none"/>' +
      '<g stroke-width="3">' +
      '<ellipse cx="-10" cy="21" rx="6" ry="5" fill="#6b4423"/>' +
      '<ellipse cx="12" cy="22" rx="6" ry="5" fill="#6b4423"/>' +
      '<ellipse cx="-17" cy="-8" rx="8" ry="5" fill="#b07a45" transform="rotate(-25 -17 -8)"/>' +
      '<circle cx="2" cy="2" r="21" fill="#b07a45"/>' +
      '<ellipse cx="12" cy="10" rx="11" ry="8" fill="#f3d9b5"/>' +
      '</g>' +
      '<g stroke="none">' +
      '<ellipse cx="2" cy="-1" rx="2.6" ry="3.3" fill="' + INK + '"/>' +
      '<ellipse cx="14" cy="-1" rx="2.6" ry="3.3" fill="' + INK + '"/>' +
      '<circle cx="3" cy="-2.4" r="1" fill="#fff"/>' +
      '<circle cx="15" cy="-2.4" r="1" fill="#fff"/>' +
      '<ellipse cx="-6" cy="8" rx="4" ry="2.5" fill="#ff8fab" opacity="0.7"/>' +
      '</g>' +
      '<circle cx="23" cy="8" r="' + (lead ? 5.5 : 4) + '" fill="' + (lead ? '#ff3b3b' : '#5a3a22') + '" stroke-width="2.5"/>' +
      (lead ? '<circle cx="21.5" cy="6.5" r="1.5" fill="#fff" stroke="none"/>' : '') +
      '</g>';
  }

  // 聖誕老人坐雪橇（往右飛）
  function sleighSvg() {
    var runner = 'M4 102 C2 110 8 110 14 110 L116 110 C128 110 134 102 130 96';
    return '<svg viewBox="0 -4 300 122" aria-hidden="true">' +
      '<path d="M112 70 Q150 74 186 62 M112 74 Q200 84 252 62" stroke="#d4a72c" stroke-width="2.5" fill="none"/>' +
      reindeer(192, 58, false) +
      reindeer(258, 58, true) +
      // 禮物袋與禮物
      '<g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' +
      '<rect x="18" y="22" width="18" height="18" rx="4" fill="#7c4dff"/>' +
      '<path d="M27 22 L27 40" stroke="#ffd54f" stroke-width="4"/>' +
      '<path d="M12 74 C6 52 16 36 32 36 C48 36 56 52 50 74 Z" fill="#a8693a"/>' +
      '</g>' +
      // 聖誕老人縮小坐進雪橇
      '<g transform="translate(42 4) scale(0.6)">' + santaArt(false) + '</g>' +
      // 雪橇車身與滑板
      '<g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M32 98 L32 108 M98 98 L98 108" fill="none"/>' +
      '<path d="' + runner + '" stroke-width="9" fill="none"/>' +
      '<path d="' + runner + '" stroke="#ffd54f" stroke-width="4" fill="none"/>' +
      '<path d="M10 68 C10 60 20 58 24 64 L30 72 L104 72 C110 58 120 50 132 52 C124 58 122 68 120 80 C118 92 108 98 96 98 L34 98 C20 98 10 90 10 78 Z" fill="#e53935"/>' +
      '</g>' +
      '<path d="M16 84 L119 84" stroke="#ffd54f" stroke-width="4" stroke-linecap="round"/>' +
      '</svg>';
  }

  // 聖誕帽（帽尖往右下垂）
  function hatSvg() {
    return '<svg viewBox="-3 -3 86 72" aria-hidden="true">' +
      '<g stroke="' + INK + '" stroke-width="3" stroke-linejoin="round">' +
      '<path d="M8 52 Q18 14 50 6 Q70 3 74 24 Q62 14 54 22 Q46 34 64 52 Z" fill="#e53935"/>' +
      '<rect x="2" y="46" width="68" height="16" rx="8" fill="#fff"/>' +
      '<circle cx="73" cy="25" r="7" fill="#fff"/>' +
      '</g>' +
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

  // 雪花數量依螢幕寬度調整，上限 40 片
  function buildSnow(layer) {
    var snow = el('div', 'xmas-snow');
    var count = Math.min(40, 12 + Math.round(window.innerWidth / 50));
    for (var i = 0; i < count; i++) {
      var flake = el('span', 'xmas-flake');
      var duration = rand(9, 18);
      flake.style.left = rand(0, 100).toFixed(2) + '%';
      flake.style.setProperty('--size', rand(4, 8).toFixed(1) + 'px');
      flake.style.setProperty('--drift', rand(-40, 40).toFixed(0) + 'px');
      flake.style.opacity = rand(0.6, 1).toFixed(2);
      // 負延遲讓雪一開始就散布在畫面中，而不是從頂端一起落下
      flake.style.animationDuration = duration.toFixed(1) + 's';
      flake.style.animationDelay = (-rand(0, duration)).toFixed(1) + 's';
      flake.style.setProperty('--sway', rand(2.5, 4.5).toFixed(1) + 's');
      snow.appendChild(flake);
    }
    layer.appendChild(snow);
  }

  // 橫幅上的燈串：電線用 SVG 畫成三段弧線，燈泡依同一條曲線擺放
  function buildLights(banner) {
    var swags = 3;
    var perSwag = 4;
    var sag = 14;
    var wire = '';
    for (var s = 0; s < swags; s++) {
      var x0 = (s * 100) / swags;
      var x1 = ((s + 1) * 100) / swags;
      wire += 'M' + x0 + ' 2 Q' + (x0 + x1) / 2 + ' ' + (2 + sag * 2) + ' ' + x1 + ' 2 ';
    }
    var lights = el('div', 'xmas-lights',
      '<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + wire + '" stroke="#1a0b3d" stroke-width="1.5" fill="none" vector-effect="non-scaling-stroke"/></svg>');
    var colors = ['#ff4d4d', '#ffd54f', '#4cd77f', '#6ec6ff'];
    var n = 0;
    for (var i = 0; i < swags; i++) {
      for (var j = 0; j < perSwag; j++) {
        var t = (j + 0.5) / perSwag;
        var bulb = el('span', 'xmas-bulb');
        bulb.style.left = ((i + t) * 100 / swags).toFixed(2) + '%';
        bulb.style.top = (2 + 4 * t * (1 - t) * sag).toFixed(1) + 'px';
        bulb.style.setProperty('--c', colors[n % colors.length]);
        bulb.style.animationDelay = ((n % 3) * 0.5).toFixed(1) + 's';
        lights.appendChild(bulb);
        n++;
      }
    }
    add(banner, lights);
  }

  function onVisibility() {
    document.documentElement.classList.toggle('xmas-paused', document.hidden);
  }

  SeasonalTheme.register('christmas', {
    mount: function (ctx) {
      // 全畫面裝飾層：fixed + overflow hidden，不會擋點擊也不會產生橫向捲軸
      var layer = add(document.body, el('div', 'xmas-layer'));
      layer.setAttribute('aria-hidden', 'true');
      add(layer, el('div', 'xmas-tree-big', treeSvg(130)));
      add(layer, el('div', 'xmas-santa-big', santaSvg(120)));
      if (!ctx.reducedMotion) {
        buildSnow(layer);
        add(layer, el('div', 'xmas-sleigh', sleighSvg()));
      }

      var banner = document.querySelector('.card-banner');
      if (banner) {
        buildLights(banner);
        add(banner, el('div', 'xmas-tree-mini xmas-tree-left', treeSvg(44)));
        add(banner, el('div', 'xmas-tree-mini xmas-tree-right', treeSvg(36)));
      }

      // 帽子錨點放在大頭貼正後方（高度 0），帽子再往上定位到大頭貼左上緣
      var avatar = document.querySelector('.avatar');
      if (avatar) {
        var anchor = el('div', 'xmas-hat-anchor', '<div class="xmas-hat">' + hatSvg() + '</div>');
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
      document.documentElement.classList.remove('xmas-paused');
    }
  });
})();
