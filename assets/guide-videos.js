/* guide-videos.js — the video buttons of the Arabic guide: the same file in the extension
 * (guide-slides.html) and on the public guide (tools/guide-site-build.js → assets/).
 * v1.0.49: in the extension the videos are NOT packaged (61 MB): a button opens the public
 * guide's copy in a new tab, on the reader's click only — nothing is loaded from the network before it.
 * v1.0.52: TOURS, the narrated 16:9 videos for the computer: one that shows everything and a
 * detailed one per category — on the cover, on the category slides and first in videos.html.
 * Each has a 9:16 copy for the phone, videos/<key>-v.mp4: a narrow screen plays that one.
 * The short Arabic explainer videos (~/syf-tools-videos, 1080×1920, about 20 s, narrated since v1.0.54):
 *   - a «▶ شاهد الفيديو» button on every tool slide a video covers, and on its category slide;
 *   - a «🎬 الفيديوهات» link in the top bar to videos.html (the gallery).
 * Slides are found by data-sid (guide-slides.js).
 * Everything is written with textContent — no innerHTML.
 * @author Saad Fadaly <https://www.linkedin.com/in/saadfadaly/> */
(function () {
  'use strict';
  var EXT = /extension:$/.test(location.protocol), SITE = EXT ? 'https://profjava.github.io/syf-guide/' : '';
  /* key = videos/<key>.mp4 · tools = guide tool ids · cats = extra category slides */
  var VIDEOS = [
    { key: 'islam30', t: 'الأدوات الإسلامية', d: '20.9', tools: ['quran', 'qradio', 'prayer', 'athkar', 'wird', 'hifz', 'kids', 'occasions', 'hijri'] },
    { key: 'calc30', t: 'الحاسبات', d: '19.8', tools: ['calc', 'finance', 'money', 'tax', 'units', 'currency'] },
    { key: 'notes30', t: 'الملاحظات والنصوص', d: '20.1', tools: ['notes', 'clipboard', 'textdiff', 'counter', 'translate', 'voice', 'sam-ai'] },
    { key: 'docs30', t: 'Word وإكسيل وPowerPoint', d: '21.1', tools: ['docedit', 'sheetview', 'slidesedit'] },
    { key: 'office30', t: 'أدوات المستندات', d: '19.6', tools: ['mailwriter', 'mdview', 'ziptool', 'ocr', 'whiteboard', 'phones'] },
    { key: 'pdf30', t: 'أدوات PDF', d: '21.0', tools: ['pdfcompress'] },
    { key: 'time30', t: 'الوقت والتقويم', d: '19.4', tools: ['calendar', 'alerts', 'timer', 'datediff', 'worldclock'] },
    { key: 'clock30', t: 'ساعة الشريط', d: '18.2', tools: [], cats: ['time'] },
    { key: 'media30', t: 'الصور والفيديو', d: '19.4', tools: ['studio', 'capbar', 'screenrec', 'videoedit'] },
    { key: 'qr30', t: 'QR وباركود', d: '20.9', tools: ['qr'] },
    { key: 'browse30', t: 'أدوات التصفّح', d: '18.0', tools: ['wachat', 'formfill', 'siteviewer', 'sitecheck'] },
    { key: 'hover30', t: 'أزرار النسخ عند التمرير', d: '20.2', tools: ['hoveract'] },
    { key: 'shield30', t: 'الحماية والسرعة', d: '18.5', tools: ['adblock', 'speedup', 'cookiemgr', 'passwords', 'speed'] },
    { key: 'privacy30', t: 'خصوصية المحادثات', d: '21.2', tools: ['chatprivacy', 'wablur', 'msopen', 'msblur', 'igblur', 'tgopen', 'tgblur'] },
    { key: 'dev30', t: 'أدوات المطوّرين', d: '21.8', tools: ['devformat', 'codemin', 'devnet', 'devlogs', 'devfake', 'devregex', 'devencode', 'devcolor', 'devinspect'] },
    { key: 'github30', t: 'شريط GitHub', d: '18.8', tools: ['ghbar'] },
    { key: 'identity30', t: 'الهوية الإسلامية', d: '19.7', tools: ['prayer', 'athkar'] },
    { key: 'salawat30', t: 'الصلاة على النبي ﷺ', d: '19.1', tools: ['salawat'] },
    { key: 'write30', t: 'اكتب أسرع: المفكّرة واللاصقة', d: '20.4', tools: ['notepad', 'sticky', 'kbswap'] },
    { key: 'read30', t: 'الصفحة كما تريدها', d: '17.6', tools: ['display', 'watch', 'sessions', 'ctxmenu', 'devviewport'] },
    { key: 'rail30', t: 'الشريط بين يديك', d: '18.2', tools: ['appmode', 'railtoggle', 'closeall', 'edgepeek'] },
    { key: 'youtube30', t: 'يوتيوب+ والحالات', d: '18.6', tools: ['ytplus', 'status'] },
    { key: 'links30', t: 'مواقعك بنقرة', d: '18.1', tools: ['lnk-custom', 'waweb', 'lnk-gmail', 'lnk-outlook', 'lnk-teams', 'lnk-facebook', 'lnk-youtube', 'lnk-drive', 'lnk-calendar', 'lnk-telegram', 'lnk-linkedin', 'lnk-x', 'lnk-google'] },
    { key: 'ai30', t: 'الذكاء الاصطناعي', d: '19.8', tools: ['lnk-claude', 'lnk-gemini', 'lnk-chatgpt', 'lnk-higgsfield', 'lnk-kimi', 'lnk-deepseek', 'lnk-perplexity', 'lnk-copilot', 'lnk-grok', 'lnk-qwen', 'lnk-mistral', 'lnk-notebooklm', 'mdclip'] },
    { key: 'gaze30', t: 'غضّ البصر', d: '18.3', tools: ['gazeblur'] }
  ];
  /* narrated, 1920×1080 (and 1080×1920 as <key>-v) · m = length · at = the slides that carry its button ·
   * marks = [second, chapter] of the combined video. Lengths and marks are printed by
   * syf-tools-videos/scripts/tour-list.cjs. */
  var TOURS = [
    /* TOURS:START */
    { key: 'tour-all', t: 'SYF Tools كاملة في فيديو واحد', m: '7:40', at: ['cover'],
      marks: [[0, 'المقدّمة'], [21.6, 'الشريط والإعدادات'], [63.5, 'الأدوات الإسلامية'], [124.6, 'الحاسبات'], [168.1, 'الملاحظات والنصوص'], [206.9, 'المستندات'], [249.8, 'الوقت والمواعيد'], [277.3, 'الصور والفيديو'], [313.8, 'أدوات التصفّح والروابط'], [352.5, 'الحماية والسرعة'], [388.4, 'للمطوّرين'], [421.9, 'الذكاء الاصطناعي'], [443.5, 'الختام']] },
    { key: 'tour-rail', t: 'الشريط والإعدادات', m: '0:56', at: ['settings'] },
    { key: 'tour-islam', t: 'الأدوات الإسلامية', m: '1:16', at: ['cat-islam'] },
    { key: 'tour-calc', t: 'الحاسبات', m: '0:59', at: ['cat-calc'] },
    { key: 'tour-note', t: 'الملاحظات والنصوص', m: '0:47', at: ['cat-note'] },
    { key: 'tour-docs', t: 'المستندات', m: '1:04', at: ['cat-docs'] },
    { key: 'tour-time', t: 'الوقت والمواعيد', m: '0:43', at: ['cat-time'] },
    { key: 'tour-media', t: 'الصور والفيديو', m: '0:45', at: ['cat-media'] },
    { key: 'tour-util', t: 'أدوات التصفّح والروابط', m: '0:55', at: ['cat-util','cat-links'] },
    { key: 'tour-shield', t: 'الحماية والسرعة', m: '0:45', at: ['cat-shield'] },
    { key: 'tour-dev', t: 'للمطوّرين', m: '0:48', at: ['cat-dev'] },
    { key: 'tour-ai', t: 'الذكاء الاصطناعي', m: '0:30', at: ['cat-ai'] }
    /* TOURS:END */
  ];
  window.SYF_GUIDE_VIDEOS = VIDEOS; window.SYF_GUIDE_TOURS = TOURS; /* videos.html reads the same lists */
  if (document.documentElement.dataset.page === 'videos') return;

  var css = document.createElement('style');
  css.textContent =
    '.gv-row{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}.gv-mid{justify-content:center}' +
    '.gv-btn{font:inherit;font-size:14px;display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;' +
    'border:1px solid var(--acc,#457364);background:var(--card,#fff);color:var(--acc,#457364);cursor:pointer}' +
    '.gv-btn:hover{background:var(--acc,#457364);color:#fff}' +
    '.gv-dlg{border:0;padding:0;border-radius:16px;background:#000;max-width:min(420px,92vw);width:100%;overflow:hidden}' +
    '.gv-dlg::backdrop{background:rgba(10,15,20,.7)}' +
    '.gv-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#16202a;color:#fff;font-size:14px}' +
    '.gv-bar button{font:inherit;font-size:13px;border:1px solid rgba(255,255,255,.4);background:transparent;color:#fff;border-radius:8px;padding:4px 10px;cursor:pointer}' +
    '.gv-dlg video{display:block;width:100%;max-height:80vh;aspect-ratio:9/16;background:#000}' +
    '.gv-dlg.gv-wide{max-width:min(1100px,94vw)}.gv-dlg.gv-wide video{aspect-ratio:16/9}' +
    '.gv-voice{background:var(--acc,#457364);color:#fff}';
  document.head.appendChild(css);

  var dlg = document.createElement('dialog'); dlg.className = 'gv-dlg'; dlg.setAttribute('aria-label', 'فيديو');
  var bar = document.createElement('div'); bar.className = 'gv-bar';
  var ttl = document.createElement('span');
  var cls = document.createElement('button'); cls.type = 'button'; cls.textContent = 'إغلاق';
  bar.appendChild(ttl); bar.appendChild(cls); dlg.appendChild(bar);
  var vid = document.createElement('video'); vid.controls = true; vid.playsInline = true; vid.preload = 'none';
  dlg.appendChild(vid);
  function stop() { vid.pause(); if (dlg.open) dlg.close(); }
  cls.addEventListener('click', stop);
  dlg.addEventListener('close', function () { vid.pause(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) stop(); });
  /* the deck turns slides with the arrow keys — keep them for the player while it is open */
  dlg.addEventListener('keydown', function (e) { e.stopPropagation(); });
  function len(v) { return v.m || v.d + ' ث'; }
  function play(v) {
    var phone = !!v.m && window.matchMedia('(max-width:700px)').matches, file = v.key + (phone ? '-v' : '') + '.mp4';
    if (EXT) { window.open(SITE + 'videos/' + file, '_blank', 'noopener'); return; }
    ttl.textContent = v.t + ' · ' + len(v);
    dlg.classList.toggle('gv-wide', !!v.m && !phone);
    vid.src = 'videos/' + file;
    if (!dlg.parentNode) document.body.appendChild(dlg);
    dlg.showModal();
    var p = vid.play(); if (p && p.catch) p.catch(function () { /* autoplay refused: the player's own ▶ is there */ });
  }
  function btn(v, label) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'gv-btn' + (v.m ? ' gv-voice' : '');
    b.textContent = '▶ ' + (label || 'شاهد الفيديو بالصوت') + ' (' + len(v) + ')';
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); play(v); });
    return b;
  }
  /* right under `after` (the tool's description / the category's tool count), where it is seen first */
  function row(after, list, named) {
    if (!after || !list.length) return;
    var r = document.createElement('div'); r.className = 'gv-row' + (named ? ' gv-mid' : '');
    list.forEach(function (v) { r.appendChild(btn(v, v.m ? (v.marks ? 'شاهد كل شيء بالصوت' : 'شرح مفصّل بالصوت') : named ? 'فيديو: ' + v.t : null)); });
    after.parentNode.insertBefore(r, after.nextSibling);
  }

  function mount() {
    var stage = document.getElementById('s-stage');
    if (!stage || !stage.querySelector('[data-sid]')) return false;
    var catOf = {};
    (window.SYF_GUIDE || []).forEach(function (t) { catOf[t.id] = t.cat; });
    var byTool = {}, byCat = {};
    VIDEOS.forEach(function (v) {
      v.tools.forEach(function (id) {
        (byTool[id] = byTool[id] || []).push(v);
        var c = catOf[id];
        if (c && (byCat[c] = byCat[c] || []).indexOf(v) < 0) byCat[c].push(v);
      });
      (v.cats || []).forEach(function (c) { if ((byCat[c] = byCat[c] || []).indexOf(v) < 0) byCat[c].push(v); });
    });
    Object.keys(byTool).forEach(function (id) {
      var s = stage.querySelector('[data-sid="tool-' + id + '"]');
      row(s && s.querySelector('.s-text .s-what'), byTool[id], false);
    });
    TOURS.forEach(function (v) {
      v.at.forEach(function (sid) {
        var c = /^cat-(.+)$/.exec(sid), s;
        if (c) { (byCat[c[1]] = byCat[c[1]] || []).unshift(v); return; }
        s = stage.querySelector('[data-sid="' + sid + '"]');
        row(s && s.querySelector('.s-go, .s-sub'), [v], true);
      });
    });
    Object.keys(byCat).forEach(function (c) {
      var s = stage.querySelector('[data-sid="cat-' + c + '"]');
      row(s && s.querySelector('.s-in .s-sub'), byCat[c], true);
    });
    var top = document.querySelector('.s-top');
    if (top) {
      var a = document.createElement('a'); a.href = SITE + 'videos.html'; if (EXT) { a.target = '_blank'; a.rel = 'noopener'; } a.textContent = '🎬 الفيديوهات';
      var en = top.querySelector('a[hreflang="en"]');
      top.insertBefore(a, en || null);
    }
    return true;
  }
  var tries = 0;
  (function wait() { if (!mount() && ++tries < 60) setTimeout(wait, 100); }());
}());
