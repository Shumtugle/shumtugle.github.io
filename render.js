/* Turns page.txt into the page. The browser runs it, and so does bake.js,
   so the markup in index.html and the markup made on the fly are the same. */
(function (root) {
  'use strict';
  var VER = /^v?\d+(\.\d+)+$/i;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function web(u) { return /^https:\/\//.test(u || '') ? u : ''; }

  function parse(raw) {
    return raw.replace(/\r/g, '').split(/^===\s*$/m).map(function (block) {
      var cut = block.indexOf('\n---'), o = { fors: [] };
      (cut < 0 ? block : block.slice(0, cut)).split('\n').forEach(function (line) {
        var m = line.match(/^([A-Z]+):\s*(.*)$/);
        if (!m) return;
        if (m[1] === 'FOR') o.fors.push(m[2].trim());
        o[m[1].toLowerCase()] = m[2].trim();
      });
      o.text = cut < 0 ? '' : block.slice(cut + 4).trim();
      return o;
    });
  }

  function day(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    var names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
      'September', 'October', 'November', 'December'];
    return m ? +m[3] + ' ' + names[+m[2] - 1] + ' ' + m[1] : '';
  }
  function id(title) {
    return title.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  var PHRASES = ['On my way.', 'Done, everything checked.', 'Running ten minutes late.',
    'Call you back in an hour.', 'Got it, thank you.', 'Can’t talk, please write.'];

  var DEMO = {
    clock: function () {
      var ticks = '';
      for (var i = 0; i < 12; i++) ticks += '<path d="M0-88V-78" transform="rotate(' + i * 30 + ')"/>';
      return '<div class="clock" role="img" aria-label="A clock showing your time">' +
        '<svg viewBox="-100 -100 200 200" aria-hidden="true"><circle r="94"/>' + ticks +
        '<path class="h" d="M0 10V-50"/><path class="m" d="M0 12V-76"/><path class="s" d="M0 18V-80"/><circle class="pin" r="4"/></svg>' +
        '<p><b class="hm">10:10</b><span class="dm">Today</span></p></div>';
    },
    pills: function () {
      return '<div class="pills">' + PHRASES.map(function (p) {
        return '<button type="button">' + esc(p) + '</button>';
      }).join('') + '<p class="said" role="status"></p></div>';
    }
  };

  function picture(p, first) {
    var d = /^demo:(\w+)$/.exec(p.shot || '');
    if (d) return DEMO[d[1]] ? '<div class="pic demo">' + DEMO[d[1]]() + '</div>' : '';
    var s = /^([\w.-]+)\s+(\d+)\s+(\d+)$/.exec(p.shot || '');
    if (!s) return '';
    var r = s[2] / s[3], kind = r < .6 ? 'tall' : r > 1.6 ? 'wide' : 'square';
    return '<div class="pic ' + kind + '"><img src="shots/' + s[1] + '" width="' + s[2] + '" height="' + s[3] +
      '" alt="' + esc(p.title) + '"' + (first ? '' : ' loading="lazy"') + '></div>';
  }

  function band(p, i) {
    var c = /^(#[0-9a-f]{6})\s+(#[0-9a-f]{6})$/i.exec(p.band || '') || [0, '#ffffff', '#14151a'];
    var version = (p.meta || '').split('·').map(function (x) { return x.trim(); })
      .filter(function (x) { return VER.test(x); })[0];
    var acts = '';
    if (web(p.play)) acts += '<a class="main" href="' + esc(p.play) + '">Try it here</a>';
    if (web(p.url)) acts += '<a' + (acts ? '' : ' class="main"') + ' href="' + esc(p.url) + '">' +
      (p.live ? 'See it running' : 'Get it') + '</a>';
    if (web(p.source)) acts += '<a href="' + esc(p.source) + '">Source</a>';
    var facts = [];
    if (version) facts.push('Version ' + version.replace(/^v/i, ''));
    if (day(p.updated)) facts.push('<time datetime="' + p.updated + '">' + day(p.updated) + '</time>');
    return '<details name="ask" id="' + id(p.title) + '" data-for="' + esc(p.fors[0]) + '" style="--bg:' + c[1] + ';--fg:' + c[2] + '"' +
      (i ? '' : ' open') + '><summary><span class="ask">' + esc(p.ask || p.title) + '</span> <span class="name">' + esc(p.title) +
      '</span></summary><div class="answer"><div class="words"><p>' + esc(p.text) + '</p><p class="acts">' + acts + '</p>' +
      (facts.length ? '<p class="facts">' + facts.join(', ') + '</p>' : '') + '</div>' + picture(p, !i) + '</div></details>';
  }

  function html(raw) {
    var all = parse(raw), top = all[0], list = all.slice(1).filter(function (p) { return p.title; });
    var newest = list.filter(function (p) { return day(p.updated); })
      .sort(function (a, b) { return a.updated < b.updated ? 1 : -1; })[0];
    var st = (top.stage || '').split('|'), dir = /^[a-z0-9-]+$/.test(st[0].trim()) ? st[0].trim() : '';
    return '<header' + (dir ? ' class="live" data-stage="' + dir + '"' : '') + '><div class="top">' + (dir ? '<div class="hall"><img src="' + dir + '/poster.webp" alt="" width="1366" height="700"></div>' : '') + '<p class="who"><b>' + esc(top.name) + '</b>' +
      (web(top.github) ? '<a href="' + esc(top.github) + '">GitHub</a>' : '') + '</p><h1>' + esc(top.head) + '</h1>' + (top.sub ? '<p class="sub">' + esc(top.sub) + '</p>' : '') +
      (dir ? '<a class="enter" href="' + dir + '/">' + esc((st[1] || 'Play').trim()) + '</a>' : '') + '</div><div class="pick" role="group" aria-label="Choose what to show"><button type="button" aria-pressed="true" data-for="">Everything</button>' + top.fors.map(function (f) {
        var q = f.split('|');
        return '<button type="button" aria-pressed="false" data-for="' + esc(q[0].trim()) + '">' + esc((q[1] || q[0]).trim()) + '</button>';
      }).join('') + '</div></header><main>' + list.map(band).join('') + '</main><footer><p>' + esc(top.text) + '</p><p>' +
      (newest ? 'Last to change: <a href="#' + id(newest.title) + '">' + esc(newest.title) + '</a>, ' + day(newest.updated) + '. ' : '') +
      '<a href="line.html">There is also an older small game</a>.</p></footer>';
  }

  root.page = { html: html };
  if (typeof module !== 'undefined') module.exports = root.page;
})(typeof window === 'undefined' ? {} : window);
