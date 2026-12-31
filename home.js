/* Constellations — Home page (/c/welcome)
   Loaded from the Head code snippet as:
   <script defer src="https://joinconstellations.github.io/constellations-portal/home.js"></script>
   Runs only on Home. Every live-data block hides itself if its call fails. */
/* Portal cover screen (Kate, 28 Dec 2026). Members who are signed in see
   only this notice while the portal is updated. Admins and moderators see the
   portal as usual; signed-out visitors still reach the sign-in page.
   Turn off by setting GATE_ON to false. */
(function () {
  'use strict';
  var GATE_ON = true;
  if (!GATE_ON) return;
  var hide = document.createElement('style');
  hide.id = 'cst-gate-hide';
  hide.textContent = 'body>*:not(#cst-gate){visibility:hidden!important}';
  (document.head || document.documentElement).appendChild(hide);
  var t0 = Date.now();
  function reveal() { var s = document.getElementById('cst-gate-hide'); if (s) s.remove(); }
  function cover() {
    if (document.getElementById('cst-gate') || !document.body) return;
    var d = document.createElement('div');
    d.id = 'cst-gate';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Member portal update');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#FAF7F1;' +
      'overflow:auto;display:flex;visibility:visible';
    d.innerHTML =
      '<style>#cst-gate p+p{font-size:clamp(19px,5.6vw,22px)!important}</style>' +
      '<div style="width:100%;max-width:720px;box-sizing:border-box;margin:auto;padding:48px 28px;text-align:left;overflow-wrap:anywhere">' +
        '<div style="width:72px;height:2px;background:#C9A961;margin:0 0 22px"></div>' +
        '<p style="margin:0 0 26px;font:600 13px Inter,system-ui,sans-serif;letter-spacing:.18em;' +
          'text-transform:uppercase;color:#7D6220">Constellations Member Portal</p>' +
        '<p style="margin:0 0 18px;font:500 22px/1.6 \'EB Garamond\',Garamond,Georgia,serif;color:#1A2238">' +
          'Thanks for checking in. We emailed you on December 28 to let you know the member portal ' +
          'may be inaccessible as we update it and onboard new members for January.</p>' +
        '<p style="margin:0 0 18px;font:500 22px/1.6 \'EB Garamond\',Garamond,Georgia,serif;color:#1A2238">' +
          'We’ll be up and running by the evening of December 31. Happy New Year!</p>' +
        '<p style="margin:0;font:500 22px/1.6 \'EB Garamond\',Garamond,Georgia,serif;color:#1A2238">' +
          'Questions? Email <a href="mailto:member@joinconstellations.com" ' +
          'style="color:#7D6220;text-decoration:underline">member@joinconstellations.com</a>.</p>' +
      '</div>';
    document.body.appendChild(d);
    document.documentElement.style.overflow = 'hidden';
  }
  function check() {
    var u = window.circleUser;
    if (!u) { if (Date.now() - t0 < 4000) { setTimeout(check, 100); return; } reveal(); return; }
    var staff = String(u.isAdmin) === 'true' || String(u.isModerator) === 'true';
    var force = /[?&]cover-preview\b/.test(location.search);
    if (!force && (staff || String(u.signedIn) !== 'true')) { reveal(); return; }
    cover();
    setInterval(cover, 1000);
  }
  check();
})();

