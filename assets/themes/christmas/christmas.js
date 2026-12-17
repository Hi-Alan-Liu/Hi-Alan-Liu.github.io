/*
 * 聖誕主題：飄雪、聖誕老人雪橇、大頭貼聖誕帽、橫幅燈串與聖誕樹
 * 所有元素都由 mount 動態加入、unmount 全數移除，不改動原本的頁面結構
 */
(function () {
  var nodes = [];

  // 聖誕樹（size 為寬度 px，高度依比例）
  function treeSvg(size) {
    return '<svg viewBox="0 0 100 130" width="' + size + '" height="' + Math.round(size * 1.3) + '" aria-hidden="true">' +
      '<rect x="43" y="104" width="14" height="20" rx="2" fill="#7b4a2a"/>' +
      '<polygon points="50,58 6,108 94,108" fill="#1f7a45"/>' +
      '<polygon points="50,34 14,80 86,80" fill="#25904f"/>' +
      '<polygon points="50,12 24,52 76,52" fill="#2ea85c"/>' +
      '<path d="M26 66 Q50 76 74 62 M18 94 Q52 104 84 90" stroke="#f6d365" stroke-width="2" fill="none"/>' +
      '<circle cx="40" cy="44" r="3.5" fill="#ff5b94"/>' +
      '<circle cx="60" cy="40" r="3.5" fill="#f6d365"/>' +
      '<circle cx="34" cy="70" r="4" fill="#f6d365"/>' +
      '<circle cx="64" cy="72" r="4" fill="#e53935"/>' +
      '<circle cx="50" cy="60" r="3.5" fill="#a531e0"/>' +
      '<circle cx="28" cy="98" r="4.5" fill="#e53935"/>' +
      '<circle cx="52" cy="92" r="4.5" fill="#5e2ced"/>' +
      '<circle cx="74" cy="100" r="4.5" fill="#ff5b94"/>' +
      '<polygon class="xmas-star" points="50,0 53,8 61,8 55,13 57,21 50,16 43,21 45,13 39,8 47,8" fill="#ffd54f"/>' +
      '</svg>';
  }

  // 麋鹿（面向右，lead 為帶頭的紅鼻子魯道夫）
  function reindeer(x, lead) {
    return '<g transform="translate(' + x + ' 6)">' +
      '<g stroke="#6b4423" stroke-width="3" stroke-linecap="round">' +
      '<path d="M30 42 L40 51 M26 43 L33 54 M11 42 L1 49 M14 43 L6 53"/></g>' +
      '<ellipse cx="20" cy="36" rx="17" ry="9" fill="#9a6532"/>' +
      '<circle cx="4" cy="32" r="3" fill="#fff"/>' +
      '<path d="M30 31 L40 17 L46 20 L38 37 Z" fill="#9a6532"/>' +
      '<g stroke="#6b4423" stroke-width="2" stroke-linecap="round" fill="none">' +
      '<path d="M41 13 L37 3 M39 8 L33 6 M45 13 L48 3 M47 8 L52 6"/></g>' +
      '<ellipse cx="46" cy="17" rx="7.5" ry="5" fill="#9a6532"/>' +
      '<circle cx="45" cy="15" r="1.2" fill="#2b1a0e"/>' +
      '<circle cx="53" cy="18" r="' + (lead ? 2.8 : 2) + '" fill="' + (lead ? '#ff3b3b' : '#2b1a0e') + '"/>' +
      '<path d="M8 33 L32 33" stroke="#d4a72c" stroke-width="2"/>' +
      '</g>';
  }

  // 聖誕老人與雪橇（往右飛）
  function sleighSvg() {
    return '<svg viewBox="0 0 270 80" aria-hidden="true">' +
      '<path d="M62 36 L130 33 M62 36 L200 33" stroke="#d4a72c" stroke-width="1.5" fill="none"/>' +
      reindeer(116, false) +
      reindeer(190, true) +
      // 禮物袋
      '<circle cx="24" cy="32" r="13" fill="#8d5a2b"/>' +
      '<rect x="14" y="16" width="10" height="10" rx="1" fill="#5e2ced"/>' +
      '<rect x="25" y="14" width="9" height="12" rx="1" fill="#2ea85c"/>' +
      // 聖誕老人
      '<circle cx="48" cy="34" r="13" fill="#d32f2f"/>' +
      '<circle cx="50" cy="18" r="8" fill="#f5c9a5"/>' +
      '<path d="M42 19 Q50 34 58 19 Q55 23 50 23 Q45 23 42 19 Z" fill="#fff"/>' +
      '<path d="M42 14 Q46 2 58 8 Q54 9 58 14 Z" fill="#d32f2f"/>' +
      '<rect x="41" y="12" width="18" height="4" rx="2" fill="#fff"/>' +
      '<circle cx="58" cy="7" r="2.6" fill="#fff"/>' +
      '<circle cx="53" cy="17" r="1" fill="#2b1a0e"/>' +
      '<path d="M54 32 L62 36" stroke="#d32f2f" stroke-width="5" stroke-linecap="round"/>' +
      // 雪橇
      '<path d="M6 58 L6 40 Q6 34 12 36 L18 44 L66 44 L74 30 Q80 24 86 28 Q81 32 81 44 L76 58 Z" fill="#c62828"/>' +
      '<path d="M8 50 L78 50" stroke="#f6d365" stroke-width="2"/>' +
      '<path d="M16 58 L16 66 M66 58 L66 66" stroke="#d4a72c" stroke-width="3"/>' +
      '<path d="M2 62 Q0 70 10 70 L82 70 Q92 70 94 60" stroke="#d4a72c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  }

  // 聖誕帽（帽尖往右下垂）
  function hatSvg() {
    return '<svg viewBox="0 0 80 66" aria-hidden="true">' +
      '<path d="M8 52 Q18 14 50 6 Q70 3 74 24 Q62 14 54 22 Q46 34 64 52 Z" fill="#d32f2f"/>' +
      '<path d="M50 6 Q70 3 74 24 Q64 12 52 16 Z" fill="#b71c1c"/>' +
      '<rect x="2" y="46" width="68" height="16" rx="8" fill="#fff"/>' +
      '<circle cx="73" cy="25" r="7" fill="#fff"/>' +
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
      flake.style.setProperty('--size', rand(3, 7).toFixed(1) + 'px');
      flake.style.setProperty('--drift', rand(-40, 40).toFixed(0) + 'px');
      flake.style.opacity = rand(0.5, 0.95).toFixed(2);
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
      if (!ctx.reducedMotion) {
        buildSnow(layer);
        add(layer, el('div', 'xmas-sleigh', sleighSvg()));
      }

      var banner = document.querySelector('.card-banner');
      if (banner) {
        buildLights(banner);
        add(banner, el('div', 'xmas-tree-mini xmas-tree-left', treeSvg(40)));
        add(banner, el('div', 'xmas-tree-mini xmas-tree-right', treeSvg(32)));
      }

      // 帽子錨點放在大頭貼正後方（高度 0），帽子再往上定位到大頭貼右上角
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
