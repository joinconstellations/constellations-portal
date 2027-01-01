/* Constellations — redesign preview (v2)
   Loaded by home.js only when the preview flag is on (localStorage 'cst-v2' = '1').
   Turn on:  any portal page with ?cst-v2=on    Turn off: ?cst-v2=off
   Members never see this unless the flag is set in their own browser.
   Pages: main Home (/c/welcome), North Star Home (/c/northstar),
          North Star Discussion (/c/nsdiscussions).
   Every live-data block hides itself if its call fails. */
(function () {
  'use strict';
  var VERSION = 'v2-0.8.6';

  var SP = { home: 2860046, nshome: 2860048, gath: 2860065, nsgath: 2867669 };
  var URLS = {
    calendar: '/c/events', nscalendar: '/c/nsgatherings',
    nova: '/c/nova', report: '/c/report', chat: '/c/nsdiscussions',
    call: 'https://joinconstellations.as.me/'
  };
  /* Proposed North Star chat hours, Eastern time. day: 0 = Sunday. */
  var CHAT = [
    { day: 2, from: 19 * 60, to: 20 * 60 + 30, label: '7:00 to 8:30 p.m.', start: '7:00 p.m.', end: '8:30 p.m.' },
    { day: 4, from: 19 * 60, to: 20 * 60 + 30, label: '7:00 to 8:30 p.m.', start: '7:00 p.m.', end: '8:30 p.m.' },
    { day: 0, from: 13 * 60, to: 14 * 60 + 30, label: '1:00 to 2:30 p.m.', start: '1:00 p.m.', end: '2:30 p.m.' }
  ];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTH = null, ANN = null;
  var WP = 'https://i0.wp.com/jkvalenti2014.com/wp-content/uploads/';
  var ART = {
    main: { img: WP + '2025/07/IMG_4511.jpeg?w=1800&ssl=1', title: 'Eruption of Light', url: 'https://jkvalenti2014.com/product/eruption-of-light/', pos: 'center 40%' },
    ns: { img: WP + '2025/06/img_4116.jpg?w=1800&ssl=1', title: 'Midnight Fields', url: 'https://jkvalenti2014.com/product/midnight-fields/', pos: 'center 45%' }
  };
  function artStyle(k) {
    var a = ART[k];
    return ' style="background-image:linear-gradient(90deg,rgba(26,34,56,.93) 0%,rgba(26,34,56,.86) 45%,rgba(26,34,56,.62) 100%),url(\'' + a.img + '\');background-position:' + a.pos + '"';
  }
  function artCredit(k) {
    var a = ART[k];
    return '<a class="cred" href="' + a.url + '" target="_blank" rel="noopener">Art: <i>' + esc(a.title) + '</i> by Justin Valenti, <span style="white-space:nowrap">Constellations Resident Artist →</span></a>';
  }

  /* ---------------------------------------------------------- helpers */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function get(url) {
    return fetch(url, { credentials: 'same-origin', headers: { accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function recs(j) { return !j ? [] : Array.isArray(j) ? j : (j.records || j.posts || []); }
  function posts(id, n) {
    return get('/internal_api/spaces/' + id + '/posts?per_page=' + (n || 30) + '&sort=latest').then(recs);
  }
  function postUrl(p) {
    if (p.url) { try { return new URL(p.url, location.origin).pathname; } catch (e) {} }
    return '/c/' + p.space_slug + '/' + p.slug;
  }
  /* Eastern-time parts of a date. */
  function et(d) {
    var f = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short',
      year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: false });
    var o = {}; f.formatToParts(d).forEach(function (x) { o[x.type] = x.value; });
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
    return { wd: wd, y: +o.year, m: +o.month, d: +o.day, min: (+o.hour % 24) * 60 + (+o.minute) };
  }
  function fmt(iso, opts) {
    var x = { timeZone: 'America/New_York' }; for (var k in opts) x[k] = opts[k];
    try { return new Intl.DateTimeFormat('en-US', x).format(new Date(iso)); } catch (e) { return ''; }
  }
  function time(iso) {
    return fmt(iso, { hour: 'numeric', minute: '2-digit' }).replace(/\s?AM/, ' a.m.').replace(/\s?PM/, ' p.m.');
  }
  function evs(list) {
    var now = Date.now();
    return list.map(function (p) {
      var s = p.event_setting_attributes || p.event_setting || {};
      return { p: p, starts: s.starts_at, kind: s.location_type || '' };
    }).filter(function (e) { return e.starts && new Date(e.starts).getTime() > now; })
      .sort(function (a, b) { return new Date(a.starts) - new Date(b.starts); });
  }
  function blocks(p) {
    var out = [], b = p.tiptap_body && p.tiptap_body.body;
    function txt(n) { return n.text || (n.content || []).map(txt).join(''); }
    (b && b.content || []).forEach(function (n) {
      out.push({ type: n.type, text: txt(n), bold: (n.content || []).some(function (c) {
        return (c.marks || []).some(function (m) { return m.type === 'bold'; }); }) });
    });
    return out;
  }
  function chatState(now) {
    var e = et(now);
    for (var i = 0; i < CHAT.length; i++) {
      var c = CHAT[i];
      if (c.day === e.wd && e.min >= c.from && e.min < c.to) return { open: true, c: c };
    }
    for (var k = 0; k < 8; k++) {
      var wd = (e.wd + k) % 7;
      var hit = CHAT.filter(function (c) { return c.day === wd && (k > 0 || c.from > e.min); })[0];
      if (hit) return { open: false, c: hit, inDays: k };
    }
    return { open: false };
  }
  /* The Chat Room is hidden everywhere until announcements.json has "chat_start"
     (YYYY-MM-DD). Before that date the pill names the opening day instead. */
  function chatStart() { return ANN && ANN.chat_start ? String(ANN.chat_start) : ''; }
  function todayKey(now) { var e = et(now); return e.y + '-' + ('0' + e.m).slice(-2) + '-' + ('0' + e.d).slice(-2); }
  function chatPill(now, s, linked) {
    var st = chatStart();
    if (!st) return '';
    if (todayKey(now) < st) {
      var d = new Date(st + 'T12:00:00Z');
      return '<span class="now"><span class="dot" style="background:var(--mu)"></span>The North Star Chat Room opens ' +
        esc(fmt(d.toISOString(), { weekday: 'long', month: 'long', day: 'numeric' })) + '</span>';
    }
    if (s.open) return linked
      ? '<a class="now" href="' + URLS.chat + '" style="text-decoration:none"><span class="dot" style="background:var(--gn)"></span>The North Star Chat Room is open now, until ' + esc(s.c.end) + ' ET</a>'
      : '<span class="now"><span class="dot" style="background:var(--gn)"></span>The Chat Room is open now, until ' + esc(s.c.end) + ' ET</span>';
    return '<span class="now"><span class="dot" style="background:var(--mu)"></span>' + esc(nextLine(s)) + '</span>';
  }
  function nextLine(s) {
    if (!s.c) return '';
    var start = s.c.start;
    var when = s.inDays === 0 ? 'today' : s.inDays === 1 ? 'tomorrow' : 'on ' + DAYS[s.c.day];
    return 'The North Star Chat Room opens ' + when + ' at ' + start + ' ET';
  }

  /* ---------------------------------------------------------- styles */
  var CSS = [
    '.v2{--nv:#1A2238;--pp:#FAF7F1;--pb:#E6EDF6;--bl:#3B5B8C;--lg:#C9A961;--gd:#7D6220;--ik:#22231E;',
    '--mu:#6B6A63;--ln:#E3DED3;--gn:#2F6B4F;--sa:#F2EADF;--s2:#F5EDE1;color:var(--ik);font:17px/1.55 "EB Garamond",Georgia,serif;',
    'margin:0 0 24px;text-align:left}',
    'html body #v2-root#v2-root.v2{display:block!important}',
    'html body #v2-root > .hd, html body #v2-root > .body, html body #v2-root > .card, html body #v2-root .body > div{display:block!important}',
    '.v2 *{box-sizing:border-box}',
    '.v2 .lab{font:600 11px/1.2 "Instrument Sans",Inter,system-ui,sans-serif;letter-spacing:.16em;',
    'text-transform:uppercase;color:var(--gd);margin:0}',
    '.v2 .rule{width:72px;height:2px;background:var(--lg);margin:0 0 14px}',
    '.v2 .hd{background:var(--nv);color:var(--pp);padding:44px 40px 40px;border-radius:6px 6px 0 0}',
    '.v2 .hd .lab{color:var(--lg)}',
    '.v2.ns .hd{background:var(--nv);color:var(--pp);position:relative;padding-left:120px}',
    '.v2 .bigstar{position:absolute;left:40px;top:44px;width:56px;height:56px;fill:var(--lg)}',
    '.v2.ns .hd .t1{color:var(--pp)}',
    '.v2.ns .hd .lab{color:var(--lg)}',
    '.v2 .star{display:inline-block;width:12px;height:12px;margin-right:8px;vertical-align:-1px;fill:var(--nv)}',
    '.v2 .t1{display:block;font:600 52px/1.05 "Cormorant Garamond",Georgia,serif;margin:10px 0 8px;color:inherit}',
    '.v2 .sub{font-size:19px;opacity:.9;margin:0}',
    '.v2 .body{background:var(--pp);padding:28px 40px 12px;border:1px solid var(--ln);border-top:0;border-radius:0 0 6px 6px}',
    '.v2 .card{background:#fff;border-left:3px solid var(--lg);border-radius:4px;padding:22px 24px;margin:0 0 22px}',
    '.v2 .card.help{border-left-color:var(--nv)}',
    '.v2 .card.ann{border-left-color:var(--nv)}',
    '.v2 .hd.art{position:relative;background-size:cover;background-repeat:no-repeat}',
    '.v2 .hd .cred{position:absolute;right:18px;bottom:12px;font:500 12px "Instrument Sans",Inter,system-ui,sans-serif;color:rgba(250,247,241,.82)!important;text-decoration:none;letter-spacing:.02em}',
    '.v2 .hd .cred:hover{color:#fff!important;text-decoration:underline}',
    '.v2 .card.theme{border-left:0;border-top:4px solid var(--lg);padding:34px 36px 30px;margin-bottom:26px}',
    '.v2 .theme .tt{display:block;font:600 64px/1 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:12px 0 16px}',
    '.v2 .theme .tb{font-size:20px;line-height:1.6;max-width:720px;margin:0 0 20px}',
    '.v2 .theme .ask{display:block;background:var(--pb);border-radius:4px;padding:14px 18px;color:var(--nv)!important;',
    'text-decoration:none;font-size:18px;font-style:italic;max-width:720px}',
    '.v2 .theme .ask .lab{display:block;font-style:normal;margin-bottom:4px;color:var(--gd)}',
    '@media (max-width:640px){.v2 .card.theme{padding:24px 20px}.v2 .theme .tt{font-size:46px}.v2 .theme .tb{font-size:18px}}',
    '.v2 .anns{margin:28px 0 8px}.v2 .anns > .lab{margin:0 0 12px 4px}.v2 .an2{margin:0 0 20px!important}',
    '.v2 .an2 .tag{display:inline-block;margin:0 0 10px;padding:3px 10px;border-radius:99px;background:var(--pb);font:600 11px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--nv)}',
    '.v2 .an2 .ld{margin:8px 0 0}.v2 .arows{margin:14px 0 4px;border-top:1px solid var(--ln)}',
    '.v2 .ar{white-space:pre-line;margin:0;padding:10px 0;border-bottom:1px solid var(--ln)}.v2 .ar span{display:block;font:600 11px Inter,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--gd);margin-bottom:2px}',
    '.v2 .an2 .go{display:inline-block;margin-top:14px}',
    '.v2 .an{padding:4px 0 2px}.v2 .an + .an{border-top:1px solid var(--ln);margin-top:10px;padding-top:12px}',
    '.v2 .an b{display:block;font-weight:600;font-size:19px;color:var(--nv);margin:8px 0 4px}',
    '.v2 .card.rem{background:var(--s2)}',
    '.v2 .ri{margin:10px 0 0}.v2 .ri b{font-weight:600;color:var(--nv)}',
    '.v2 .h2{display:block;font:600 28px/1.15 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:6px 0 8px}',
    '.v2 p{margin:0 0 8px}',
    '.v2 a.go{font:600 14px "Instrument Sans",Inter,system-ui,sans-serif;color:var(--nv)!important;text-decoration:none}',
    '.v2 a.btn{display:inline-block;background:var(--nv);color:var(--pp)!important;text-decoration:none;',
    'font:600 14px "Instrument Sans",Inter,system-ui,sans-serif;padding:11px 18px;border-radius:6px;margin-top:8px}',
    '.v2.chat{max-height:46vh;overflow-y:auto;flex-shrink:0}.v2.chat .chatinfo{margin-top:12px;padding:16px 20px}.v2.chat .hrs p{margin:4px 0;font-size:17px}.v2.chat .mod{margin:8px 0 0;font-size:15px;color:var(--mu)}',
    '.v2 .how{margin-top:10px}.v2 .how summary{cursor:pointer;font:600 14px Inter,system-ui,sans-serif;color:var(--nv)}.v2 .how .st{margin-top:8px}',
    '.v2 .hrs p{margin:8px 0;font-size:19px}.v2 .hrs b{display:inline-block;min-width:118px;font-weight:600;color:var(--nv)}',
    '.v2 .cpl{display:flex;gap:22px;align-items:flex-start;padding:16px 0}.v2 .cpl + .cpl{border-top:1px solid var(--ln);padding-top:22px}',
    '.v2 .cpl img{width:150px;aspect-ratio:3/4;object-fit:cover;border-radius:6px;flex-shrink:0;background:var(--pb)}.v2 .cq{font-size:20px;line-height:1.45;margin:8px 0 4px}.v2 .cw{font:600 13px "Instrument Sans",Inter,system-ui,sans-serif;color:var(--gd);margin:0 0 12px}',
    '.v2 .vo img{width:120px;aspect-ratio:1;object-position:center 15%}.v2 .vo .cw{margin:6px 0 8px}.v2 .vo .cw a{color:inherit!important;text-decoration:underline;text-underline-offset:3px}.v2 .vq{border-top:1px solid var(--ln);margin:6px 0 0;padding-top:16px}.v2 .vq b{display:block;margin-bottom:4px}',
    '.v2 .vi{margin:10px 0 22px}.v2 .vt{margin:16px 0 0}.v2 .vt .meta{display:block}',
    '.v2 .vid{position:relative;padding-top:56.25%;margin:10px 0 6px;border-radius:6px;overflow:hidden;background:#000}',
    '.v2 .vid iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0}',
    '.v2 .ev{display:flex;gap:16px;align-items:center;margin:14px 0;text-decoration:none;color:inherit}',
    '.v2 .ev .img{width:96px;height:60px;border-radius:4px;background:var(--pb) center/cover no-repeat;flex-shrink:0}',
    '.v2 .ev b{display:block;font-weight:600;color:var(--ik)}',
    '.v2 .meta{font:600 12px "Instrument Sans",Inter,system-ui,sans-serif;letter-spacing:.06em;color:var(--gd);text-transform:uppercase}',
    '.v2 .row{display:block;padding:6px 0;font-size:18px;color:var(--ik)!important;text-decoration:none}',
    '.v2 .row:hover{text-decoration:underline}',
    '.v2 .mem{margin:10px 0}',
    '.v2 .mem b{font-weight:600}',
    '.v2 .pre{border:1px dashed var(--bl);color:var(--bl);background:#fff;padding:14px 18px;border-radius:4px;',
    'font:14px/1.5 "Instrument Sans",Inter,system-ui,sans-serif;margin:0 0 22px}',
    '.v2 .now{background:#fff;border-radius:999px;display:inline-flex;align-items:center;gap:10px;padding:8px 16px;',
    'font:600 14px "Instrument Sans",Inter,system-ui,sans-serif;color:var(--ik);margin-top:6px}',
    '.v2 .dot{width:10px;height:10px;border-radius:5px;display:inline-block;flex-shrink:0}',
    '.v2 .wk{border:1px solid var(--ln);border-radius:8px;overflow:hidden;background:#fff}',
    '.v2 .dy{display:flex;gap:16px;padding:14px 18px;border-top:1px solid #ECE7DC}',
    '.v2 .dy:first-child{border-top:0}',
    '.v2 .dy.today{background:var(--s2);box-shadow:inset 4px 0 0 var(--nv)}',
    '.v2 .dn{font:600 13px "Instrument Sans",Inter,system-ui,sans-serif;width:48px;flex-shrink:0;padding-top:3px;letter-spacing:.06em}',
    '.v2 .it{display:flex;gap:10px;align-items:center;padding:2px 0}',
    '.v2 .it a{color:var(--ik)!important;text-decoration:none}',
    '.v2 .none{color:var(--mu)}',
    '.v2 .tag{font:600 11px "Instrument Sans",Inter,system-ui,sans-serif;letter-spacing:.14em;color:var(--nv);margin-bottom:2px}',
    '.v2 .key{display:flex;gap:18px;font:13px "Instrument Sans",Inter,system-ui,sans-serif;margin:4px 0 14px}',
    '.v2 .key span{display:inline-flex;align-items:center;gap:6px}',
    '.v2 .st{display:flex;gap:12px;align-items:flex-start;padding:6px 0;font-size:18px}',
    '.v2 .num{width:26px;height:26px;border-radius:13px;background:var(--nv);color:var(--pp);flex-shrink:0;',
    'font:600 13px/26px "Instrument Sans",Inter,system-ui,sans-serif;text-align:center;margin-top:2px}',
    '@media (max-width:640px){.v2.ns .hd{padding-left:22px;padding-top:84px}.v2 .bigstar{left:22px;top:24px;width:44px;height:44px}.v2 .hd{padding:32px 22px 28px}.v2 .t1{font-size:40px}',
    '.v2 .body{padding:20px 14px 6px}.v2 .card{padding:18px 18px}.v2 .cpl{gap:14px}.v2 .cpl img{width:112px}.v2 .vo img{width:96px}.v2 .cq{font-size:18px}.v2 .h2{font-size:24px}.v2{padding-bottom:76px}',
    '.v2 .hd .cred{position:static;display:block;margin-top:12px;text-align:right;font-size:11px}.v2.chat{padding-bottom:0}.v2.chat .hd{padding:16px 18px 16px 60px!important}.v2.chat .bigstar{left:18px;top:18px;width:28px;height:28px}',
    '.v2.chat .hd .lab{font-size:11px;margin:0}.v2.chat .t1{font-size:30px!important;margin:2px 0 8px}.v2.chat .now{font-size:13px;padding:6px 12px}',
    '.v2.chat .card{padding:12px 14px!important;margin-top:10px!important}.v2.chat .st{font-size:15px;padding:2px 0}.v2.chat .num{width:22px;height:22px;line-height:22px;font-size:12px}}'
  ].join('');
  function style() {
    if (document.getElementById('v2-css')) return;
    var s = document.createElement('style'); s.id = 'v2-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------------------------------------------------------- shared blocks */
  function pinnedWeek(spaceId) {
    return posts(spaceId, 20).then(function (rs) {
      return rs.filter(function (p) { return p.is_pinned && /^this week/i.test(p.name || ''); })[0] || null;
    });
  }
  function weekCard(p, previewText) {
    if (!p) return '';
    var paras = blocks(p).filter(function (b) { return b.type === 'paragraph' && b.text; })
      .slice(0, 3).map(function (b) { return '<p>' + esc(b.text) + '</p>'; }).join('');
    var title = (p.name || '').replace(/^this week[:·\s-]*/i, '') || 'This week';
    return '<div class="card"><p class="lab">This week</p><span class="h2">' + esc(title) + '</span>' +
      paras + '</div>';
  }
  /* Featured videos (North Star Home). List in announcements.json "ns_videos":
     [{ "title": "...", "id": "<YouTube id>", "note": "..." }]. Admins only until "ns_videos_live": true.
     Optional "ns_videos_intro": one or two sentences above the videos on why they are featured. */
  function videosCard() {
    var list = (ANN && ANN.ns_videos) || [];
    if (!list.length) return '';
    var u = window.circleUser || {};
    var staff = String(u.isAdmin) === 'true' || String(u.isModerator) === 'true';
    if (!ANN.ns_videos_live && !staff) return '';
    return '<div class="card"><p class="lab">Featured videos</p>' +
      (ANN.ns_videos_intro ? '<p class="vi">' + esc(ANN.ns_videos_intro) + '</p>' : '') + list.map(function (x) {
      return '<p class="vt"><b>' + esc(x.title) + '</b>' + (x.note ? '<span class="meta">' + esc(x.note) + '</span>' : '') + '</p>' +
        '<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(x.id) + '?rel=0" title="' + esc(x.title) +
        '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    }).join('') + '</div>';
  }
  /* Constellations Couples: photo, one quote, link to the full story. List in
     announcements.json "couples": [{ "space", "post", "by": 0|1, "quote" }].
     Names and photos come from the Circle post itself, never from this repository.
     A story the viewer cannot open is left out; no stories, no section. */
  function couples(root, track) {
    var box = root.querySelector('#v2-couples');
    var list = ((ANN && ANN.couples) || {})[track] || [];
    if (!box || !list.length) return;
    var got = {};
    list.forEach(function (c) {
      if (!got[c.space]) got[c.space] = posts(c.space, 60).catch(function () { return []; });
    });
    Promise.all(list.map(function (c) {
      return got[c.space].then(function (rs) {
        var p = rs.filter(function (x) { return x.id === c.post; })[0];
        if (!p) return '';
        var who = String(p.name || '').split(/\s*&\s*/)[c.by || 0] || '';
        var att = ((p.tiptap_body && p.tiptap_body.inline_attachments) || [])[0];
        var v = (att && att.image_variants) || {};
        var img = v.medium || v.large || v.original || (att && att.url) || p.cover_image_url || '';
        return '<div class="cpl">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy">' : '') +
          '<div><span class="h2">' + esc(p.name) + '</span><p class="cq">\u201c' + esc(c.quote) + '\u201d</p>' +
          '<p class="cw">' + esc(who) + '</p><a class="go" href="' + esc(postUrl(p)) + '">Read Their Story \u2192</a></div></div>';
      });
    })).then(function (h) {
      h = h.join('');
      if (h) box.innerHTML = '<div class="card"><p class="lab">Constellations Couples</p>' + h + '</div>';
    });
  }
  /* Member Voices: link to a member-written article. List in announcements.json
     "voices": { "main": { "space", "post", "lead" }, "northstar": { ... } }.
     Title, photo and byline (the post's first paragraph) come from the Circle post. */
  function voices(root, track) {
    var box = root.querySelector('#v2-voices'), c = ((ANN && ANN.voices) || {})[track];
    if (!box || !c || !c.post) return;
    posts(c.space, 60).then(function (rs) {
      var p = rs.filter(function (x) { return x.id === c.post; })[0];
      if (!p) return;
      var att = ((p.tiptap_body && p.tiptap_body.inline_attachments) || [])[0];
      var v = (att && att.image_variants) || {};
      var img = v.medium || v.small || (att && att.url) || '';
      var by = (blocks(p).filter(function (b) { return b.type === 'paragraph' && b.text; })[0] || {}).text || '';
      /* The byline links to the writer's portal profile, read from the post. */
      var href = '';
      (function f(n) { (n.marks || []).forEach(function (m) { if (!href && m.type === 'link' && /\/u\//.test((m.attrs || {}).href || '')) href = m.attrs.href; }); (n.content || []).forEach(f); })((p.tiptap_body || {}).body || {});
      var name = esc(by.split(' \u00b7 ')[0].replace(/^By /, ''));
      box.innerHTML = '<div class="card"><p class="lab">Member Voices</p><div class="cpl vo">' +
        (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '') + '<div><span class="h2">' + esc(p.name) + '</span>' +
        '<p class="cw">By ' + (href ? '<a href="' + esc(href) + '">' + name + '</a>' : name) + '</p>' + (c.lead ? '<p>' + esc(c.lead) + '</p>' : '') +
        '<a class="go" href="' + esc(postUrl(p)) + '">Read the Article \u2192</a></div></div>' +
        '<p class="vq"><b>Have something to say?</b><a class="go" href="mailto:member@joinconstellations.com?subject=Article%20Idea">Write to us with your article idea \u2192</a></p></div>';
    }).catch(function () {});
  }
  function helpCard(ns) {
    return '<div class="card help"><p class="lab">Help</p>' +
      '<a class="row" href="' + URLS.nova + '">Ask Nova</a>' +
      '<a class="row" href="' + URLS.call + '" target="_blank" rel="noopener">Book a Call</a>' +
      '<a class="row" href="' + URLS.report + '">Report a Concern</a></div>';
  }
  function hiddenEv(p) {
    var h = (ANN && ANN.hide_events) || [];
    return h.indexOf(p.id) > -1 || h.indexOf(p.event_id) > -1;
  }
  /* An announcement with "featured": true leaves Announcements and gets its own
     "Featured Event" section just below. Same fields, tracks and dates. */
  function featCard(track) { return annCard(track, true); }
  function annCard(track, feat) {
    var today = new Date().toISOString().slice(0, 10);
    var list = ((ANN && ANN.announcements) || []).filter(function (a) {
      return !!a.featured === !!feat && (!a.tracks || a.tracks.indexOf(track) > -1) && (!a.until || today <= a.until) && (!a.from || today >= a.from);
    });
    if (!list.length) return '';
    var u = window.circleUser || {};
    var staff = String(u.isAdmin) === 'true' || String(u.isModerator) === 'true';
    var fresh = ANN.ann_layout_live || staff;
    var head = feat ? 'Featured Event' : 'Announcements';
    function link(a) {
      return a.url ? '<a class="go" href="' + esc(a.url) + '"' + (/^https?:/.test(a.url) ? ' target="_blank" rel="noopener"' : '') + '>' +
        esc(a.cta || 'Learn More') + ' \u2192</a>' : '';
    }
    if (fresh && list.some(function (a) { return a.rows || a.lead; })) {
      /* One separate card per announcement: tag, short title, one lead sentence, labeled rows, one link. */
      return '<div class="anns"><p class="lab">' + head + '</p>' + list.map(function (a) {
        var rows = (a.rows || []).map(function (r) { return '<p class="ar"><span>' + esc(r[0]) + '</span>' + esc(r[1]) + '</p>'; }).join('');
        return '<div class="card an2">' + (a.tag ? '<p class="tag">' + esc(a.tag) + '</p>' : '') +
          '<span class="h2">' + esc(a.short || a.title) + '</span>' +
          (a.lead ? '<p class="ld">' + esc(a.lead) + '</p>' : (a.text ? '<p class="ld">' + esc(a.text) + '</p>' : '')) +
          (rows ? '<div class="arows">' + rows + '</div>' : '') + link(a) + '</div>';
      }).join('') + '</div>';
    }
    return '<div class="card ann"><p class="lab">' + head + '</p>' + list.map(function (a) {
      return '<div class="an"><b>' + esc(a.title) + '</b>' + (a.text ? '<p>' + esc(a.text) + '</p>' : '') + link(a) + '</div>';
    }).join('') + '</div>';
  }
  function remCard(track) {
    var r = ANN && ANN.reminder;
    if (!r || !r.items || !r.items.length || (r.tracks && r.tracks.indexOf(track) < 0)) return '';
    return '<div class="card rem"><p class="lab">' + esc(r.label || 'Friendly reminder') + '</p>' +
      (r.title ? '<span class="h2">' + esc(r.title) + '</span>' : '') + r.items.map(function (i) {
        var l = i.link && i.link[track];
        return '<p class="ri"><b>' + esc(i.bold || '') + '</b> ' + esc(i.text || '') + '</p>' +
          (l ? '<p class="ri"><a class="go" href="' + esc(l) + '">' + esc(i.link_text || 'Read the article') + ' →</a></p>' : '');
      }).join('') + '</div>';
  }
  function themeCard(key) {
    var m = MONTH && MONTH[key];
    if (!m || !m.title) return '';
    return '<div class="card theme"><p class="lab">' + esc(m.stamp || '') + ' · This month’s theme</p>' +
      '<span class="tt">' + esc(m.title) + '</span><p class="tb">' + esc(m.body || '') + '</p>' +
      (m.novaAsk ? '<a class="ask" href="' + URLS.nova + '"><span class="lab">Ask Nova</span>“' + esc(m.novaAsk) + '” →</a>' : '') +
      '</div>';
  }
  function monthCard(key) {
    var m = MONTH && MONTH[key];
    if (!m || !m.title) return '';
    var body = String(m.body || '');
    if (key === 'home') body = body.split(/(?<=\.)\s+/).slice(0, 2).join(' ');
    return '<div class="card"><p class="lab">This month · ' + esc(m.stamp || '') + '</p>' +
      '<span class="h2">' + esc(m.title) + '</span><p>' + esc(body) + '</p></div>';
  }

  /* ---------------------------------------------------------- main Home */
  function mainHome(root) {
    root.className = 'v2';
    root.innerHTML =
      '<div class="hd art"' + artStyle('main') + '><div class="rule"></div><p class="lab">Constellations member portal</p>' +
      '<span class="t1">Welcome back</span>' + artCredit('main') + '</div>' +
      '<div class="body">' + themeCard('home') + annCard('main') + featCard('main') + '<div id="v2-week"></div><div id="v2-up"></div><div id="v2-voices"></div>' +
      remCard('main') + helpCard(false) + '</div>';
    voices(root, 'main');
    pinnedWeek(SP.home).then(function (p) {
      root.querySelector('#v2-week').innerHTML = weekCard(p, 'Two or three lines on what is happening this week.');
    }).catch(function () {});
    posts(SP.gath, 20).then(function (rs) {
      var list = evs(rs).filter(function (e) { return !hiddenEv(e.p); }).slice(0, 3);
      if (!list.length) return;
      root.querySelector('#v2-up').innerHTML = '<div class="card"><p class="lab">Coming up</p>' +
        list.map(function (e) {
          var v = e.p.cover_image_variants || {};
          var img = e.p.cover_image_url || e.p.cardview_thumbnail_url || v.large || v.medium || v.original || '';
          return '<a class="ev" href="' + esc(postUrl(e.p)) + '">' +
            (img ? '<span class="img" style="background-image:url(\'' + esc(img) + '\')"></span>' : '') + '<span><b>' +
            esc(e.p.name) + '</b><span class="meta">' + esc(fmt(e.starts, { month: 'short', day: 'numeric' })) +
            ' · ' + (/person/i.test(e.kind) ? 'In person' : 'Virtual') + '</span></span></a>';
        }).join('') + '<a class="go" href="' + URLS.calendar + '">See the full calendar →</a></div>';
    }).catch(function () {});
  }

  /* ---------------------------------------------------------- North Star Home */
  function nsHome(root) {
    root.className = 'v2 ns';
    var now = new Date(), e = et(now), s = chatState(now);
    var nowHTML = chatPill(now, s, true);
    root.innerHTML =
      '<div class="hd nshd art"' + artStyle('ns') + '><svg class="bigstar" viewBox="0 0 24 24"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg><p class="lab">Welcome back</p>' +
      '<span class="t1">North Star</span><p class="sub">For North Star members of Constellations</p>' + nowHTML + artCredit('ns') + '</div>' +
      '<div class="body">' + themeCard('northstar') + annCard('northstar') + '<div id="v2-nsweek-post"></div><div id="v2-wk"></div><div id="v2-voices"></div>' +
      videosCard() + featCard('northstar') + remCard('northstar') + '<div id="v2-couples"></div>' + helpCard(true) + '</div>';
    couples(root, 'northstar');
    voices(root, 'northstar');
    pinnedWeek(SP.nshome).then(function (p) {
      root.querySelector('#v2-nsweek-post').innerHTML = p ? weekCard(p) : '';
    }).catch(function () {});
    posts(SP.nsgath, 30).then(function (rs) {
      var list = evs(rs).filter(function (e) { return !hiddenEv(e.p); }).slice(0, 3);
      if (!list.length) return;
      root.querySelector('#v2-wk').innerHTML = '<div class="card"><p class="lab">Coming up</p>' +
        list.map(function (e) {
          var v = e.p.cover_image_variants || {};
          var img = e.p.cover_image_url || e.p.cardview_thumbnail_url || v.large || v.medium || v.original || '';
          return '<a class="ev" href="' + esc(postUrl(e.p)) + '">' +
            (img ? '<span class="img" style="background-image:url(\'' + esc(img) + '\')"></span>' : '') + '<span><b>' +
            esc(e.p.name) + '</b><span class="meta">' + esc(fmt(e.starts, { weekday: 'long', month: 'long', day: 'numeric' })) +
            ' · ' + esc(time(e.starts)) + ' ET</span></span></a>';
        }).join('') + '<a class="go" href="' + URLS.nscalendar + '">See all North Star events →</a></div>';
    }).catch(function () {});
  }

  /* ---------------------------------------------------------- North Star Discussion */
  function nsChat(root) {
    root.className = 'v2 ns chat';
    root.style.padding = '12px 12px 0';
    var s = chatState(new Date());
    var pill = chatPill(new Date(), s, false);
    root.innerHTML =
      '<div class="hd nshd art"' + artStyle('ns').replace('style="', 'style="border-radius:6px;') + '><svg class="bigstar" viewBox="0 0 24 24"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg><p class="lab">North Star</p>' +
      '<span class="t1" style="font-size:38px">Chat Room</span>' + pill + '</div>' +
      '<div class="card chatinfo"><p class="lab">Open every week</p>' +
      '<div class="hrs"><p><b>Tuesday</b>7:00 to 8:30 p.m. ET</p><p><b>Thursday</b>7:00 to 8:30 p.m. ET</p>' +
      '<p><b>Sunday</b>1:00 to 2:30 p.m. ET</p></div>' +
      '<p class="mod">A moderator is in the Chat Room during these times.</p>' +
      '<details class="how"><summary>How to take part</summary>' +
      '<div class="st"><span class="num">1</span><span>Say hello, or answer someone’s question.</span></div>' +
      '<div class="st"><span class="num">2</span><span>Use @ and a name to reply to one person.</span></div>' +
      '<div class="st"><span class="num">3</span><span><b>Two Message Rule.</b> No answer after two messages? Their turn now.</span></div>' +
      '</details></div>';
  }


  /* Preview only: show the sidebar each track will have. Main-track pages show the
     main rooms; North Star pages show the North Star rooms. Links are hidden. */
  var KEEP_MAIN = ['/c/welcome', '/c/discussion', '/c/articles', '/c/events', '/c/guides', '/c/report', '/c/nova'];
  var KEEP_NS = ['/c/northstar', '/c/nsdiscussions', '/c/nsarticles', '/c/nsgatherings', '/c/guides', '/c/report', '/c/nova'];
  function sidebar() {
    var ns = /^\/c\/(northstar|nsdiscussions|nsarticles|nsgatherings)(\/|$)/.test(location.pathname);
    var keep = ns ? KEEP_NS : KEEP_MAIN;
    /* Only touch the real sidebar. On phones Circle renders no sidebar until the menu
       opens, and falling back to the whole page hid every link in the content. */
    var nav = document.querySelector('[aria-label="Community navigation"]');
    if (!nav) return;
    [].forEach.call(nav.querySelectorAll('a'), function (a) {
      var r = a.getBoundingClientRect(); if (r.left > 400 || r.width === 0 && r.height === 0 && a.style.display !== 'none') { if (r.left > 400) return; }
      var h = (a.getAttribute('href') || '');
      var internal = h.indexOf('/c/') === 0 || h.indexOf(location.origin + '/c/') === 0;
      var path = internal ? h.replace(location.origin, '').replace(/\/$/, '') : '';
      var show = internal && keep.indexOf(path) >= 0;
      var li = a.closest('li') || a;
      if (li.getBoundingClientRect().left > 400) return;
      li.style.display = show ? '' : 'none';
    });
    [].forEach.call(nav.querySelectorAll('div,span,h2,h3,button,p'), function (e) {
      if (e.children.length > 2) return;
      var r = e.getBoundingClientRect(); if (r.left > 400 || e.closest('#v2-root')) return;
      var t = (e.textContent || '').trim();
      if (t === 'Links' || t === 'Add link') { e.style.display = 'none'; return; }
      if (t === 'Constellations' && (r.top > 120 || e.style.display === 'none')) e.style.display = ns ? 'none' : '';
      if (t === 'North Star' && r.left < 140) e.style.display = ns ? '' : 'none';
    });
  }

  /* ---------------------------------------------------------- mounting */
  var PAGES = { '/c/welcome': mainHome, '/c/northstar': nsHome, '/c/nsdiscussions': nsChat };
  function path() { return location.pathname.replace(/\/+$/, ''); }
  function anchor() {
    /* Go in front of the old page roots: the portal CSS hides whatever follows them. */
    var old = document.getElementById('cst-home') || document.getElementById('cst-nshome') ||
              document.querySelector('.nsd-hero');
    if (old && old.parentElement) return old;
    var n = document.getElementById('nvx-space');
    if (n && n.parentElement) return n;
    return document.querySelector('.react-page-space-show .flex.flex-col');
  }
  function hideOld() {
    /* Circle's React sometimes reconciles #nvx-space into our root; portal CSS
       hides whatever follows #nvx-space, so put it back after our root. */
    var root = document.getElementById('v2-root'), nv = document.getElementById('nvx-space');
    if (root && nv && root.parentElement && (root.contains(nv) || nv.nextElementSibling === root)) {
      root.parentElement.insertBefore(nv, root.nextSibling);
    }
    ['cst-home', 'cst-nshome'].forEach(function (id) {
      var x = document.getElementById(id); if (x) x.style.display = 'none';
    });
    var n = document.getElementById('nvx-space'); if (n && n.style.display !== 'none') n.style.display = 'none';
    var h = document.querySelector('.nsd-hero'); if (h && h.style.display !== 'none') h.style.display = 'none';
  }
  function build() {
    var fn = PAGES[path()];
    if (!fn) return;
    var have = document.getElementById('v2-root');
    if (have) { hideOld(); return; }
    var host = anchor();
    if (!host || !host.parentElement) return;
    style();
    var root = document.createElement('div');
    root.id = 'v2-root'; root.setAttribute('data-v2', VERSION);
    host.parentElement.insertBefore(root, host);
    hideOld();
    fn(root);
  }
  function teardown() {
    var r = document.getElementById('v2-root'); if (r) r.remove();
    var n = document.getElementById('nvx-space'); if (n) n.style.display = '';
    var h = document.querySelector('.nsd-hero'); if (h) h.style.display = '';
  }
  var last = null;
  function tick() {
    var p = path();
    if (p !== last) { last = p; teardown(); }
    build();
    /* Posts listed in announcements.json "hide_posts" (slugs) are hidden from feeds. */
    try {
      (ANN && ANN.hide_posts || []).forEach(function (slug) {
        [].forEach.call(document.querySelectorAll('a[href*="/' + slug + '"]'), function (a) {
          if (a.closest('#v2-root')) return;
          var c = a.closest('[data-testid="post-container"]');
          if (c && c.style.display !== 'none') c.style.display = 'none';
        });
      });
    } catch (e) {}
    /* North Star Chat Room: members see only the latest messages that fit on screen.
       The message list cannot be scrolled up, so older history stays out of view.
       Admins and moderators keep normal scrolling for moderation. */
    try {
      if (!document.getElementById('cst-chatlock2')) {
        var cl = document.createElement('style'); cl.id = 'cst-chatlock2';
        cl.textContent = 'html.cst-chatlock #message-scroll-view{overflow:hidden!important;overscroll-behavior:none;touch-action:none}';
        document.head.appendChild(cl);
      }
      var cu = window.circleUser || {};
      var isStaff = String(cu.isAdmin) === 'true' || String(cu.isModerator) === 'true';
      var asMember = false; try { asMember = localStorage.getItem('cst-view-as-member') === '1'; } catch (e2) {}
      var lock = path() === '/c/nsdiscussions' && (!isStaff || asMember);
      document.documentElement.classList.toggle('cst-chatlock', lock);
      if (lock) { var sw = document.getElementById('message-scroll-view'); if (sw && sw.scrollHeight - sw.clientHeight - sw.scrollTop > 2) sw.scrollTop = sw.scrollHeight; }
    } catch (e) {}
    /* Articles & Guides masthead (the masthead script lives in Circle's head snippet). */
    try {
      if (path() === '/c/articles') {
        var mn = document.querySelector('.nvx-mast .nvx-name');
        if (mn && mn.textContent !== 'Articles & Guides') mn.textContent = 'Articles & Guides';
        var ms = document.querySelector('.nvx-mast .nvx-sub');
        var sub = 'Guides for getting started, and writing about the things that matter most in life \u2014 how we relate to others, how we show up, and how we understand ourselves.';
        if (ms && ms.textContent !== sub) ms.textContent = sub;
      }
    } catch (e) {}
    /* Gatherings lists: show event covers whole (16:9) instead of Circle's 2.8:1 crop. */
    try {
      if (!document.getElementById('cst-evcover')) {
        var sc = document.createElement('style'); sc.id = 'cst-evcover';
        sc.textContent = 'html.cst-ev .aspect-\\[2\\.8\\]{aspect-ratio:16/9!important}';
        document.head.appendChild(sc);
      }
      document.documentElement.classList.toggle('cst-ev', /^\/c\/(events|nsgatherings)\/?$/.test(path()));
    } catch (e) {}
    /* North Star Members sidebar section: kept folded for anyone who has not visited a North
       Star page (Circle does not remember folds, so this runs on every page). Visiting a North
       Star page marks the browser as North Star; a member who opens the section themselves
       keeps it open. */
    try {
      var nsPage = /^\/c\/(northstar|nsdiscussions|nsarticles|nsgatherings|ns-community|nsnova)/.test(path());
      if (nsPage) localStorage.setItem('cst-ns-seen', '1');
      var g = document.getElementById('space-group-north-star');
      var btn = g && g.querySelector('button[aria-expanded]');
      if (btn) {
        if (!btn.__cstBound) {
          btn.__cstBound = 1;
          btn.addEventListener('click', function () {
            if (window.__cstAutoFold) return;
            var me = this;
            setTimeout(function () { try { localStorage.setItem('cst-ns-open', me.getAttribute('aria-expanded') === 'true' ? '1' : '0'); } catch (e) {} }, 60);
          });
        }
        if (!nsPage && !localStorage.getItem('cst-ns-seen') && localStorage.getItem('cst-ns-open') !== '1' &&
            btn.getAttribute('aria-expanded') === 'true') {
          window.__cstAutoFold = 1; btn.click(); window.__cstAutoFold = 0;
        }
      }
    } catch (e) {}
    /* The track-based sidebar stays admin-only until the North Star access split is done. */
    var u = window.circleUser;
    if (u && (String(u.isAdmin) === 'true' || String(u.isModerator) === 'true')) { try { sidebar(); } catch (e) {} }
  }
  fetch('https://joinconstellations.github.io/constellations-portal/announcements.json?v=' + Date.now(), { cache: 'no-cache' })
    .then(function (r) { return r.json(); }).then(function (j) { ANN = j; teardown(); tick(); })
    .catch(function () {});
  fetch('https://joinconstellations.github.io/constellations-portal/month.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); }).then(function (j) { MONTH = j; teardown(); tick(); })
    .catch(function () {});
  tick();
  setInterval(tick, 500);
  window.addEventListener('popstate', tick);
  window.__CST_V2 = VERSION;
})();