(function () {
  'use strict';

  /* ---------------------------------------------------------------- config */

  var VERSION = '1.37.4';

  var CFG = {
    path: '/c/welcome',
    root: 'cst-home',

    spaces: {
      gatherings: 2860065,
      nsgatherings: 2867669,
      articles:   2860047,
      community:  2862303
    },

    urls: {
      calendar:    '/c/events',
      allArticles: '/c/articles/all-articles',
      discussions: '/c/discussion',
      coaching:    '/c/coaching',
      nova:        '/c/nova',
      profile:       '/account',
      notifications: '/account/notifications',
      report:      '/c/report',
      /* the 15-minute walkthrough call, booked on Acuity; null = Coming soon */
      walkthrough: 'https://joinconstellations.as.me/schedule/6aab1eb9/appointment/' +
                   '98669212/calendar/11037328?appointmentTypeIds[]=98669212',
      /* null renders as muted text instead of a dead link */
      beFeatured:          '/c/guides/be-featured',
      connectionRequests:  null,   /* guide not written yet                   */
      clarityIsKindness:   '/c/guides/clarity-is-kindness',
      slowIsSafe:          '/c/guides/slow-is-safe',
      pressureIsPoison:    '/c/guides/pressure-is-poison',
      yourProfile:         '/c/guides/your-portal-profile',
      addToHomeScreen:     '/c/guides/add-to-home-screen',
      startHere:           '/c/guides/start-here',
      notificationsGuide:  null    /* guide not written yet                   */
    },

    /* Monthly theme. Everything the theme box shows is named here, so a new
       month is one edit: the stamp, the title, the body, the two articles by
       slug, the two discussion questions, the Nova prompt, next month. */
    month: {
      stamp: 'October',
      title: 'Masking',
      body:  'Showing a version of yourself that feels safer than the real one — ' +
             'in a message, on a first date, in a room full of people. What it ' +
             'protects, what it costs, and how you decide when to let it down.',
      label:    'This month’s theme',
      articles: ['when-and-whether-to-disclose', 'date-or-audition'],
      /* Discussion questions and member replies are off the home page as of
         1.20.0. Put questions back by filling this array; the Join the
         Discussion section only renders when it has at least one. */
      questions: [],
      replies:   null,
      novaAsk:   'How do I decide how much of myself to share with someone new?',
      /* nextTitle: null leaves the next-month line off until it is decided. */
      nextLabel: 'November’s theme?',
      nextTitle: null
    },

    /* A note under The next Gathering. Set to null to take it down. */
    gatheringNote: null,

    /* Drawn from the Guiding Principles document, not written here. */
    principles: [
      { name: 'Clarity Is Kindness', url: 'clarityIsKindness',
        line: 'Say what you mean. Ask direct questions. Nobody should have to guess.' },
      { name: 'Slow Is Safe', url: 'slowIsSafe',
        line: 'Time lets you notice patterns and make a decision that is yours.' },
      { name: 'Pressure Is Poison', url: 'pressureIsPoison',
        line: 'When pressure rises, the answer is not to decide faster.' }
    ],

    /* How many member features Home shows, and how many short quotes run
       below them as small asides. */
    featureCount: 12,
    quoteCount:   2,

    memberLabels:  ['NEW MEMBER', 'FEATURED MEMBER'],
    featureLabels: ['PASSION PROJECTS', 'THREE QUESTIONS', 'GOOD COMPANY',
                    'A FEW MINUTES WITH', 'WORTH SHARING', 'QUOTE', 'MEMBER STORY'],

    /* Card link text. The card already shows the content, so the link only
       needs to say where it goes. Name a format here to override it. */
    featureLink: {}
  };

  /* ------------------------------------------- portal-wide: Nova in chat --

     home.js is loaded on every page, which is why this lives here. It belongs
     in portal.css block 24 and should move there at the next edit of that file.

     The Chatbase launcher lands on top of the chat composer's send button, the
     primary action of a chat space. It cannot be moved: its containing block
     shifts, so `bottom`, `top` and margins are all either ignored or clamped
     back. `display` is the one property that holds, so the floating launcher
     is hidden on chat spaces only. Nova stays in the sidebar on every page.

     `data-nvx-chat` is set on <html> by the portal's own script on chat
     spaces, so this affects nothing else. */
  (function novaChat() {
    if (document.getElementById('cst-nova-chat')) return;
    var s = document.createElement('style');
    s.id = 'cst-nova-chat';
    s.textContent =
      'html[data-nvx-chat] #chatbase-bubble-button,' +
      'html[data-nvx-chat] #chatbase-message-bubbles{display:none !important}';
    (document.head || document.documentElement).appendChild(s);
  })();

  /* --------------------------------------------------------------- helpers */

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function decode(s) {
    var d = document.createElement('textarea');
    d.innerHTML = String(s == null ? '' : s);
    return d.value;
  }

  function el(html) {
    var t = document.createElement('div');
    t.innerHTML = html;
    return t.firstElementChild;
  }

  function onHome() {
    return location.pathname.replace(/\/+$/, '') === CFG.path;
  }

  function get(url) {
    return fetch(url, {
      credentials: 'same-origin',
      headers: { accept: 'application/json' }
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  function records(json) {
    if (!json) return [];
    if (Array.isArray(json)) return json;
    return json.records || json.posts || json.events || [];
  }

  function posts(spaceId, perPage) {
    return get('/internal_api/spaces/' + spaceId + '/posts?per_page=' +
               (perPage || 30) + '&sort=latest').then(records);
  }

  /* Text of a tiptap node tree. */
  function nodeText(node) {
    if (!node) return '';
    if (node.text) return node.text;
    /* a mention has no text child; Circle keeps the readable form here */
    if (node.type === 'mention') return node.circle_ios_fallback_text || '';
    return (node.content || []).map(nodeText).join('');
  }

  /* Ordered list of {type, text, node} blocks, from tiptap or from body HTML. */
  function blocks(post) {
    var out = [];
    var body = post && post.tiptap_body && post.tiptap_body.body;

    if (body && body.content) {
      body.content.forEach(function (n) {
        var t = n.type;
        if (t === 'paragraph')        out.push({ type: 'p',    text: nodeText(n).trim(), node: n });
        else if (t === 'heading')     out.push({ type: 'h',    text: nodeText(n).trim(), node: n });
        else if (t === 'image')       out.push({ type: 'img',  text: '',                 node: n });
        else if (t === 'bulletList')  out.push({ type: 'ul',   text: '',                 node: n });
        else if (t === 'orderedList') out.push({ type: 'ol',   text: '',                 node: n });
        else if (t === 'blockquote')  out.push({ type: 'q',    text: nodeText(n).trim(), node: n });
      });
      return out;
    }

    var html = (post && post.body && post.body.body) || post.truncated_content || '';
    if (!html) return out;
    var d = document.createElement('div');
    d.innerHTML = html;
    [].forEach.call(d.children, function (c) {
      var tag = c.tagName.toLowerCase();
      if (tag === 'p')                      out.push({ type: 'p',   text: c.textContent.trim(), dom: c });
      else if (/^h[1-6]$/.test(tag))        out.push({ type: 'h',   text: c.textContent.trim(), dom: c });
      else if (tag === 'img')               out.push({ type: 'img', text: '',                   dom: c });
      else if (tag === 'ul')                out.push({ type: 'ul',  text: '',                   dom: c });
      else if (tag === 'ol')                out.push({ type: 'ol',  text: '',                   dom: c });
      else if (tag === 'blockquote')        out.push({ type: 'q',   text: c.textContent.trim(), dom: c });
    });
    return out;
  }

  function paragraphs(post) {
    return blocks(post).filter(function (b) { return b.type === 'p' && b.text; })
                       .map(function (b) { return decode(b.text); })
                       .filter(function (t) { return !/^Want to connect\?/i.test(t); });
  }

  /* Short all-caps lines under the format label (FEATURED MEMBER, 30s · MARYLAND,
     MEMBER STORY · VIRGINIA). Shown as chips on top of a card, never as body text. */
  function isTagLine(s) {
    return s.length <= 40 && !/[a-z]/.test(s.replace(/(\d)s\b/g, '$1S'));
  }
  function tagLines(post) {
    var ps = paragraphs(post).slice(1), tags = [];
    while (ps.length && isTagLine(ps[0])) tags.push(ps.shift());
    return { tags: tags, rest: ps };
  }
  function chips(first, more) {
    var base = 'display:inline-block;font:600 11px Inter,system-ui,sans-serif;letter-spacing:.14em;line-height:1.5;text-transform:uppercase;color:var(--nv,#1A2238);padding:4px 10px 3px;margin:0';
    return '<span style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 14px">' +
      (first ? '<span style="' + base + ';background:var(--pl,#E6DCC6)">' + esc(first) + '</span>' : '') +
      more.map(function (x) {
        return '<span style="' + base + ';background:var(--nb,#EEF1F6)">' + esc(x) + '</span>';
      }).join('') + '</span>';
  }


  function label(post) {
    var p = paragraphs(post);
    return p.length ? p[0].toUpperCase().replace(/\s+/g, ' ').trim() : '';
  }

  /* False for a label line such as FEATURED MEMBER, so it is never shown as text. */
  function notLabel(t) {
    var u = t.toUpperCase().replace(/\s+/g, ' ').trim();
    return CFG.memberLabels.indexOf(u) < 0 && CFG.featureLabels.indexOf(u) < 0;
  }

  /* Profile links ("Go to X's profile") at the end of a feature post, shown
     on cards beside View Post. 7 Oct 2026. */
  function profLinks(post) {
    var out = [], seen = {};
    (function walk(n) {
      if (!n) return;
      if (n.type === 'text' && n.marks) n.marks.forEach(function (m) {
        var h = (m.type === 'link' && m.attrs && m.attrs.href) || '';
        if (/\/u\/[^\/?#]+/.test(h) && !seen[h]) {
          seen[h] = 1;
          var t = String(n.text || '').replace(/^\s*go to\s+/i, '').replace(/\s*→\s*$/, '').replace(/\bprofile\b/, 'Profile').trim();
          out.push({ href: h, text: t || 'Profile' });
        }
      });
      (n.content || []).forEach(walk);
    })(post && post.tiptap_body && post.tiptap_body.body);
    return out;
  }
  function profLinksHTML(post, cls) {
    return profLinks(post).map(function (x) {
      return '<a class="' + cls + '" style="margin-left:26px" href="' + esc(x.href) + '">' + esc(x.text) + ' →</a>';
    }).join('');
  }
  window.cstProfLinksHTML = profLinksHTML;

  function photo(post) {
    var att = post && post.tiptap_body && post.tiptap_body.inline_attachments;
    if (att && att.length) {
      for (var i = 0; i < att.length; i++) {
        var a = att[i];
        if (a.content_type && a.content_type.indexOf('image') !== 0) continue;
        var v = a.image_variants || {};
        return v.medium || v.large || v.original || a.url || '';
      }
    }
    var b = blocks(post);
    for (var j = 0; j < b.length; j++) {
      if (b[j].type !== 'img') continue;
      if (b[j].node && b[j].node.attrs && b[j].node.attrs.url) return b[j].node.attrs.url;
      if (b[j].dom) return b[j].dom.getAttribute('src') || '';
    }
    return '';
  }

  /* Items of the first list of the given type. */
  function listItems(post, kind) {
    var b = blocks(post);
    for (var i = 0; i < b.length; i++) {
      if (b[i].type !== kind) continue;
      if (b[i].node) {
        return (b[i].node.content || []).map(function (li) {
          var lead = '';
          var para = (li.content || [])[0];
          if (para && para.content && para.content[0]) {
            var first = para.content[0];
            if (first.marks && first.marks.some(function (m) { return m.type === 'bold'; })) {
              lead = first.text || '';
            }
          }
          return { lead: lead, text: nodeText(li).trim() };
        });
      }
      if (b[i].dom) {
        return [].map.call(b[i].dom.children, function (li) {
          var strong = li.querySelector('strong');
          return { lead: strong ? strong.textContent : '', text: li.textContent.trim() };
        });
      }
    }
    return [];
  }

  function placeName(v) {
    if (!v) return '';
    if (typeof v === 'string' && v.charAt(0) === '{') {
      try { var o = JSON.parse(v); return o.name || o.formatted_address || ''; } catch (e) { return ''; }
    }
    return typeof v === 'string' ? v : (v.name || v.formatted_address || '');
  }

  function postUrl(post, fallbackSpace) {
    if (post.url) {
      try { return new URL(post.url, location.origin).pathname; } catch (e) {}
    }
    return '/c/' + (post.space_slug || fallbackSpace) + '/' + post.slug;
  }

  function when(iso, tz) {
    var d = new Date(iso);
    if (isNaN(d)) return null;
    var o = tz ? { timeZone: tz } : {};
    function f(opts) {
      var x = {}; for (var k in o) x[k] = o[k]; for (var k2 in opts) x[k2] = opts[k2];
      try { return new Intl.DateTimeFormat('en-US', x).format(d); } catch (e) { return ''; }
    }
    return {
      mon:  f({ month: 'short' }),
      day:  f({ day: 'numeric' }),
      wday: f({ weekday: 'long' }),
      time: f({ hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })
               .replace(/\bAM\b/, 'a.m.').replace(/\bPM\b/, 'p.m.')
    };
  }

  /* ------------------------------------------------------------------- css */

  var CSS = [
    '#cst-home{--nv:#1A2238;--ik:#22231E;--mu:#5A5849;--gd:#7D6220;--sl:#CBBBA0;',
    '--sa:#F2EADF;--s2:#F5EDE1;--ha:#E6E3DC;--pl:#E7D7C1;background:#fff;border:1px solid var(--ha);',
    'color:var(--ik);font:17px/1.55 "EB Garamond",Georgia,serif;margin:0 0 20px}',
    '#cst-home *{box-sizing:border-box}',
    '#cst-home section{padding:48px 46px;border-top:1px solid var(--ha)}',
    '#cst-home .cst-mast{border-top:0;padding:76px 46px 30px}',
    '#cst-home .ey{font:600 11px/1 Inter,system-ui,sans-serif;letter-spacing:.16em;',
    'text-transform:uppercase;color:var(--mu);margin:0 0 14px}',
    '#cst-home .ey.big{font-size:19px;letter-spacing:.18em;margin-bottom:38px}',
    '#cst-home .t1{display:block;font:600 74px/1.03 "Cormorant Garamond",Georgia,serif;',
    'color:var(--nv);',
    'letter-spacing:-.012em;margin:0}',
    '#cst-home h3{font:600 21px/1.2 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:0 0 4px}',
    '#cst-home .sh{font:500 32px/1.1 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:0 0 24px}',
    '#cst-home .sh b{font-weight:600}',
    '#cst-home .bar{width:86px;height:4px;background:var(--sl);margin:42px 0 48px}',
    '#cst-home a.go{display:inline-block;font:600 14px Inter,system-ui,sans-serif;',
    'color:var(--gd)!important;text-decoration:none}',
    '#cst-home .btn{display:inline-block;padding:9px 14px;border:1px solid var(--sl);',
    'color:var(--nv)!important;font:600 13px Inter,system-ui,sans-serif;text-decoration:none;white-space:nowrap}',
    '#cst-home .cst-soon{color:var(--mu);font:600 14px Inter,system-ui,sans-serif}',
    /* month */
    '#cst-home .month{background:var(--s2);padding:34px 36px 30px;border-left:3px solid var(--gd)}',
    '#cst-home .mlab{margin:0 0 12px;font:600 11px Inter,system-ui,sans-serif;letter-spacing:.16em;',
    'text-transform:uppercase;color:var(--gd)}',
    '#cst-home .month h2{font:600 32px/1.1 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:0 0 16px}',
    '#cst-home .tp{margin:0;font-size:18px;line-height:1.6;max-width:640px}',
    '#cst-home .nextm{margin:22px 0 0;font:600 11px Inter,system-ui,sans-serif;letter-spacing:.16em;',
    'text-transform:uppercase;color:var(--mu)}',
    /* gatherings */
    '#cst-home .thbox #cst-ev>section{padding:30px 0 0;margin:34px 0 0;border-top:1px solid var(--ha)}',
    '#cst-home .thbox #cst-ev .sh{font-size:26px;margin-bottom:16px}',
    '#cst-home .evmore{margin:14px 0 0;font:500 14px/1.5 Inter,system-ui,sans-serif;color:var(--mu)}',
    '#cst-home .nvr{padding-top:8px}',
    '#cst-home .refr{padding-top:8px}',
    '#cst-home .spot{padding-top:8px}',
    '#cst-home .spotbox{background:#F5EDE1;border-left:3px solid #7D6220;padding:26px 30px 24px}',
    '#cst-home .spott{margin:0 0 6px;color:var(--nv);font:600 32px/1.12 "Cormorant Garamond",Georgia,serif}',
    '#cst-home .spotw{margin:0 0 14px;color:var(--nv);font:600 15px/1.55 Inter,system-ui,sans-serif}',
    '#cst-home .spotx{margin:0 0 10px;font-size:18px;line-height:1.55;max-width:680px}',
    '#cst-home .spotn{margin:0 0 18px;font-size:18px;line-height:1.55;max-width:680px;font-weight:600}',
    '#cst-home a.spotgo{display:inline-block;background:var(--nv);color:#fff;text-decoration:none;font:600 15px/1 Inter,system-ui,sans-serif;padding:13px 20px}',
    '#cst-home a.spotgo:hover{background:#2E3A5C}',
    '#cst-home .spote{margin:16px 0 0;font-size:16px;color:var(--mu)}',
    '#cst-home .spote a{color:var(--nv)}',
    '#cst-home .refrbox{border:1px solid var(--sl);padding:22px 26px 24px}',
    '#cst-home .refrt{margin:0 0 10px;font-size:18px;line-height:1.55;max-width:680px}',
    '#cst-home .nvrbox{background:var(--s2);padding:26px 28px 28px}',
    '#cst-home .nvrbox .thh{margin-bottom:12px}',
    '#cst-home .nvrbox p{margin:0 0 12px;font-size:17px;line-height:1.55;max-width:680px}',
    '#cst-home .ev{display:flex;gap:20px;align-items:center;padding:14px 0;border-top:1px solid var(--ha)}',
    '#cst-home .ev:last-of-type{border-bottom:1px solid var(--ha)}',
    '#cst-home .date{width:86px;flex:none;text-align:center;border:1px solid var(--sl);padding:8px 0}',
    '#cst-home .date b{display:block;font:600 30px/1 "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    '#cst-home .date span{font:600 10.5px Inter,system-ui,sans-serif;letter-spacing:.14em;',
    'text-transform:uppercase;color:var(--gd)}',
    '#cst-home .where{font:500 13px Inter,system-ui,sans-serif;color:var(--mu)}',
    /* articles */
    '#cst-home .arts{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}',
    '#cst-home .ac{border:1px solid var(--ha);padding:18px 20px 20px;text-decoration:none;',
    'color:inherit!important;display:block}',
    '#cst-home .ac h3{margin:8px 0 6px}',
    '#cst-home .ac p{margin:0;font-size:16px;color:var(--mu)}',
    '#cst-home .lab2{font:600 10.5px Inter,system-ui,sans-serif;letter-spacing:.14em;',
    'text-transform:uppercase;color:var(--gd)}',
    /* members */
    '#cst-home .ppl{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}',
    '#cst-home .pc{border:1px solid var(--ha);padding:18px 18px 20px;display:flex;flex-direction:column}',
    '#cst-home .pc .who{display:flex;gap:12px;align-items:center;margin-bottom:12px}',
    '#cst-home .pc .ph{width:60px;height:60px;border-radius:50%;background:var(--sa);',
    'border:1px solid var(--sl);flex:none;object-fit:cover;display:flex;align-items:center;',
    'justify-content:center;font:600 22px "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    '#cst-home .pc .meta{font:500 12px Inter,system-ui,sans-serif;letter-spacing:.06em;color:var(--mu)}',
    '#cst-home .pc .lab{font:600 10.5px Inter,system-ui,sans-serif;letter-spacing:.14em;',
    'text-transform:uppercase;color:var(--gd);margin-bottom:4px}',
    '#cst-home .pc p{margin:0 0 14px;font-size:16px;flex:1}',
    /* features */
    '#cst-home .spot{display:flex;gap:30px;align-items:flex-start}',
    '#cst-home .spot+.spot{margin-top:34px;padding-top:34px;border-top:1px solid var(--ha)}',
    '#cst-home .spot img{width:200px;height:250px;object-fit:cover;object-position:50% 20%;',
    'border:1px solid var(--sl);box-shadow:10px 10px 0 var(--sa);flex:none}',
    '#cst-home .spot h2{font:600 34px/1.08 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:10px 0 0}',
    /* the short tan rule that sits under every post title in Community */
    '#cst-home .spot h2::after{content:"";display:block;',
    'width:74px;height:3px;background:var(--pl);margin:14px 0 0}',
    '#cst-home .spot .role{margin:22px 0 16px;line-height:1.35;font:italic 500 19px "Cormorant Garamond",Georgia,serif;color:var(--gd)}',
    '#cst-home .spot p{margin:0 0 12px}',
    '#cst-home .tq{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:22px 0 18px;font-size:16px}',
    '#cst-home .q2{display:block;margin:0 0 4px;font:600 10.5px Inter,system-ui,sans-serif;',
    'letter-spacing:.14em;text-transform:uppercase;color:var(--gd)}',
    /* be featured / discussions / messages */
    '#cst-home .feat-me{display:flex;justify-content:space-between;align-items:center;gap:30px;',
    'background:var(--s2);padding:26px 28px;border-left:3px solid var(--gd)}',
    '#cst-home .feat-me .btn{background:#fff}',
    '#cst-home .disc{display:flex;justify-content:space-between;align-items:center;gap:30px}',
    '#cst-home .msg{display:grid;grid-template-columns:1.3fr 1fr;gap:28px;align-items:start}',
    '#cst-home .msg h2{font:600 30px/1.1 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:0 0 6px}',
    '#cst-home .msg .panel{background:var(--s2);padding:22px 24px}',
    '#cst-home .msg ul{margin:8px 0 0;padding-left:18px;font-size:16px}',
    '#cst-home .msg li{margin:4px 0}',
    /* first steps */
    '#cst-home .lead{font-size:17px;line-height:1.6;color:var(--ik);margin:0 0 30px;max-width:780px}',
    /* where to go */
    '#cst-home .help{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--ha)}',
    '#cst-home .help.two{grid-template-columns:repeat(2,1fr)}',
    '#cst-home .help.one{grid-template-columns:1fr}',
    '#cst-home .hp{padding:22px 22px 24px;font-size:16px;line-height:1.45;display:flex;flex-direction:column}',
    '#cst-home .hp+.hp{border-left:1px solid var(--ha)}',
    '#cst-home .hp .use{font:600 10.5px Inter,system-ui,sans-serif;letter-spacing:.14em;',
    'text-transform:uppercase;color:var(--gd);margin:12px 0 4px}',
    '#cst-home .hp .not{color:var(--mu);font-size:15px}',
    '#cst-home .hp .go{margin-top:auto;padding-top:14px}',
    /* footer */
    '#cst-home .foot{padding:44px 46px 48px;border-top:1px solid var(--ha)}',
    '#cst-home .foot .ey{margin-bottom:30px}',
    '#cst-home .pr{display:flex;gap:34px;flex-wrap:wrap}',
    '#cst-home .pr a,#cst-home .pr span{font:600 22px "Cormorant Garamond",Georgia,serif;',
    'color:var(--nv)!important;text-decoration:none;border-bottom:1px solid var(--sl)}',
    '#cst-home .pr span{color:var(--mu)!important;border-bottom:1px dashed var(--sl)}',
    '#cst-home .nb{white-space:nowrap}',
    '#cst-home .ac p{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
    '#cst-home .pc .who{min-height:62px;align-items:flex-start}',
    '#cst-home .pc .who>div{padding-top:4px}',
    '#cst-home .msg.cst-one{grid-template-columns:1fr}',
    '#cst-home .btn.cst-quiet{color:var(--mu)!important;border-style:dashed;background:transparent}',
    /* 1.2.0 — alternating grounds and section shapes */
    /* Circle's own feed sits below our build on Home and has no other rule
       hiding it. If home.js ever fails to load, nothing matches and the
       normal Circle page comes back. */
    'body.view-space--2860046 #cst-home ~ *:not(.max-w-2xl){display:none !important}',
    /* 1.31.0 — Home posts (e.g. new member welcome) show below our build with their comment box; the composer stays hidden. */
    'body.view-space--2860046 #cst-home ~ .max-w-2xl{margin-top:8px}',
    'body.view-space--2860046 #cst-home ~ .max-w-2xl > .md\\:block{display:none !important}',
    /* The page is white throughout. Restore a ground here if that changes. */
    '#cst-home .sand{background:#fff}',
    /* this month */
    '#cst-home .mo{padding-top:34px}',
    '#cst-home .mo .ey{margin-bottom:8px}',
    /* getting started, merged help */
    '#cst-home .hp h3{margin-bottom:12px}',
    /* community */
    /* In Community the labels are cream pills, not gold small caps. Scoped to
       this section so the article cards in the theme box keep their own line. */
    '#cst-home .pc .lab2,#cst-home .spot .lab2{display:inline-block;background:var(--pl);',
    'color:var(--nv);padding:4px 10px 3px;letter-spacing:.15em;margin:0 0 12px}',
    '#cst-home .featme{display:flex;justify-content:space-between;align-items:center;',
    'gap:24px;background:var(--s2);border-left:3px solid var(--gd);padding:16px 20px;',
    'margin-top:30px;font-size:16px;line-height:1.5}',
    '#cst-home .featme p{margin:0}',
    '#cst-home .featme b{font-weight:600;color:var(--nv)}',
    '#cst-home .featme a,#cst-home .featme span.q{flex:none;font:600 13px Inter,system-ui,sans-serif;',
    'color:var(--gd)!important;text-decoration:none;white-space:nowrap}',
    '#cst-home .featme span.q{color:var(--mu)!important}',
    '#cst-home .spot.alt{flex-direction:row-reverse}',
    /* 1.4.0 — quotes as small asides below the features */
    '#cst-home .qa{display:grid;gap:40px;',
    'margin-top:38px;padding-top:34px;border-top:1px solid var(--ha)}',
    /* Set the way the post itself is set in Community: framed portrait with
       the offset sand block, a sand rule down the left, the quote in italic
       Cormorant with room to breathe, and the name beneath. */
    '#cst-home .qi{display:flex;gap:30px;align-items:flex-start;max-width:860px;',
    'text-decoration:none!important;color:inherit!important}',
    '#cst-home .qi img{width:150px;height:188px;object-fit:cover;object-position:50% 20%;',
    'flex:none;box-shadow:10px 10px 0 var(--sa)}',
    '#cst-home .qi .qw{border-left:3px solid var(--sl);padding-left:26px;min-width:0}',
    '#cst-home .qi q{display:block;font:italic 500 22px/1.4 "Cormorant Garamond",Georgia,serif;',
    'color:var(--nv)}',
    '#cst-home .qi cite{display:block;margin-top:14px;font-style:normal;',
    'font:500 18px "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    /* footer principles */
    '#cst-home .prg{display:grid;grid-template-columns:repeat(3,1fr);gap:44px;margin-top:0}',
    '#cst-home .prc .prm{display:block;width:34px;height:2px;background:var(--gd);margin:0 0 12px}',
    '#cst-home .prc h3{margin:0 0 6px;font:600 22px "Cormorant Garamond",Georgia,serif}',
    '#cst-home .prc h3 a{color:var(--nv)!important;text-decoration:none;',
    'border-bottom:1px solid var(--sl)}',
    '#cst-home .prc p{margin:0;font-size:15px;line-height:1.5;color:var(--mu)}',
    /* 1.3.0 — welcome opening: two steps as hairline-separated rows */
    '#cst-home .cst-mast .lead{margin:44px 0 0}',
    '#cst-home .steps{margin-top:46px}',
    '#cst-home .strow{display:flex;align-items:center;gap:22px;padding:24px 0;',
    'border-top:1px solid var(--ha)}',
    '#cst-home .strow .ico{flex:none;width:54px;height:54px;border-radius:50%;',
    'background:var(--sa);color:var(--gd);display:flex;align-items:center;justify-content:center}',
    '#cst-home .strow .ico svg{width:26px;height:26px;display:block}',
    '#cst-home .strow .sb{flex:1 1 auto;min-width:0}',
    '#cst-home .strow h3{margin:0 0 6px;font:600 25px/1.15 "Cormorant Garamond",Georgia,serif;',
    'color:var(--nv)}',
    '#cst-home .strow p{margin:0;font-size:16px;line-height:1.5;color:var(--mu)}',
    /* The Ask Nova launcher is fixed to the bottom-right of the viewport and
       is about 150px wide. Anything flush right passes under it as the page
       scrolls, so right-aligned links keep a gutter clear of it. */
    '#cst-home .strow .go{flex:none;margin:0 120px 0 0;white-space:nowrap}',
    /* 1.5.0 — the theme box: one outline around the month, the reading,
       the conversation and Nova, so the three routes read as one idea. */
    '#cst-home .thbox{border:1px solid var(--sl);padding:36px 38px 30px}',
    '#cst-home .thhead{display:grid;grid-template-columns:230px 1fr;gap:34px;align-items:start}',
    '#cst-home .thrule{display:block;width:86px;height:3px;background:var(--gd);margin:0 0 16px}',
    '#cst-home .thmo{margin:0;font:500 42px/1 "Cormorant Garamond",Georgia,serif;color:var(--gd)}',
    '#cst-home .thti{margin:0 0 14px;font:600 46px/1.02 "Cormorant Garamond",Georgia,serif;',
    'letter-spacing:-.01em;color:var(--nv)}',
    '#cst-home .thtx{margin:0;font-size:18px;line-height:1.6;max-width:560px}',
    '#cst-home .thsec{margin-top:34px;padding-top:30px;border-top:1px solid var(--ha)}',
    '#cst-home .thh{display:flex;align-items:center;gap:13px;margin:0 0 26px;',
    'font:600 34px/1.12 "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    '#cst-home .thh svg{width:27px;height:27px;flex:none;color:var(--gd)}',
    '#cst-home .tharts{display:grid;grid-template-columns:1fr 1fr;gap:30px}',
    '#cst-home .thart{display:block;text-decoration:none;color:inherit!important}',
    '#cst-home .thart h4{margin:6px 0 8px;',
    'font:600 27px/1.12 "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    '#cst-home .thart p{margin:0 0 12px;font-size:16px;line-height:1.5;color:var(--mu)}',
    '#cst-home .thart .go{font:600 14px Inter,system-ui,sans-serif;color:var(--gd)!important}',
    '#cst-home .thqs{display:grid;gap:18px;max-width:720px}',
    '#cst-home .thq{display:block;text-decoration:none;padding-left:16px;',
    'border-left:2px solid var(--sl);color:var(--gd)!important;',
    'font:500 23px/1.32 "Cormorant Garamond",Georgia,serif}',
    '#cst-home .thmore{margin:20px 0 0}',
    '#cst-home .thnova{margin-top:34px;background:var(--s2);padding:26px 28px 28px}',
    '#cst-home .thnovagrid{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start}',
    '#cst-home .thnovagrid p{margin:0;font-size:16px;line-height:1.55}',
    '#cst-home .thask{margin:0 0 14px!important;color:var(--nv);',
    'font:500 22px/1.35 "Cormorant Garamond",Georgia,serif}',
    '#cst-home .thnext{display:flex;align-items:baseline;justify-content:flex-start;',
    'gap:14px;margin:24px 0 0}',
    '#cst-home .thnext .ey{margin:0}',
    '#cst-home .thnext b{font:600 27px "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    /* one member reply, shown under the questions */
    '#cst-home .threply{display:flex;gap:16px;align-items:flex-start;max-width:640px;',
    'margin-top:28px;background:var(--s2);padding:20px 22px}',
    '#cst-home .threply img,#cst-home .threply .rini{width:44px;height:44px;flex:none;',
    'border-radius:50%;object-fit:cover;background:var(--sa);display:flex;',
    'align-items:center;justify-content:center;color:var(--nv);',
    'font:600 18px "Cormorant Garamond",Georgia,serif}',
    '#cst-home .rwho{margin:0 0 5px;font:600 10.5px Inter,system-ui,sans-serif;',
    'letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}',
    '#cst-home .rtxt{margin:0;color:var(--nv);',
    'font:italic 500 18px/1.45 "Cormorant Garamond",Georgia,serif}',
    '#cst-home .rtxt+.rtxt{margin-top:10px}',
    '#cst-home .threply+.threply{margin-top:14px}',
    /* a note from the team, under The next Gathering */
    '#cst-home .gnote{margin-top:30px;background:var(--s2);border:1px solid var(--gd);',
    'border-left:6px solid var(--gd);padding:24px 28px 26px;max-width:860px}',
    '#cst-home .gnote h3{display:flex;align-items:center;gap:9px;margin:0 0 10px;',
    'font:600 12.5px Inter,system-ui,sans-serif;',
    'letter-spacing:.18em;text-transform:uppercase;color:var(--gd)}',
    '#cst-home .gnote h3 svg{width:17px;height:17px;flex:none}',
    '#cst-home .gnote p{margin:0;font-size:18px;line-height:1.6;color:var(--ik)}',
    '#cst-home .gnote.gfeat{background:#1A2238;border:0;border-left:6px solid #C9A961;padding:30px 32px 32px}',
    '#cst-home .gfeat .gf-l{font:600 12.5px Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#C9A961}',
    '#cst-home .gfeat .gf-t{margin:8px 0 0;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:44px;line-height:1.05;color:#FFFFFF}',
    '#cst-home .gfeat .gf-w{margin:10px 0 0;font:500 15px Inter,system-ui,sans-serif;letter-spacing:.02em;color:#E8C877}',
    '#cst-home .gfeat .gf-b{margin:14px 0 0;font-size:18px;line-height:1.6;color:#FFFFFF}',
    '#cst-home .gfeat .gf-btn{display:inline-block;background:#FFFFFF;color:#1A2238;text-decoration:none;font:600 15px Inter,system-ui,sans-serif;padding:13px 22px}',
    '#cst-home .gfeat .gf-btn:hover{background:#E8C877}',
    '#cst-home .gfeat .gf-c{display:inline-flex;align-items:center;gap:14px;margin:20px 0 0;border:1px solid #C9A961;padding:10px 16px}',
    '#cst-home .gfeat .gf-cl{font:600 12px Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#C9A961}',
    '#cst-home .gfeat .gf-cv{font:700 22px Inter,system-ui,sans-serif;letter-spacing:.08em;color:#FFFFFF;user-select:all}',
    '#cst-home .gfeat .gf-h{margin:10px 0 0;font-size:16px;line-height:1.5;color:#C9CEDB}',
    /* phone */
    '@media (max-width:767px){',
    '#cst-home section,#cst-home .cst-mast,#cst-home .foot{padding-left:22px;padding-right:22px}',
    '#cst-home .t1{font-size:42px}',
    '#cst-home .gnote.gfeat{padding:24px 22px 26px}',
    '#cst-home .gfeat .gf-t{font-size:36px}',
    '#cst-home .sh{font-size:26px}',
    '#cst-home .arts,#cst-home .ppl,#cst-home .help,#cst-home .tq,#cst-home .msg{grid-template-columns:1fr}',
    '#cst-home .hp+.hp{border-left:0;border-top:1px solid var(--ha)}',
    '#cst-home .spot{flex-direction:column;gap:20px}',
    '#cst-home .spot img{width:150px;height:188px;box-shadow:8px 8px 0 var(--sa)}',
    '#cst-home .feat-me,#cst-home .disc{flex-direction:column;align-items:flex-start;gap:18px}',
    '#cst-home .ev{flex-wrap:wrap;gap:14px}',
    '#cst-home .ev>div:nth-child(2){min-width:calc(100% - 100px)}',
    '#cst-home .ev .btn{flex-basis:100%;text-align:center}',
    '#cst-home .prg{grid-template-columns:1fr;gap:22px}',
    '#cst-home .strow{flex-wrap:wrap;gap:16px;padding:22px 0}',
    '#cst-home .strow .sb{flex:1 1 180px}',
    '#cst-home .strow .go{flex:1 1 100%;padding-left:76px;margin-right:0}',
    '#cst-home .featme{flex-direction:column;align-items:flex-start;gap:12px}',
    '#cst-home .spot.alt{flex-direction:column}',
    '#cst-home .qi{flex-direction:column;gap:20px}',
    '#cst-home .qi img{width:130px;height:163px;box-shadow:8px 8px 0 var(--sa)}',
    '#cst-home .qi q{font-size:20px}',
    '#cst-home .thbox{padding:26px 22px 24px}',
    '#cst-home .thhead{grid-template-columns:1fr;gap:16px}',
    '#cst-home .thti{font-size:36px}',
    '#cst-home .thmo{font-size:34px}',
    '#cst-home .thq{font-size:21px}',
    '#cst-home .tharts,#cst-home .thnovagrid{grid-template-columns:1fr}',
    '}'
  ].join('');

  /* -------------------------------------------------------------- sections */

  /* Icons are inline so they load with the page and take their colour from
     the badge. Stroke only, 24-grid, decorative — the row title is the
     accessible label, so the SVG is hidden from screen readers. */
  var ICON = {
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true" focusable="false">' +
            '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/></svg>',
    bell:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true" focusable="false">' +
            '<path d="M18 9a6 6 0 1 0-12 0c0 4.8-2 6.2-2 6.2h16S18 13.8 18 9"/>' +
            '<path d="M10.2 18.6a2.1 2.1 0 0 0 3.6 0"/></svg>',
    video:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true" focusable="false">' +
            '<path d="M22 8.5 16 12l6 3.5v-7Z"/>' +
            '<rect x="2" y="6" width="14" height="12" rx="2.5"/></svg>',
    book:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true" focusable="false">' +
            '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>' +
            '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    talk:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true" focusable="false">' +
            '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/>' +
            '<path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/></svg>',
    spark:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true" focusable="false">' +
            '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>' +
            '<path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
    alert:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true" focusable="false">' +
            '<circle cx="12" cy="12" r="9.2"/><path d="M12 7.4v5.4"/>' +
            '<path d="M12 16.4h.01"/></svg>'
  };

  /* A step with no link yet shows muted text rather than a dead link, the
     same way the Be Featured strip does. */
  /* Unused since 1.20.0 — the three onboarding steps moved to the Start Here
     guide. Kept because putting a step row back on the home page is then one
     call rather than a rewrite. */
  function stepRow(icon, title, lines, href, label) {
    return '<div class="strow">' +
             '<span class="ico">' + icon + '</span>' +
             '<div class="sb"><h3>' + title + '</h3>' +
               '<p>' + lines + '</p></div>' +
             (href
               ? '<a class="go" href="' + esc(href) + '"' +
                 (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '') +
                 '>' + label + ' →</a>'
               : '<span class="go cst-soon">Coming soon</span>') +
           '</div>';
  }

  /* Welcome. The masthead and one line pointing new members at the Start Here
     guide. The three onboarding steps lived here until 1.20.0; they are in the
     guide now so settled members stop being shown them. */
  function welcomeHTML() {
    var u = CFG.urls;
    return '' +
      '<section class="cst-mast">' +
        '<p class="ey big">Constellations Member Portal</p>' +
        '<h2 class="t1">Welcome.<br>We’re glad you’re here.</h2>' +
        '<p class="lead">New here? Start with the ' +
          '<a class="go" href="' + esc(u.startHere) + '">Start Here guide →</a>' +
        '</p>' +
        /* Portal update notice. Kate, 21 Dec 2026. Hides itself after Dec 29. */
        (new Date() < new Date('2026-12-30T05:00:00Z') ?
          '<div class="gnote gfeat" style="margin-top:40px">' +
            '<p class="gf-l">Next Portal Update</p>' +
            '<p class="gf-t">December 29, 2026</p>' +
            '<p class="gf-b">We’ll be onboarding 19 new members for January 1, 2027.</p>' +
          '</div>' : '') +
      '</section>';
  }

  /* This month. One outlined box holds the theme and the three ways into it:
     what to read, what to talk about, and what to ask Nova. The two articles
     come from Circle, so #cst-ar is a fixed slot inside the box. */
  function themeHTML() {
    var m = CFG.month, u = CFG.urls;

    /* The discussion questions are off the home page unless CFG.month.questions
       has something in it. Filling that array brings the section back. */
    var qs = (m.questions || []).map(function (q) {
      return '<a class="thq" href="' + esc(u.discussions) + '">' + esc(q) + '</a>';
    }).join('');

    var talk = !qs ? '' :
          '<div class="thsec">' +
            '<h3 class="thh">' + ICON.talk + 'Join the Discussion</h3>' +
            '<div class="thqs">' + qs + '</div>' +
            '<div id="cst-re"></div>' +
            '<p class="thmore"><a class="go" href="' + esc(u.discussions) +
              '">Go to Discussions →</a></p>' +
          '</div>';

    return '' +
      '<section class="mo">' +
        '<div class="thbox">' +

          '<div class="thhead">' +
            '<div><span class="thrule"></span>' +
              '<p class="thmo">' + esc(m.stamp) + '</p></div>' +
            '<div>' +
              '<p class="ey">' + esc(m.label) + '</p>' +
              '<h2 class="thti">' + esc(m.title) + '</h2>' +
              '<p class="thtx">' + esc(m.body) + '</p>' +
              (m.nextTitle
                ? '<p class="thnext"><span class="ey">' + esc(m.nextLabel) +
                  '</span><b>' + esc(m.nextTitle) + '</b></p>'
                : '') +
            '</div>' +
          '</div>' +

        '</div>' +
      '</section>';
  }

  /* Nova reminder: its own quiet block under the theme, Nov 2026 at Kate's
     direction. Reading and Ask came out of the theme box. */
  function novaHTML() {
    return '' +
      '<section class="nvr">' +
        '<div class="nvrbox">' +
          '<h3 class="thh">' + ICON.spark + 'Quick question?</h3>' +
          '<p>Not ready for a full coaching session? Nova, the Constellations AI ' +
          'assistant, can help with basic questions about dating, friendship, ' +
          'messages and finding your way around the Portal. Nova is not a coach ' +
          'or a counselor.</p>' +
          '<a class="go" href="' + esc(CFG.urls.nova) + '">Ask Nova →</a>' +
        '</div>' +
      '</section>' +
      referralHTML();
  }

  /* Featured gathering, shown under the welcome until it ends. Kate, 17 Nov 2026:
     advertise the Nov 18 happy hour at True Food Kitchen Ballston. To feature a
     different gathering, edit SPOT; it hides itself after `until`. */
  var SPOT = {
    until: '2026-11-19T00:30:00Z',
    label: 'Featured gathering \u00b7 In person',
    title: 'Singles Happy Hour',
    when:  'Wednesday, November 18 \u00b7 6:00 to 7:30 p.m. ET',
    where: 'True Food Kitchen, Arlington Ballston \u00b7 4238 Wilson Blvd, Suite 1110',
    text:  'An easygoing evening for single members open to meeting someone or simply making new friends. Come for a drink or a mocktail and good conversation, for all of it or just part.',
    note:  'Tickets are complimentary for members, but you must RSVP in the Portal so we know to expect you.',
    url:   '/c/events/singles-happy-hour-in-person',
    go:    'RSVP in the Portal',
    extText: 'Bringing a friend who isn\u2019t a member? They can get a ticket on',
    extLink: 'Eventbrite',
    ext:   'https://www.eventbrite.com/e/neurodivergent-singles-happy-hour-tickets-2002463137148'
  };

  function spotHTML() {
    var s = SPOT;
    if (!s || Date.now() >= Date.parse(s.until)) return '';
    return '' +
      '<section class="spot">' +
        '<div class="spotbox">' +
          '<p class="ey">' + esc(s.label) + '</p>' +
          '<p class="spott">' + esc(s.title) + '</p>' +
          '<p class="spotw">' + esc(s.when) + '<br>' + esc(s.where) + '</p>' +
          '<p class="spotx">' + esc(s.text) + '</p>' +
          '<p class="spotn">' + esc(s.note) + '</p>' +
          '<a class="spotgo" href="' + esc(s.url) + '">' + esc(s.go) + ' \u2192</a>' +
          '<p class="spote">' + esc(s.extText) + ' <a href="' + esc(s.ext) + '" target="_blank" rel="noopener">' + esc(s.extLink) + '</a>.</p>' +
        '</div>' +
      '</section>';
  }

  /* Referral line, from month.json `referral`. Kate, 1 Nov 2026. */
  function referralHTML() {
    var r = CFG.month.referral;
    if (!r || !r.text) return '';
    return '' +
      '<section class="refr">' +
        '<div class="refrbox">' +
          '<p class="ey">' + esc(r.label || 'Referral fees') + '</p>' +
          '<p class="refrt">' + esc(r.text) + '</p>' +
          (r.cta && r.url ? '<a class="go" href="' + esc(r.url) + '">' + esc(r.cta) + '</a>' : '') +
        '</div>' +
      '</section>';
  }

  /* Kate's Bookshelf: one quiet block near the end of Home, added 24 Sep 2026 at
     Kate's direction. Links to her Community post, which carries the affiliate note. */
  /* November Snapshots: photos from recent gatherings, between the theme
     box and We're Here For You. Kate, 20 Nov 2026. Images live on Circle's
     CDN; swap or remove them by editing SNAPS. An empty list hides the section. */
  var SNAPS = [
    { src: 'https://assets-v2.circle.so/6wxxb009mia9o05phgzwim2imt4l',
      alt: 'Two members making a heart with their hands at the Holiday Party' },
    { src: 'https://assets-v2.circle.so/5ybqzh8zqp8dj0y9oeyj2n8sbwnj',
      alt: 'Two members smiling together at the Holiday Party' },
    { src: 'https://assets-v2.circle.so/efimznfb9lmrerkv733g8fqg5zld',
      alt: 'Two members holding artwork by resident artist Justin Valenti from the raffle' },
    { src: 'https://assets-v2.circle.so/swkzbjgem679k74irmzp9ho8ortt',
      alt: 'Members playing UNO around a table at the Holiday Party' }
  ];
  function snapHTML() {
    if (!SNAPS.length) return '';
    return '<style>' +
      '#cst-home .snapg{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}' +
      '#cst-home .snapg img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;' +
        'border-radius:4px;background:#EFE9DD}' +
      '@media (max-width:767px){#cst-home .snapg{grid-template-columns:1fr;gap:12px}}' +
      '</style>' +
      '<section class="snap"><h2 class="sh">Holiday Party <b>Snapshots</b></h2>' +
      '<div class="snapg">' + SNAPS.map(function (s) {
        return '<img src="' + esc(s.src) + '" alt="' + esc(s.alt) + '" loading="lazy">';
      }).join('') + '</div></section>';
  }

  function shelfHTML() {
    return '' +
      '<section style="padding:8px 46px 40px">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px;margin:0;padding:24px 28px;border:1px solid #CBBBA0;background:#FBF8F2">' +
          '<img src="https://app.circle.so/rails/active_storage/representations/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBCRHZmL2dzPSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--766a15ea983256a3a4855194c8287cbc575c0302/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaDdDRG9MWm05eWJXRjBTU0lJY0c1bkJqb0dSVlE2RkhKbGMybDZaVjkwYjE5c2FXMXBkRnNIYVFKb0FUQTZDbk5oZG1WeWV3WTZDbk4wY21sd1ZBPT0iLCJleHAiOm51bGwsInB1ciI6InZhcmlhdGlvbiJ9fQ==--174cceaf9a31f17164863935309188a5606afc21/Kate_Portrait.png" alt="Kate Inez Harrington" style="flex:none;width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:50% 15%">' +
          '<div style="flex:0 1 auto;min-width:0;max-width:560px">' +
            '<p style="margin:0 0 4px;font-family:Inter,system-ui,sans-serif;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#7D6220">From Kate</p>' +
            '<p style="margin:0 0 6px;font-family:&quot;Cormorant Garamond&quot;,Georgia,serif;font-size:26px;font-weight:600;line-height:1.15;color:#1A2238">Kate’s Bookshelf</p>' +
            '<p style="margin:0 0 10px;font-family:&quot;EB Garamond&quot;,Georgia,serif;font-size:18px;line-height:1.5;color:#5A5849">Books I’d hand to a client in a session, for dating, friendship and connection.</p>' +
            '<a href="/c/community/kates-bookshelf" style="font-family:Inter,system-ui,sans-serif;font-size:15px;font-weight:600;color:#7D6220;text-decoration:none">See the bookshelf →</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function supportHTML() {
    var u = CFG.urls;
    return '' +
      '<section class="sand">' +
        '<h2 class="sh">We’re <b>Here For You</b></h2>' +
        /* Coaching is temporarily off both Home pages at Kate's direction,
           24 Sep 2026. Restore the panel and the .help.two class together. */
        '<div class="help one">' +
          '<div class="hp"><h3>Report a concern</h3>A private route to our team.' +
            '<span class="use">Use it for</span>When someone’s behavior worries you, or ' +
            'something doesn’t feel right.' +
            '<span class="use">Good to know</span>' +
            '<span class="not">A member of our team will read your message and send an acknowledgment ' +
            'within two business days.</span>' +
            '<a class="go" href="' + esc(u.report) + '">Report a concern →</a></div>' +
        '</div>' +
      '</section>' +

      '<div class="foot">' +
        '<p class="ey">Our Guiding Principles</p>' +
        '<div class="prg">' +
          CFG.principles.map(function (pr) {
            var href = u[pr.url];
            return '<div class="prc"><span class="prm"></span>' +
              '<h3>' + (href ? '<a href="' + esc(href) + '">' + esc(pr.name) + '</a>'
                             : esc(pr.name)) + '</h3>' +
              '<p>' + esc(pr.line) + '</p></div>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  /* --------------------------------------------------------- live sections */

  function fillGatherings(mount) {
    return Promise.all([
      posts(CFG.spaces.gatherings, 20),
      posts(CFG.spaces.nsgatherings, 20).catch(function () { return []; })
    ]).then(function (all) {
      /* North Star in-person gatherings are listed here too, badged. */
      var rs = all[0].concat(all[1].filter(function (p) {
        var s = p.event_setting_attributes || p.event_setting || {};
        return /person/i.test(s.location_type || '');
      }).map(function (p) { p._ns = true; return p; }));
      var now = Date.now();
      var evs = rs.map(function (p) {
        var s = p.event_setting_attributes || p.event_setting || {};
        return { p: p, starts: s.starts_at, tz: s.time_zone,
                 kind: s.location_type, place: s.in_person_location };
      }).filter(function (e) {
        return e.starts && new Date(e.starts).getTime() > now;
      }).sort(function (a, b) {
        var pa = a.p.pinned_at ? 0 : 1, pb = b.p.pinned_at ? 0 : 1;
        if (pa !== pb) return pa - pb;
        return new Date(a.starts) - new Date(b.starts);
      }).filter(function (e) {
        /* Harrington Matchmaking events shared on the calendar stay off Home,
           to match the members' Coming Up post. Kate, 20 Nov 2026. */
        return !/harrington matchmaking/i.test(e.p.host || '') &&
          ['low-key-singles-night-in-west-hartford-connecticut'].indexOf(e.p.slug) < 0;
      });

      if (!evs.length) return;

      /* Events that start at the same moment share one row (the men's and
         women's discussions), each name linking to its own event. */
      var groups = [];
      evs.forEach(function (e) {
        var g = groups.filter(function (x) { return x.starts === e.starts; })[0];
        /* A North Star copy of the same event is a duplicate, not a second group. */
        if (!g) groups.push({ starts: e.starts, items: [e] });
        else if (e.p._ns) return;
        else if (g.items[0].p._ns) g.items = [e];
        else g.items.push(e);
      });
      groups.forEach(function (g) {
        g.items.sort(function (a, b) { return a.p.name < b.p.name ? -1 : 1; });
      });
      groups = groups.slice(0, 4);

      /* In person: gold. Virtual: outlined. Kate, 20 Nov 2026. */
      function stamp(inPerson) {
        var base = 'display:inline-block;font:600 11px/1 Inter,system-ui,sans-serif;' +
          'letter-spacing:.12em;text-transform:uppercase;border-radius:3px;' +
          'vertical-align:1px;margin:0 8px 0 0;';
        return inPerson
          ? '<span style="' + base + 'background:#C9A961;color:#1A2238;padding:4px 8px 3px">In person</span>'
          : '<span style="' + base + 'border:1px solid #7D6220;color:#7D6220;padding:3px 7px 2px">Virtual</span>';
      }
      function nameHTML(g) {
        if (g.items.length < 2) return esc(g.items[0].p.name);
        return g.items.map(function (x) {
          return '<a href="' + esc(postUrl(x.p, 'events')) + '" style="color:inherit;' +
            'text-decoration:underline;text-decoration-color:#C9A961;text-underline-offset:3px">' +
            esc(x.p.name) + '</a>';
        }).join('<br>');
      }

      var rows = groups.map(function (g) {
        var e = g.items[0];
        var w = when(e.starts, e.tz);
        if (!w) return '';
        var inPerson = /person/i.test(e.kind || '');
        var place = inPerson ? (placeName(e.place) || '') : '';
        return '<div class="ev">' +
            '<div class="date"><span>' + esc(w.mon) + '</span><b>' + esc(w.day) + '</b></div>' +
            '<div style="flex:1"><h3>' + (e.p._ns ? '<span style="display:inline-block;font:600 11px/1 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;background:#1A2238;color:#FAF7F1;padding:5px 8px;border-radius:2px;vertical-align:middle;margin:0 8px 3px 0">North Star</span>' : '') + nameHTML(g) + '</h3>' +
              (g.items.length > 1 ? '<span class="where" style="display:block;margin:0 0 6px">Separate groups at the same time.</span>' : '') +
              '<span class="where">' + stamp(inPerson) + esc(w.wday) + ' · ' + esc(w.time) +
              (place ? ' · ' + esc(place) : '') + '</span></div>' +
            (g.items.length > 1 ? '' :
              '<a class="btn" href="' + esc(postUrl(e.p, 'events')) + '">Details</a>') +
          '</div>';
      }).join('');

      var notes = [].concat(CFG.month.gatheringNote || CFG.gatheringNote || []).filter(function (n) { return n && (!n.ends || new Date() < new Date(n.ends)); });
      var noteHTML = notes.map(function (note) {
        if (note && note.style === 'feature') {
          return '<div class="gnote gfeat">' +
            (note.label ? '<p class="gf-l">' + esc(note.label) + '</p>' : '') +
            '<p class="gf-t">' + esc(note.title) + '</p>' +
            (note.when ? '<p class="gf-w">' + esc(note.when) + '</p>' : '') +
            '<p class="gf-b">' + esc(note.body) + '</p>' +
            (note.code ? '<div class="gf-c"><span class="gf-cl">' + esc(note.codeLabel || 'Member code') + '</span><span class="gf-cv">' + esc(note.code) + '</span></div>' + (note.codeHelp ? '<p class="gf-h">' + esc(note.codeHelp) + '</p>' : '') : '') +
            (note.cta && note.url ? '<p style="margin:20px 0 0"><a class="gf-btn" href="' + esc(note.url) + '" target="_blank" rel="noopener">' + esc(note.cta) + '</a></p>' : '') +
            '</div>';
        }
        return note
        ? '<div class="gnote"><h3>' + ICON.alert + esc(note.title) + '</h3>' +
          '<p>' + esc(note.body) + '</p>' + (note.cta && note.url ? '<p style="margin:14px 0 0"><a class="go" href="' + esc(note.url) + '">' + esc(note.cta) + '</a></p>' : '') + '</div>'
        : '';
      }).join('<div style="height:16px"></div>');

      mount.appendChild(el(
        '<section><h2 class="sh">What’s <b>Coming Up</b></h2>' + (noteHTML ? '<div style="margin:0 0 28px">' + noteHTML + '</div>' : '') + rows +
        '<p style="margin:14px 0 0"><a class="go" href="' + esc(CFG.urls.calendar) +
        '">See the full calendar →</a></p>' +
        (CFG.month.eventsNote ? '<p class="evmore">' + esc(CFG.month.eventsNote) + '</p>' : '') +
        '</section>'));
    });
  }

  /* The two articles named in CFG.month.articles, in that order. A slug that
     no longer resolves is left out rather than shown broken. */
  function fillArticles(mount) {
    if (!mount) return Promise.resolve();
    return posts(CFG.spaces.articles, 60).then(function (rs) {
      var pick = (CFG.month.articles || []).map(function (s) {
        return rs.filter(function (p) { return p.slug === s; })[0];
      }).filter(Boolean);
      if (!pick.length) return;

      var cards = pick.map(function (p) {
        var ps = paragraphs(p);
        var head = ps[0] || '';
        var lede = ps[1] || '';
        /* fall back to truncated_content when the body is not in the payload */
        if (!head && p.truncated_content) {
          var t = decode(String(p.truncated_content).replace(/<[^>]+>/g, '\n')).split('\n')
                    .map(function (x) { return x.trim(); }).filter(Boolean);
          head = t[0] || ''; lede = t[1] || '';
        }
        /* The topic tag is dropped on Home; only the read time is shown. */
        var bits = head.split(/\s*·\s*/);
        var headHTML = esc(bits.length > 1 ? bits.slice(1).join(' · ') : head);
        return '<a class="thart" href="' + esc(postUrl(p, 'articles')) + '">' +
            '<span class="lab2">' + headHTML + '</span>' +
            '<h4>' + esc(p.name) + '</h4>' +
            '<p>' + esc(lede) + '</p>' +
            '<span class="go">Read the article →</span></a>';
      }).join('');

      mount.appendChild(el('<div class="tharts">' + cards + '</div>'));
    });
  }

  /* Member replies, under the questions. CFG.month.replies names them by
     message id and nothing is copied into this file, so a reply the member
     edits or deletes changes or disappears here too. */
  function fillReply(mount) {
    var c = CFG.month.replies;
    if (!mount || !c || !c.messages || !c.messages.length) return Promise.resolve();
    var base = '/internal_api/chat_rooms/' + c.room;
    return Promise.all([
      get(base + '/messages?parent_message_id=' + c.parent),
      get(base + '/participants')
    ]).then(function (res) {
      var msgs = records(res[0]), people = records(res[1]);

      var html = c.messages.map(function (id) {
        var msg = msgs.filter(function (x) {
          return x.id === id && !x.deleted_at;
        })[0];
        if (!msg) return '';
        var body  = msg.rich_text_body && msg.rich_text_body.body;
        var paras = ((body && body.content) || []).map(function (n) {
          return nodeText(n).trim();
        }).filter(Boolean);
        if (!paras.length) return '';

        var who = people.filter(function (p) {
          return p.id === msg.chat_room_participant_id;
        })[0] || {};
        var name = who.name || '';
        var face = who.avatar_url
          ? '<img src="' + esc(who.avatar_url) + '" alt="">'
          : '<span class="rini">' + esc(name.charAt(0)) + '</span>';

        /* the quotation marks open on the first paragraph and close on the last */
        var said = paras.map(function (t, i) {
          return '<p class="rtxt">' + (i ? '' : '“') + esc(t) +
                 (i === paras.length - 1 ? '”' : '') + '</p>';
        }).join('');

        return '<div class="threply">' + face +
                 '<div><p class="rwho">' + esc(name) + '</p>' + said + '</div>' +
               '</div>';
      }).join('');

      if (html) mount.appendChild(el('<div>' + html + '</div>'));
    });
  }

  function fillCommunity(mount) {
    return posts(CFG.spaces.community, 30).then(function (rs) {
      var u = CFG.urls;
      var live = rs.filter(function (p) {
        return p.published_at && p.slug &&
               (!p.status || p.status === 'published');
      }).sort(function (a, b) {
        return new Date(b.published_at) - new Date(a.published_at);
      });

      var people = [], features = [], quotes = [];
      live.forEach(function (p) {
        if (p.slug === 'kates-bookshelf') return; /* has its own block near the end */
        var l = label(p);
        if (CFG.memberLabels.indexOf(l) > -1) { if (people.length < 6) people.push(p); }
        else if (l === 'QUOTE') { if (quotes.length < CFG.quoteCount) quotes.push(p); }
        else if (CFG.featureLabels.indexOf(l) > -1) { if (features.length < CFG.featureCount) features.push(p); }
      });

      /* Alternate NEW MEMBER and FEATURED MEMBER cards so the same label
         never sits side by side when both kinds exist. Newest card still leads. */
      people = (function (ps) {
        var n = [], f = [], o = [];
        ps.forEach(function (p) { (label(p) === 'NEW MEMBER' ? n : f).push(p); });
        var a = n, b = f;
        if (ps.length && label(ps[0]) !== 'NEW MEMBER') { a = f; b = n; }
        while (a.length || b.length) {
          if (a.length) o.push(a.shift());
          if (b.length) o.push(b.shift());
        }
        return o;
      })(people);

      if (!people.length && !features.length && !quotes.length) return;

      var html = '<section class="sand">' +
                 '<h2 class="sh">From the <b>Community</b></h2>';

      if (people.length) {
        var cards = people.map(function (p) {
          var ps = paragraphs(p);
          var meta = ps[1] || '';
          var hello = (listItems(p, 'ul')[0] || {}).text || '';
          var src = photo(p);
          var face = src
            ? '<img class="ph" src="' + esc(src) + '" alt="">'
            : '<div class="ph">' + esc((p.name || '?').replace(/^Meet\s+/i, '').charAt(0)) + '</div>';
          var who = (p.name || '').replace(/^Meet\s+/i, '');
          return '<div class="pc">' +
              '<span class="lab2">' + esc(label(p)) + '</span>' +
              '<div class="who">' + face +
              '<div><h3>' + esc(who) + '</h3>' +
              '<span class="meta">' + esc(meta) + '</span></div></div>' +
              (hello ? '<div class="lab">Say hello if</div><p>' + esc(hello) + '</p>'
                     : '<p></p>') +
              '<a class="go" href="' + esc(postUrl(p, 'community')) + '">Meet ' +
              esc(who) + ' →</a></div>';
        }).join('');
        /* No Connection Request prompt here: a featured member may not have
           joined the Portal yet, so there may be no profile to connect from.
           The mechanic is explained in the Guides instead. */
        html += '<div class="ppl">' + cards + '</div>';
      }

      if (features.length) {
        var spots = features.map(function (p, idx) {
          var l    = label(p);
          var tl   = tagLines(p);
          var ps   = tl.rest.filter(notLabel);
          var src  = photo(p);
          var cta  = CFG.featureLink[l] || 'View Post';
          var role = '', body = '';

          if (ps.length && ps[0].length <= 90) { role = ps[0]; body = ps[1] || ''; }
          else { body = ps[0] || ''; }

          var mid;
          if (l === 'WORTH SHARING') {
            var row = function (k) { var r = ps.filter(function (x) { return x.indexOf(k + ' ') === 0; })[0]; return r ? r.slice(k.length + 1).trim() : ''; };
            var ttl = row('Title');
            role = (ps[0] && ps[0].length <= 40 && ps[0].indexOf('Title ') !== 0 ? ps[0] : '') + (ttl ? (ps[0] && ps[0].length <= 40 && ps[0].indexOf('Title ') !== 0 ? ' · ' : '') + ttl : '');
            body = row('Why');
            mid = body ? '<p>' + esc(body) + '</p>' : '';
          } else if (l === 'A FEW MINUTES WITH') {
            /* An interview: lead with the first question, then the first answer,
               so the card reads as an interview rather than a stray sentence. */
            var bl = blocks(p), qi = -1;
            for (var k = 0; k < bl.length; k++) { if (bl[k].type === 'h') { qi = k; break; } }
            if (qi > -1) {
              var qtext = decode(bl[qi].text); role = '';
              var an = bl.slice(qi + 1).filter(function (b) { return b.type === 'p' && b.text; })[0];
              var txt = an ? decode(an.text) : '', who = '';
              var f = an && an.node && an.node.content && an.node.content[0];
              if (f && f.marks && f.marks.some(function (m) { return m.type === 'bold'; })) {
                who = (f.text || '').trim();
                if (who && txt.indexOf(who) === 0) txt = txt.slice(who.length).trim();
              }
              mid = txt ? '<p style="margin:18px 0 8px;font-family:Inter,system-ui,sans-serif;font-size:11.5px;font-weight:600;font-style:normal;letter-spacing:.14em;line-height:1.6;text-transform:uppercase;color:#7D6220">' + esc(qtext) + '</p>' +
                    '<p>' + (who ? '<b>' + esc(who) + '</b> ' : '') + esc(txt) + '</p>' : '';
            } else {
              mid = body ? '<p>' + esc(body) + '</p>' : '';
            }
          } else if (l === 'THREE QUESTIONS') {
            var qs = listItems(p, 'ol').slice(0, 3);
            mid = qs.length
              ? '<div class="tq">' + qs.map(function (q) {
                  var ans = q.lead ? q.text.slice(q.lead.length).trim() : q.text;
                  return '<div>' + (q.lead ? '<span class="q2">' + esc(q.lead) + '</span>' : '') +
                         esc(ans) + '</div>';
                }).join('') + '</div>'
              : '';
          } else {
            mid = body ? '<p>' + esc(body) + '</p>' : '';
          }

          /* alternate the photograph side so two features do not mirror */
          return '<div class="spot' + (idx % 2 ? ' alt' : '') +
              (paragraphs(p).slice(1, 5).some(function (t) { return /^(HARRINGTON )?MATCHMAKING$/i.test(t.trim()); }) ? ' hm' : '') + '">' +
              (src ? '<img src="' + esc(src) + '" alt="">' : '') +
              '<div>' + chips(l, tl.tags) +
              '<h2>' + esc(p.name) + '</h2>' +
              (role ? '<p class="role">' + esc(role) + '</p>' : '') +
              mid +
              '<a class="go" href="' + esc(postUrl(p, 'community')) + '">' +
              esc(cta) + ' →</a>' + profLinksHTML(p, 'go') + '</div></div>';
        }).join('');
        html += '<div style="margin-top:38px;padding-top:38px;border-top:1px solid var(--ha)">' +
                spots + '</div>';
      }

      /* Quotes: short, in the member's own words, set as small asides. */
      var asides = quotes.map(function (p) {
        var q = (blocks(p).filter(function (b) { return b.type === 'q'; })[0] || {}).text || '';
        if (!q) return '';
        var loc = paragraphs(p).slice(1).filter(notLabel).filter(function (t) {
          return t.length <= 60 && t !== p.name;
        })[0] || '';
        var nm = (p.name || '').trim();
        if (nm && loc.toLowerCase().indexOf(nm.toLowerCase() + ' · ') === 0) loc = loc.slice(nm.length + 3).trim();
        var qtags = tagLines(p).tags.filter(function (x) { return x !== 'QUOTE'; });
        if (loc && !isTagLine(loc)) qtags.push(loc.toUpperCase());
        else if (loc && qtags.indexOf(loc) < 0) qtags.push(loc);
        var who = nm;
        var src = photo(p);
        return '<a class="qi" href="' + esc(postUrl(p, 'community')) + '">' +
            (src ? '<img src="' + esc(src) + '" alt="">' : '') +
            '<span class="qw">' + chips(label(p), qtags) + '<q>' + esc(decode(q)) + '</q>' +
            '<cite>' + esc(who) + '</cite></span></a>';
      }).join('');
      if (asides) html += '<div class="qa">' + asides + '</div>';

      /* Be featured — a slim strip, not a section of its own. */
      html += '<div class="featme">' +
          '<p><b>Would you like to be featured?</b> Share a few answers, something ' +
          'you made, a pet, or a recommendation. You approve everything before it ' +
          'goes up.</p>' +
          (u.beFeatured
            ? '<a href="' + esc(u.beFeatured) + '">See the ways →</a>'
            : '<span class="q">Coming soon</span>') +
        '</div>';

      html += '</section>';
      mount.appendChild(el('<div>' + html + '</div>'));
    });
  }

  /* ----------------------------------------------------------------- mount */

  function style() {
    if (document.getElementById('cst-home-css')) return;
    var s = document.createElement('style');
    s.id = 'cst-home-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function anchor() {
    var nvx = document.getElementById('nvx-space');
    if (nvx && nvx.parentElement) return nvx;
    var feed = document.querySelector('.react-page-space-show .flex.flex-col');
    return feed || null;
  }

  /* Two repairs, run on every tick.

     1. Circle's React reconciles #nvx-space into our own root. It has to stay
        outside and after our root, so the feed-hiding rule above keeps working.
     2. The portal's hideTitle() hides the parent of any <h1>, which is why the
        masthead title is a .t1 rather than an <h1>. */
  function hideOld() {
    var root = document.getElementById(CFG.root);
    var nvx  = document.getElementById('nvx-space');
    if (nvx) {
      if (root && root.parentElement &&
          (root.contains(nvx) || nvx.nextElementSibling === root)) {
        root.parentElement.insertBefore(nvx, root.nextSibling);
      }
      if (nvx.style.display !== 'none') nvx.style.display = 'none';
    }
    var mast = root && root.querySelector('.cst-mast');
    if (mast && mast.style.display === 'none') mast.style.display = '';
  }

  function build() {
    if (!onHome()) return;
    /* Circle re-renders its own nodes, so re-assert the hide every tick. */
    if (document.getElementById(CFG.root)) { hideOld(); return; }

    var host = anchor();
    if (!host || !host.parentElement) return;

    style();

    var root = document.createElement('div');
    root.id = CFG.root;
    root.setAttribute('data-cst-home', VERSION);
    /* Orientation, then this month's theme with the three ways into it, then
       what is happening, then people, then where to get help. Each live slot
       is a fixed div so the running order never depends on which request
       answers first. #cst-ar and #cst-re sit inside the theme box. */
    root.innerHTML = welcomeHTML() +
                     spotHTML() +
                     themeHTML() +   /* theme above What's Coming Up. Kate, 12 Dec 2026. */
                     '<div id="cst-ev"></div>' +
                     /* novaHTML() and shelfHTML() taken off Home. Kate, 20 Nov 2026. */
                     snapHTML() +
                     supportHTML();
    host.parentElement.insertBefore(root, host);
    hideOld();

    /* Each block is independent and silent on failure. */
    fillGatherings(root.querySelector('#cst-ev')).catch(function () {});
    fillArticles(root.querySelector('#cst-ar')).catch(function () {});
    fillReply(root.querySelector('#cst-re')).catch(function () {});
  }

  function teardown() {
    var r = document.getElementById(CFG.root);
    var nvx = document.getElementById('nvx-space');
    if (nvx) {
      nvx.style.display = '';
      /* React sometimes reconciles Circle's own node inside ours; put it back
         before removing ours, so nothing of Circle's goes with it. */
      if (r && r.contains(nvx) && r.parentElement) {
        r.parentElement.insertBefore(nvx, r);
      }
    }
    if (r) r.remove();
  }

  var lastPath = null;

  function tick() {
    var p = location.pathname;
    if (p !== lastPath) {
      lastPath = p;
      if (!onHome()) teardown();
    }
    if (onHome()) build();
  }

  /* The month block below CFG is the fallback. month.json in this repo is the
     live one: fetched once, merged over CFG.month, and the page is rebuilt so
     the new values show. If the fetch fails for any reason the built-in values
     stay, so a bad edit to month.json can never take a home page down.
     Changing the theme, the two articles or the Nova prompt is an edit to
     month.json alone — this file does not need to change again. */
  function loadMonth() {
    var url = 'https://joinconstellations.github.io/constellations-portal/month.json';
    return fetch(url, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        var m = j && j.home;
        if (!m || typeof m !== 'object') return;
        Object.keys(m).forEach(function (k) { CFG.month[k] = m[k]; });
        teardown();          /* drop what was built from the fallback */
        if (onHome()) build();
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tick);
  } else {
    tick();
  }
  loadMonth();
  setInterval(tick, 500);
  window.addEventListener('popstate', tick);
})();
/* ==========================================================================
   Constellations — Community pages                          community 2.2.0
     /c/community     Community (2862303), plus North Star Community features
     /c/ns-community  North Star Community (2870142) only, in North Star dress
   Lives in home.js because home.js is already loaded on every portal page.
   Replaces Circle's feed on each space's landing page with:
     Community title + intro
     Recently (newest feature large, next three as cards)
     New Members (swipe row)
     "Would you like to be featured?" strip
     Member Stories (couples: Member Story / A Few Minutes With)
     Member Features (every other feature, filter tabs)
     From the team (posts that are not member features)
   The Community page pulls from both spaces and shows a feature once,
   Community copy first. The North Star page pulls only from North Star
   Community, so nothing placed only in Community appears there. Post pages
   are untouched. Hides itself if the data calls fail.
   ========================================================================== */
(function () {
  'use strict';

  var PAGES = [
    { path: '/c/community', root: 'cst-comm', bodyClass: 'view-space--2862303',
      spaces: [2862303, 2870142], ns: false, nvx: true },
    { path: '/c/ns-community', root: 'cst-nscomm', bodyClass: 'view-space--2870142',
      spaces: [2870142], ns: true, nvx: false }
  ];
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 0Q12.82 10.01 20.49 3.51Q13.99 11.18 24 12Q13.99 12.82 20.49 20.49Q12.82 13.99 12 24Q11.18 13.99 3.51 20.49Q10.01 12.82 0 12Q10.01 11.18 3.51 3.51Q11.18 10.01 12 0Z"></path></svg>';
  var CC = {
    guide: '/c/guides/be-featured',
    skip: ['be-featured', 'kates-bookshelf'],
    member: ['NEW MEMBER', 'FEATURED MEMBER'],
    formats: ['THREE QUESTIONS', 'MEMBER STORY', 'A FEW MINUTES WITH', 'PASSION PROJECTS',
              'WORTH SHARING', 'QUOTE', 'GOOD COMPANY'],
    /* What members see on the tag. The post itself keeps its own label. */
    show: {
      'NEW MEMBER': 'New Member', 'FEATURED MEMBER': 'Featured Member',
      'THREE QUESTIONS': 'Three Questions', 'MEMBER STORY': 'Member Story',
      'A FEW MINUTES WITH': 'A Few Minutes With…', 'PASSION PROJECTS': 'Passion Projects',
      'WORTH SHARING': 'Recommendation', 'QUOTE': 'In Their Own Words',
      'GOOD COMPANY': 'Good Company'
    },
    tabs: [['FEATURED MEMBER', 'Featured Member'], ['THREE QUESTIONS', 'Three Questions'],
           ['A FEW MINUTES WITH', 'A Few Minutes With…'], ['PASSION PROJECTS', 'Passion Projects'],
           ['WORTH SHARING', 'Recommendations'], ['QUOTE', 'In Their Own Words'],
           ['GOOD COMPANY', 'Good Company']]
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function page() {
    var p = location.pathname.replace(/\/+$/, '');
    for (var i = 0; i < PAGES.length; i++) if (PAGES[i].path === p) return PAGES[i];
    return null;
  }
  function get(url) {
    return fetch(url, { credentials: 'same-origin', headers: { accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function list(id) {
    return get('/internal_api/spaces/' + id + '/posts?per_page=100&sort=latest')
      .then(function (j) { return (j && (j.records || j.posts)) || []; })
      .catch(function () { return []; });
  }

  /* ------------------------------------------------------------ reading posts */
  function txt(n) {
    if (!n) return '';
    if (n.text) return n.text;
    if (n.type === 'mention') return n.circle_ios_fallback_text || '';
    return (n.content || []).map(txt).join('');
  }
  function nodes(p) {
    var b = p && p.tiptap_body && p.tiptap_body.body;
    return (b && b.content) || [];
  }
  function paras(p) {
    return nodes(p).filter(function (n) { return n.type === 'paragraph'; })
      .map(function (n) { return txt(n).replace(/\s+/g, ' ').trim(); })
      .filter(Boolean)
      .filter(function (t) { return !/^Want to connect\?/i.test(t); });
  }
  function up(s) { return String(s || '').toUpperCase().replace(/\s+/g, ' ').trim(); }
  function isTag(s) { return s.length <= 44 && !/[a-z]/.test(s.replace(/(\d)s\b/g, '$1S')); }
  function known(l) { return CC.member.indexOf(l) > -1 || CC.formats.indexOf(l) > -1; }

  function items(p, type) {
    var n = nodes(p).filter(function (x) { return x.type === type; })[0];
    if (!n) return [];
    return (n.content || []).map(function (li) {
      var para = (li.content || [])[0], lead = '';
      var first = para && para.content && para.content[0];
      if (first && first.marks && first.marks.some(function (m) { return m.type === 'bold'; })) {
        lead = (first.text || '').trim();
      }
      var all = txt(li).replace(/\s+/g, ' ').trim();
      var rest = lead && all.indexOf(lead) === 0 ? all.slice(lead.length).trim() : all;
      return { lead: lead, text: rest };
    });
  }
  function quote(p) {
    var q = nodes(p).filter(function (n) { return n.type === 'blockquote'; })[0];
    return q ? txt(q).replace(/\s+/g, ' ').trim() : '';
  }
  function photo(p) {
    var att = p.tiptap_body && p.tiptap_body.inline_attachments;
    if (att && att.length) {
      for (var i = 0; i < att.length; i++) {
        var a = att[i];
        if (a.content_type && a.content_type.indexOf('image') !== 0) continue;
        var v = a.image_variants || {};
        var u = v.medium || v.large || v.original || a.url;
        if (u) return u;
      }
    }
    var img = nodes(p).filter(function (n) { return n.type === 'image'; })[0];
    return (img && img.attrs && img.attrs.url) || p.cover_image_url || '';
  }
  function url(p) {
    if (p.url) { try { return new URL(p.url, location.origin).pathname; } catch (e) {} }
    return '/c/' + p.space_slug + '/' + p.slug;
  }
  function clip(s, n) {
    s = String(s || '');
    if (s.length <= n) return s;
    return s.slice(0, n).replace(/\s+\S*$/, '') + '…';
  }
  function name(p) {
    return String(p.name || '').replace(/^(meet|three questions with|passion projects with|a few minutes with\.*|good company with)\s+/i, '').trim();
  }

  function shape(p) {
    var ps = paras(p), label = up(ps[0]);
    var tags = [], i = 1;
    while (i < ps.length && isTag(ps[i])) { tags.push(ps[i]); i++; }
    var meta = tags.filter(function (t) { return !known(up(t)); })
      .map(function (t) { return t.replace(/^(MEMBER STORY|A FEW MINUTES WITH)\s*·\s*/i, ''); })
      .filter(Boolean)[0] || '';
    var body = ps.slice(i).filter(function (s) { return !/^interviewed by/i.test(s); });
    var nm = name(p);
    return {
      post: p, label: label, name: nm, meta: meta, img: photo(p), href: url(p),
      when: new Date(p.published_at || 0).getTime(),
      hm: tags.some(function (t) { return /^(HARRINGTON )?MATCHMAKING$/.test(up(t)); }),
      isNew: label === 'NEW MEMBER' || tags.some(function (t) { return up(t) === 'NEW MEMBER'; }),
      hello: items(p, 'bulletList'), three: items(p, 'orderedList'),
      quote: quote(p), body: body,
      byline: ps.filter(function (s) { return /^interviewed by/i.test(s); })[0] || '',
      couple: /[&+]| and /.test(nm) &&
              (label === 'MEMBER STORY' || label === 'A FEW MINUTES WITH')
    };
  }

  /* --------------------------------------------------------------- markup */
  function tag(label) { return '<span class="cm-tg">' + esc(CC.show[label] || label) + '</span>'; }
  function metaTag(m) { return m ? '<span class="cm-tg cm-alt">' + esc(m) + '</span>' : ''; }

  /* One short line that tells you something about the person. */
  function teaser(f) {
    if (f.three.length) {
      var t = f.three[1] || f.three[0];
      return { lab: t.lead, text: t.text.replace(/^./, function (c) { return c.toUpperCase(); }) };
    }
    if (f.hello.length && CC.member.indexOf(f.label) > -1) return { lab: 'Say hello if', text: f.hello[0].text };
    if (f.label === 'A FEW MINUTES WITH' && f.byline && !f.quote) return { lab: '', text: f.byline };
    if (f.quote) return { lab: '', text: '“' + clip(f.quote.replace(/^[“"]|[”"]$/g, ''), 120) + '”', q: 1 };
    if (f.body.length) return { lab: '', text: clip(f.body[0], 120) };
    if (f.byline) return { lab: '', text: f.byline };
    return { lab: '', text: '' };
  }
  function linkText(f) {
    if (CC.member.indexOf(f.label) > -1) return 'Meet ' + f.name;
    if (f.label === 'THREE QUESTIONS') return 'Read all three';
    if (f.label === 'A FEW MINUTES WITH') return 'Read the interview';
    if (f.label === 'MEMBER STORY') return 'Read their story';
    if (f.label === 'PASSION PROJECTS') return 'See post';
    return 'Read more';
  }
  function tz(t) {
    return (t.lab ? '<div class="cm-lb">' + esc(t.lab) + '</div>' : '') +
      (t.text ? '<p class="' + (t.q ? 'cm-qt' : '') + '">' + esc(t.text) + '</p>' : '<p></p>');
  }
  function av(f, cls) {
    return f.img ? '<img class="' + cls + '" src="' + esc(f.img) + '" alt="" loading="lazy">'
                 : '<span class="' + cls + ' cm-ph0"></span>';
  }

  function bigRow(f) {
    var inner;
    if (f.three.length) {
      inner = '<div class="cm-three">' + f.three.slice(0, 3).map(function (t) {
        return '<div><div class="cm-lb">' + esc(t.lead) + '</div><p>' + esc(t.text) + '</p></div>';
      }).join('') + '</div>';
    } else if (f.hello.length && CC.member.indexOf(f.label) > -1) {
      inner = '<div class="cm-lb">Say hello if</div><ul class="cm-hl">' + f.hello.slice(0, 3).map(function (h) {
        return '<li>' + esc(h.text) + '</li>';
      }).join('') + '</ul>';
    } else {
      inner = tz(teaser(f));
    }
    return '<div class="cm-big"' + (f.hm ? ' data-hm="1"' : '') + '>' + av(f, 'cm-bimg') + '<div class="cm-bbody"><div class="cm-tags">' + tag(f.label) + metaTag(f.meta) +
      '</div><a class="cm-bt" href="' + esc(f.href) + '">' + esc(f.post.name) + '</a><div class="cm-r2"></div>' + inner +
      '<div style="display:flex;flex-wrap:wrap;row-gap:8px;margin-top:auto"><a class="cm-go" href="' + esc(f.href) + '">' + esc(linkText(f)) + ' →</a>' +
      (window.cstProfLinksHTML ? window.cstProfLinksHTML(f.post, 'cm-go') : '') + '</div></div></div>';
  }
  function smallCard(f) {
    return '<a class="cm-hc"' + (f.hm ? ' data-hm="1"' : '') + ' href="' + esc(f.href) + '">' + tag(f.label) + '<span class="cm-who">' + av(f, 'cm-ci') +
      '<span><span class="cm-nm">' + esc(f.name) + '</span>' + (f.meta ? '<span class="cm-mt">' + esc(f.meta) + '</span>' : '') +
      '</span></span>' + tz(teaser(f)) + '<span class="cm-go">' + esc(linkText(f)) + ' →</span></a>';
  }
  function newCard(f) {
    return '<a class="cm-nc" href="' + esc(f.href) + '">' + av(f, 'cm-ci') + '<span class="cm-nm">' + esc(f.name) + '</span>' +
      (f.meta ? '<span class="cm-mt">' + esc(f.meta) + '</span>' : '') +
      tz(teaser(f)) + '<span class="cm-go">Meet ' + esc(f.name) + ' →</span></a>';
  }
  function story(f) {
    var t = f.quote ? '<blockquote>“' + esc(clip(f.quote.replace(/^[“"]|[”"]$/g, ''), 150)) + '”</blockquote>'
                    : '<p class="cm-by">' + esc(f.byline || clip(f.body[0] || '', 140)) + '</p>';
    return '<a class="cm-st" href="' + esc(f.href) + '">' + av(f, 'cm-simg') + '<span class="cm-sb">' + tag(f.label) +
      '<span class="cm-sn">' + esc(f.name) + '</span>' + t + '<span class="cm-go">' + esc(linkText(f)) + ' →</span></span></a>';
  }
  function gridCard(f) {
    return '<a class="cm-gc"' + (f.hm ? ' data-hm="1"' : '') + ' data-k="' + esc(f.label) + '" href="' + esc(f.href) + '"><span class="cm-gp">' + av(f, 'cm-gi') +
      '</span><span class="cm-gb">' + tag(f.label) + '<span class="cm-nm">' + esc(f.name) + '</span>' +
      (f.meta ? '<span class="cm-mt">' + esc(f.meta) + '</span>' : '') + tz(teaser(f)) +
      '<span class="cm-go">' + esc(linkText(f)) + ' →</span></span></a>';
  }

  function headHTML(pg) {
    if (pg.ns) {
      return '<div class="cm-hd"><div class="cm-nsbox"><div class="cm-ey">' + STAR + '<span>Constellations · North Star</span></div>' +
        '<div class="cm-rule cm-gold"></div><div class="cm-t1" role="heading" aria-level="1">Community</div>' +
        '<p class="cm-lede">Get to know other members. See who is new. Read the stories, projects and favorite things members chose to share.</p></div></div>';
    }
    return '<div class="cm-hd"><div class="cm-t1" role="heading" aria-level="1">Community</div><div class="cm-rule"></div>' +
      '<p class="cm-lede">Here you’ll find featured content about our members: who’s new, who you should get to know, ' +
      'and the stories, projects and favorite things they’ve chosen to share.</p></div>';
  }
  function featHTML(pg) {
    var p = pg.ns ? 'You can share a few answers, something you made, a pet, or something you like. You see it and say yes before we post it.'
                  : 'Share a few answers, something you made, a pet, or a recommendation. You approve everything before it goes up.';
    return '<div class="cm-featwrap"><div class="cm-feat"><div><div class="cm-ft">Would you like to be featured?</div><p>' + p + '</p></div>' +
      '<a class="cm-go" href="' + CC.guide + '">See how it works →</a></div></div>';
  }

  function render(root, all, pg) {
    var seen = {}, feats = [], team = [];
    all.forEach(function (p) {
      if (!p || !p.slug || !p.published_at || (p.status && p.status !== 'published')) return;
      if (CC.skip.indexOf(p.slug) > -1) return;
      var f = shape(p);
      if (!known(f.label)) {
        if (p.space_id === pg.spaces[0]) team.push(f);
        return;
      }
      var key = f.label + '|' + f.name.toLowerCase().replace(/[^a-z]/g, '');
      if (seen[key]) return;             /* Community is listed first, so it wins */
      seen[key] = 1;
      feats.push(f);
    });
    feats.sort(function (a, b) { return b.when - a.when; });
    if (!feats.length) { root.innerHTML = headHTML(pg) + featHTML(pg); return; }

    var recent = feats.slice(0, 4);
    /* Anything already in Recently is not repeated further down the page. */
    function fresh(f) { return recent.indexOf(f) < 0; }
    /* New members always appear here, even when also in Recently, and
       whatever their format (a Three Questions post tagged NEW MEMBER counts). */
    var newSeen = {};
    var news = feats.filter(function (f) {
      if (!f.isNew) return false;
      var k = f.name.toLowerCase().replace(/[^a-z]/g, '');
      if (newSeen[k]) return false;
      newSeen[k] = 1;
      return true;
    });
    var stories = feats.filter(function (f) { return fresh(f) && f.couple; });
    var grid = feats.filter(function (f) { return fresh(f) && f.label !== 'NEW MEMBER' && !f.couple; });
    var present = {};
    grid.forEach(function (f) { present[f.label] = 1; });
    var tabs = CC.tabs.filter(function (t) { return present[t[0]]; });

    var h = headHTML(pg);
    h += '<section><div class="cm-h2">Recently</div>' + bigRow(recent[0]) +
         (recent.length > 1 ? '<div class="cm-three-up">' + recent.slice(1).map(smallCard).join('') + '</div>' : '') +
         '</section>';
    if (news.length) {
      h += '<section><div class="cm-h2">New Members</div><p class="cm-sub">Say hello to the newest people in Constellations.</p>' +
           '<div class="cm-row">' + news.map(newCard).join('') + '</div></section>';
    }
    /* After Recently and New Members: the reader has just seen who gets featured. */
    h += featHTML(pg);
    if (stories.length) {
      h += '<section><div class="cm-h2">Member Stories</div><p class="cm-sub">Longer conversations with members and couples.</p>' +
           '<div class="cm-stories">' + stories.map(story).join('') + '</div></section>';
    }
    if (grid.length) {
      h += '<section><div class="cm-h2 cm-mb">Member Features</div>' +
           (tabs.length > 1 ? '<div class="cm-tabs" role="tablist"><button type="button" class="cm-tab cm-on" data-f="">All</button>' +
             tabs.map(function (t) { return '<button type="button" class="cm-tab" data-f="' + esc(t[0]) + '">' + esc(t[1]) + '</button>'; }).join('') +
             '</div>' : '') +
           '<div class="cm-grid">' + grid.map(gridCard).join('') + '</div></section>';
    }
    if (team.length) {
      h += '<div class="cm-foot">From the team: ' + team.map(function (f) {
        return '<a href="' + esc(f.href) + '"><i>' + esc(f.post.name) + '</i> →</a>';
      }).join(' ') + '</div>';
    }
    root.innerHTML = h;

    root.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.cm-tab');
      if (!b) return;
      var f = b.getAttribute('data-f');
      [].forEach.call(root.querySelectorAll('.cm-tab'), function (x) { x.classList.toggle('cm-on', x === b); });
      [].forEach.call(root.querySelectorAll('.cm-gc'), function (c) {
        c.style.display = !f || c.getAttribute('data-k') === f ? '' : 'none';
      });
    });
  }

  /* ------------------------------------------------------------------ CSS */
  var R = '.cst-cm';
  var CSS = [
    PAGES.map(function (pg) { return 'body.' + pg.bodyClass + ' #' + pg.root + ' ~ *{display:none !important}'; }).join('\n'),
    R + '{--nv:#1A2238;--ik:#22231E;--mu:#5A5849;--gd:#7D6220;--sa:#F2EADF;--s2:#F5EDE1;--ha:#E6E3DC;--pl:#E7D7C1;--ln:#D9CDB8;',
    'background:#fff;border:1px solid var(--ha);color:var(--ik);font:17px/1.55 "EB Garamond",Georgia,serif;margin:0 0 20px}',
    R + ' *{box-sizing:border-box}',
    R + ' a{color:inherit;text-decoration:none !important}',
    R + ' .cm-hd{padding:64px 46px 44px}',
    R + ' .cm-t1{font:600 64px/1.02 "Cormorant Garamond",Georgia,serif;color:var(--nv);letter-spacing:-.01em}',
    R + ' .cm-rule{width:64px;height:3px;background:var(--pl);margin:22px 0}',
    R + ' .cm-lede{font-size:20px;line-height:1.55;color:#3d3d38;max-width:640px;margin:0}',
    R + ' .cm-featwrap{border-top:1px solid var(--ha);padding:36px 46px}',
    R + ' .cm-feat{margin:0;background:var(--s2);border-left:3px solid var(--gd);padding:18px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px}',
    R + ' .cm-feat .cm-ft{font:600 24px/1.15 "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    R + ' .cm-feat p{margin:4px 0 0;font-size:17px;color:#3d3d38}',
    R + ' .cm-feat .cm-go{white-space:nowrap;margin-top:0}',
    R + ' section{border-top:1px solid var(--ha);padding:44px 46px}',
    R + ' .cm-h2{font:600 40px/1.1 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:0 0 24px}',
    R + ' .cm-h2.cm-mb{margin-bottom:20px}',
    R + ' .cm-sub{font-size:18px;color:var(--mu);margin:-18px 0 24px}',
    R + ' .cm-tg{display:inline-block;font:600 11px/1.5 Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--nv);background:var(--pl);padding:4px 10px 3px;align-self:flex-start}',
    R + ' .cm-tg.cm-alt{background:#EEF1F6}',
    R + ' .cm-tags{display:flex;flex-wrap:wrap;gap:8px}',
    R + ' .cm-lb{font:600 11px/1.3 Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gd);margin:14px 0 6px}',
    R + ' p{margin:0 0 14px}',
    R + ' .cm-qt{font-style:italic}',
    R + ' .cm-go{font:600 14px/1.2 Inter,system-ui,sans-serif;color:var(--gd) !important;margin-top:auto}',
    R + ' .cm-nm{display:block;font:600 27px/1.08 "Cormorant Garamond",Georgia,serif;color:var(--nv)}',
    R + ' .cm-mt{display:block;font:500 11.5px/1.5 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#666;margin-top:4px}',
    R + ' .cm-ci{width:78px;height:78px;border-radius:50%;object-fit:cover;border:2px solid var(--pl);background:var(--s2);flex:none;display:block}',
    R + ' .cm-ph0{display:block;background:var(--s2)}',
    /* Recently */
    R + ' .cm-big{display:grid;grid-template-columns:220px minmax(0,1fr);gap:36px;align-items:start;padding-bottom:32px;border-bottom:1px solid var(--ha);margin-bottom:28px}',
    R + ' .cm-bimg{width:100%;aspect-ratio:1/1;object-fit:cover;border:1px solid var(--sl,#CBBBA0);box-shadow:14px 14px 0 var(--s2);display:block}',
    R + ' .cm-bbody{display:flex;flex-direction:column}',
    R + ' .cm-bt{font:600 42px/1.06 "Cormorant Garamond",Georgia,serif;color:var(--nv) !important;margin:16px 0 0}',
    R + ' .cm-r2{width:100px;height:3px;background:var(--pl);margin:14px 0 6px}',
    R + ' .cm-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-bottom:18px}',
    R + ' .cm-three p{font-size:18px;line-height:1.4;margin:0}',
    R + ' .cm-hl{margin:0 0 18px;padding-left:18px;font-size:18px}',
    R + ' .cm-three-up{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}',
    R + ' .cm-hc{border:1px solid var(--ln);padding:20px;display:flex;flex-direction:column;background:#fff}',
    R + ' .cm-who{display:block;margin:14px 0 0}' , R + ' .cm-who .cm-nm{margin-top:12px}',
    R + ' .cm-hc p,' + R + ' .cm-nc p,' + R + ' .cm-gc p{font-size:18px;line-height:1.42}',
    /* New members */
    R + ' .cm-row{display:flex;gap:18px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory}',
    R + ' .cm-nc{flex:0 0 220px;scroll-snap-align:start;border:1px solid var(--ln);padding:20px;display:flex;flex-direction:column;background:#fff}',
    R + ' .cm-nc .cm-nm{margin-top:12px}',
    /* Stories */
    R + ' .cm-stories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}',
    R + ' .cm-st{border:1px solid var(--ln);display:flex;flex-direction:column;background:#fff}',
    R + ' .cm-simg{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:var(--s2)}',
    R + ' .cm-sb{padding:22px 24px 24px;display:flex;flex-direction:column;flex:1}',
    R + ' .cm-sn{font:600 34px/1.05 "Cormorant Garamond",Georgia,serif;color:var(--nv);margin:12px 0 10px}',
    R + ' .cm-st blockquote{margin:0 0 16px;padding-left:14px;border-left:3px solid var(--gd);font-style:italic;font-size:19px;line-height:1.45;color:#6b5720}',
    R + ' .cm-by{color:#555}',
    /* Grid */
    R + ' .cm-tabs{display:flex;flex-wrap:wrap;gap:6px 26px;margin:0 0 28px;padding:0 0 12px;border-bottom:1px solid var(--ln)}',
    R + ' .cm-tab{font:500 15px/1.2 Inter,system-ui,sans-serif;padding:4px 0;border:0;border-bottom:2px solid transparent;background:none;color:var(--mu);cursor:pointer}',
    R + ' .cm-tab:hover{color:var(--nv)}',
    R + ' .cm-tab.cm-on{color:var(--nv);border-bottom-color:var(--gd);font-weight:600}',
    R + ' .cm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}',
    R + ' .cm-gc{border:1px solid var(--ln);display:flex;flex-direction:column;background:#fff}',
    R + ' .cm-gp{display:block;aspect-ratio:4/3;overflow:hidden;background:var(--s2);border-bottom:1px solid var(--ln)}',
    R + ' .cm-gi{width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block}',
    R + ' .cm-gb{padding:16px 18px 20px;display:flex;flex-direction:column;flex:1}',
    R + ' .cm-gb .cm-nm{margin-top:10px}',
    R + ' .cm-foot{border-top:1px solid var(--ha);padding:24px 46px 30px;font-size:18px;color:#555}',
    R + ' .cm-foot a{margin-left:8px;color:var(--gd) !important}',
    /* North Star dress: the framed masthead and star eyebrow used on North Star Home */
    R + ' .cm-nsbox{border:1.5px solid var(--nv);border-top:5px solid var(--gd);padding:34px 36px 32px}',
    R + ' .cm-ey{display:flex;align-items:center;gap:12px;font:600 15px/1.2 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--nv)}',
    R + ' .cm-ey svg{width:18px;height:18px;flex:none}',
    R + ' .cm-rule.cm-gold{background:var(--gd);width:72px;margin:20px 0 18px}',
    R + '.cm-ns .cm-hd{padding:40px 38px 40px}',
    R + '.cm-ns .cm-lede{font-size:21px;color:var(--ik)}',
    R + '.cm-ns .cm-t1{margin-bottom:14px}',
    '@media (max-width:767px){',
    R + '.cm-ns .cm-hd{padding:22px 14px}' + R + ' .cm-nsbox{padding:24px 18px}' + R + ' .cm-ey{font-size:12px;letter-spacing:.14em}',
    R + ' .cm-hd{padding:40px 18px 28px}' + R + ' .cm-featwrap{padding:26px 18px}' + R + ' section{padding:34px 18px}' + R + ' .cm-foot{padding:22px 18px}',
    R + ' .cm-t1{font-size:46px}' + R + ' .cm-h2{font-size:32px}' + R + ' .cm-bt{font-size:34px}',
    R + ' .cm-feat{flex-direction:column;align-items:flex-start;gap:10px}',
    R + ' .cm-big,' + R + ' .cm-three,' + R + ' .cm-three-up,' + R + ' .cm-stories,' + R + ' .cm-grid{grid-template-columns:minmax(0,1fr)}',
    R + ' .cm-bimg{max-width:240px}',
    '}'
  ].join('\n');

  function style() {
    if (document.getElementById('cst-comm-css')) return;
    var s = document.createElement('style');
    s.id = 'cst-comm-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* Community: in front of the space-header template's #nvx-space, which then
     falls under the hide rule. North Star Community has no template, so the
     root goes first in Circle's feed column instead. */
  function anchor(pg) {
    if (pg.nvx) {
      var n = document.getElementById('nvx-space');
      return n && n.parentElement ? n : null;
    }
    var col = document.querySelector('.react-page-space-show .flex.flex-col');
    return col && col.firstElementChild ? col.firstElementChild : null;
  }
  function keepOrder(pg) {
    var root = document.getElementById(pg.root), n = document.getElementById('nvx-space');
    if (root && n && root.parentElement && (root.contains(n) || n.nextElementSibling === root)) {
      root.parentElement.insertBefore(n, root.nextSibling);
    }
  }
  function build(pg) {
    var have = document.getElementById(pg.root);
    if (have) {
      if (pg.nvx) keepOrder(pg);
      else if (have.previousElementSibling) have.parentElement.insertBefore(have, have.parentElement.firstElementChild);
      return;
    }
    var host = anchor(pg);
    if (!host) return;
    style();
    var root = document.createElement('div');
    root.id = pg.root;
    root.className = 'cst-cm' + (pg.ns ? ' cm-ns' : '');
    root.setAttribute('data-cst-comm', '2.2.0');
    root.innerHTML = headHTML(pg);
    host.parentElement.insertBefore(root, host);
    if (pg.nvx) keepOrder(pg);
    Promise.all(pg.spaces.map(list)).then(function (rs) {
      if (!document.body.contains(root)) return;
      var all = [].concat.apply([], rs);
      if (!all.length) { root.remove(); document.body.setAttribute('data-cst-comm-off', pg.root); return; }
      render(root, all, pg);
    }).catch(function () { root.remove(); });
  }
  function teardown() {
    PAGES.forEach(function (pg) {
      var r = document.getElementById(pg.root), n = document.getElementById('nvx-space');
      if (r && n && r.contains(n) && r.parentElement) r.parentElement.insertBefore(n, r);
      if (r) r.remove();
    });
  }
  var last = null;
  function tick() {
    var p = location.pathname;
    if (p !== last) { last = p; teardown(); }
    var pg = page();
    if (pg && document.body.getAttribute('data-cst-comm-off') !== pg.root) build(pg);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 500);
  window.addEventListener('popstate', tick);
})();

/* Redesign preview loader (31 Dec 2026). Admins and moderators only.
   Turn on in your own browser with ?cst-v2=on on any portal page; off with ?cst-v2=off.
   Loads home-v2.js; members are never affected. */
(function () {
  'use strict';
  try {
    var q = location.search;
    if (/[?&]cst-v2=on\b/.test(q)) localStorage.setItem('cst-v2', '1');
    if (/[?&]cst-v2=off\b/.test(q)) localStorage.removeItem('cst-v2');
    if (localStorage.getItem('cst-v2') !== '1') return;
  } catch (e) { return; }
  var t0 = Date.now();
  (function go() {
    var u = window.circleUser;
    if (!u) { if (Date.now() - t0 < 6000) setTimeout(go, 150); return; }
    var staff = String(u.isAdmin) === 'true' || String(u.isModerator) === 'true';
    if (!staff || document.getElementById('cst-v2-js')) return;
    var s = document.createElement('script');
    s.id = 'cst-v2-js';
    s.src = 'https://joinconstellations.github.io/constellations-portal/home-v2.js?v=' + Date.now();
    document.head.appendChild(s);
  })();
})();
