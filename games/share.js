// Sharing, the same everywhere on the site (user 2026-12-18: one logic, not a pile of features). Whatever is shared, a
// stream, a picked moment, a song or a result of a mini game, is three things: a picture, words, a link. One card shows
// all three as they will go out, with the ways to pass them on:
//   on a phone      the phone's own share sheet (and, for a game result, the standing picture for Instagram's stories)
//   on a computer   copy the link, copy the words, save the picture, the posting pages of X and Threads
// X and Threads take words and a link from a web page, never a picture (their posting addresses have no field for one).
// For a stream, a moment or a song the link's own page carries the picture, so a post shows it by itself. A game result
// is different for every player, so no page can carry it: its picture is sent by the share sheet or saved and attached.
//
//   RuriShare.panel({ ja, img, text, url, more, file, name, story, sname, attach })
//     img     address of the picture to show (img2: another when that one is missing)
//     text / url   the words and the link (shown, and sent as they are)
//     more    a last line after the link              file         the picture as a Blob (it can then be saved)
//     story   a standing picture as a Blob, for Instagram's stories
//     attach  true: the link's page has no picture of this, so the picture itself goes with the share sheet
//   RuriShare.open({ ja, game, kicker, big, small, shot, url, text, file })   a game result: draws both pictures, then panel()
//   RuriShare.isOpen()   true while the card is up: the games take no key, pad or tap then
(function () {
  const FONT = '"Noto Sans TC", "Noto Sans CJK TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif';
  const FONT_JA = '"Noto Sans JP", "Noto Sans CJK JP", "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif';
  let box = null, newest = null;
  // the icons: X, Threads and Instagram are their marks (Simple Icons, CC0), the others plain line drawings
  const IC = { x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", threads: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z", instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    link: 'M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5',
    copy: 'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM16 5V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1',
    share: 'M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7' };
  // her newest song (the site's originals.json), for a line on a game's picture and in its words
  const song = () => newest || (newest = fetch('/data/originals.json').then((r) => r.json())
    .then((a) => a.filter((o) => o.y).sort((x, y) => (y.d || '').localeCompare(x.d || ''))[0] || null).catch(() => null));

  function sky(g, W, H, n, seed) {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2a2f78'); bg.addColorStop(1, '#141842');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;     // the same stars every time
    for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.15 + rnd() * 0.6).toFixed(2) + ')'; const r = (rnd() < 0.9 ? 1.5 : 3) * W / 1200; g.fillRect(rnd() * W, rnd() * H, r, r); }
  }
  function frame(g, shot, x, y, w, h, r) {
    g.fillStyle = '#c2adff'; round(g, x - r / 2.5, y - r / 2.5, w + r / 1.25, h + r / 1.25, r * 1.3); g.fill();
    // the runner's canvas is see-through (the page's sky behind it): the dark of its box first
    g.save(); round(g, x, y, w, h, r); g.clip(); g.fillStyle = '#161a44'; g.fillRect(x, y, w, h); g.imageSmoothingEnabled = false; g.drawImage(shot, x, y, w, h); g.restore();
  }
  const songLine = (o, s) => (o.ja ? '♪ 星ノ海琉璃の新曲〈' : '♪ 星ノ海琉璃的新歌〈') + s.t + '〉MV';
  // a game result lying down (1200 x 630, the size link previews use)
  function draw(o, s) {
    const c = document.createElement('canvas'); c.width = 1200; c.height = 630;
    const g = c.getContext('2d'), F = o.ja ? FONT_JA : FONT;
    sky(g, 1200, 630, 140, 7);
    g.font = '700 26px ' + F; const kw = g.measureText(o.kicker).width;
    g.fillStyle = '#c2adff'; round(g, 60, 44, kw + 36, 44, 22); g.fill();
    g.fillStyle = '#170f38'; g.fillText(o.kicker, 78, 75);
    g.fillStyle = '#fff'; g.font = '800 58px ' + F; g.fillText(o.game, 60, 150);
    if (o.shot) { const sc = Math.min(560 / o.shot.width, 300 / o.shot.height), w = Math.round(o.shot.width * sc), h = Math.round(o.shot.height * sc); frame(g, o.shot, 1140 - w, 44, w, h, 12); }
    g.fillStyle = '#ffe08a'; g.font = '800 84px ' + F; fit(g, o.big, 60, 425, 1080);
    g.fillStyle = '#d6d9ff'; g.font = '500 34px ' + F; fit(g, o.small || '', 62, 478, 1080);
    g.fillStyle = 'rgba(194,173,255,.35)'; g.fillRect(60, 512, 1080, 2);
    g.fillStyle = '#fff'; g.font = '700 28px ' + F; g.fillText('▶ ' + o.url.replace(/^https?:\/\//, ''), 60, 558);
    if (s) { g.fillStyle = '#c2adff'; g.font = '600 26px ' + F; g.fillText(songLine(o, s) + '　youtu.be/' + s.y, 60, 600); }
    return c;
  }
  // and standing (1080 x 1920) for Instagram's stories: what the story's own bars cover at the top and the bottom (about
  // 250 px each) is left to the sky
  function drawStory(o, s) {
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), F = o.ja ? FONT_JA : FONT;
    sky(g, W, H, 320, 11);
    g.font = '700 40px ' + F; const kw = g.measureText(o.kicker).width;
    g.fillStyle = '#c2adff'; round(g, 60, 290, kw + 56, 68, 34); g.fill();
    g.fillStyle = '#170f38'; g.fillText(o.kicker, 88, 338);
    g.fillStyle = '#fff'; g.font = '800 100px ' + F; fit(g, o.game, 60, 480, 960);
    let y = 560;
    if (o.shot) { const sc = Math.min(960 / o.shot.width, 560 / o.shot.height), w = Math.round(o.shot.width * sc), h = Math.round(o.shot.height * sc); frame(g, o.shot, (W - w) / 2, y, w, h, 18); y += h; }
    g.fillStyle = '#ffe08a'; g.font = '800 116px ' + F; fit(g, o.big, 60, y + 210, 960);
    g.fillStyle = '#d6d9ff'; g.font = '500 50px ' + F; fit(g, o.small || '', 64, y + 290, 960);
    g.fillStyle = 'rgba(194,173,255,.35)'; g.fillRect(60, 1480, 960, 3);
    g.fillStyle = '#fff'; g.font = '700 40px ' + F; fit(g, '▶ ' + o.url.replace(/^https?:\/\//, ''), 60, 1550, 960);
    if (s) { g.fillStyle = '#c2adff'; g.font = '600 38px ' + F; fit(g, songLine(o, s), 60, 1615, 960); fit(g, 'youtu.be/' + s.y, 60, 1665, 960); }
    return c;
  }
  function round(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function fit(g, t, x, y, w) { const m = g.measureText(t).width; if (m > w) { g.save(); g.translate(x, y); g.scale(w / m, 1); g.fillText(t, 0, 0); g.restore(); } else g.fillText(t, x, y); }

  function style() {
    if (document.getElementById('rshare-css')) return;
    const st = document.createElement('style'); st.id = 'rshare-css';
    st.textContent = '#rshare{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,10,36,.8);font-family:' + FONT + ';font-size:16px;line-height:1.5}' +
      '#rshare *{box-sizing:border-box}' +
      '#rshare .in{position:relative;width:min(440px,100%);max-height:100%;overflow:auto;padding:16px 20px 20px;border-radius:16px;background:#1e2450;border:1px solid #5a63c0;box-shadow:0 18px 50px rgba(0,0,0,.55);color:#f1f2ff;text-align:center}' +
      '#rshare h2{margin:0 0 12px;font-size:1.05rem;font-weight:700;color:#f1f2ff;line-height:34px}' +
      '#rshare .rs-pv{border-radius:12px;overflow:hidden;background:#141842;border:1px solid #39417c;text-align:left}' +
      '#rshare img{display:block;width:100%;height:auto;background:#141842;-webkit-touch-callout:default;user-select:auto;-webkit-user-select:auto}' +
      '#rshare .rs-lab{margin:16px 0 4px;text-align:left;font-size:.74rem;font-weight:700;letter-spacing:.06em;color:#8f96c9}' +
      '#rshare .rs-txt{margin:0;text-align:left;font-size:.88rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;color:#d6d9ff;user-select:text;-webkit-user-select:text}' +
      '#rshare .rs-dl{display:flex;justify-content:flex-end;gap:16px;margin-top:8px;font-size:.82rem}#rshare .rs-dl a{color:#c2adff;text-decoration:none}#rshare .rs-dl a:hover{text-decoration:underline}' +
      '#rshare .rs-acts{display:flex;flex-wrap:nowrap;justify-content:center;gap:6px;margin-top:20px;padding-top:18px;border-top:1px solid #39417c}' +
      '#rshare .rs-acts>*{flex:0 1 76px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;border:0;background:none;font:inherit;font-size:.74rem;line-height:1.3;color:#d6d9ff;cursor:pointer;text-decoration:none;white-space:nowrap}' +
      '#rshare .rs-acts i{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:#2f376f;color:#f1f2ff;transition:background .12s}' +
      '#rshare .rs-acts>*:hover i{background:#3d4690}#rshare .rs-acts .rs-go i{background:#c2adff;color:#170f38}#rshare .rs-acts .rs-go:hover i{background:#d4c5ff}' +
      '#rshare .rs-acts svg{width:22px;height:22px}' +
      '#rshare .rs-x{position:absolute;top:16px;right:16px;width:34px;height:34px;padding:0;border-radius:50%;background:rgba(255,255,255,.12);border:0;font:inherit;font-size:1rem;color:#f1f2ff;cursor:pointer}' +
      '#rshare p{margin:14px 0 0;font-size:.78rem;color:#a7addb}';
    document.head.appendChild(st);
  }
  // The clipboard: the browser's own where it has it (https only), else the old way through a hidden field
  function copy(s) {
    const old = () => { const ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0'; (box || document.body).appendChild(ta); ta.focus(); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok; };
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(s).then(() => true, () => old());
    return Promise.resolve(old());
  }
  const shut = () => { if (!box) return; (box.urls || []).forEach((u) => setTimeout(() => URL.revokeObjectURL(u), 1000)); box.remove(); box = null; };
  function wait(ja) {
    style();
    box = document.createElement('div'); box.id = 'rshare';
    box.innerHTML = '<div class="in"><p>' + (ja ? '画像を作成中…' : '產生圖片中…') + '</p></div>';
    document.body.appendChild(box);
    box.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target === box || e.target.closest('.rs-x')) return shut();
      const b = e.target.closest('[data-k]'), o = box.o; if (!b || !o) return;
      const k = b.dataset.k, lab = b.querySelector('span') || b, done = (m) => { const was = lab.textContent; lab.textContent = m; setTimeout(() => { lab.textContent = was; }, 1600); };
      if (k === 'share') navigator.share(o.sendPic ? { files: [o.file], text: o.words } : { text: o.text + (o.more ? '\n' + o.more : ''), url: o.url }).catch(() => {});
      if (k === 'story') navigator.share({ files: [o.sfile] }).catch(() => {});     // the picture alone: Instagram takes no words
      if (k === 'link' || k === 'copy') copy(k === 'link' ? o.url : o.words).then((ok) => done(ok ? (o.ja ? 'コピーしました' : '已複製') : (o.ja ? 'コピー不可' : '無法複製')));
    });
    // taps and presses inside the card are the card's, not the game's
    for (const ev of ['pointerdown', 'touchstart', 'mousedown']) box.addEventListener(ev, (e) => e.stopPropagation());
  }

  function panel(o) {
    if (!box) wait(o.ja);
    const T = (z, j) => (o.ja ? j : z), q = encodeURIComponent, words = o.text + '\n' + o.url + (o.more ? '\n' + o.more : '');
    const name = o.name || 'ruri.png', sname = o.sname || 'ruri-story.png';
    const mk = (b, n) => (b && typeof File === 'function' ? new File([b], n, { type: b.type || 'image/png' }) : null);
    const file = mk(o.file, name), sfile = mk(o.story, sname);
    const phone = !!navigator.share && matchMedia('(pointer: coarse)').matches;
    const canFiles = !!(phone && file && navigator.canShare && navigator.canShare({ files: [file] }));
    const furl = o.file ? URL.createObjectURL(o.file) : '', surl = o.story ? URL.createObjectURL(o.story) : '';
    const sendPic = !!o.attach && canFiles;              // the picture goes with the share sheet only when the link cannot show it
    box.urls = [furl, surl].filter(Boolean);
    box.o = { ja: o.ja, text: o.text, url: o.url, more: o.more, words, file, sfile, sendPic };
    // Laid out the way share cards usually are (user 2026-12-18: a line of words and then huge buttons read as a mess;
    // YouTube, Instagram and the phones' own sheets all do this): one preview of the post, the picture with the words
    // under it, then ONE row of round icons with a short name under each, the first one the main one. Saving the
    // picture belongs to the picture, as small links under the preview.
    const E = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const svg = (d, line) => '<svg viewBox="0 0 24 24" aria-hidden="true"' + (line ? ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' : ' fill="currentColor"') + '><path d="' + d + '"/></svg>';
    const item = (tag, attrs, icon, label, go) => '<' + tag + ' ' + attrs + (go ? ' class="rs-go"' : '') + '><i>' + icon + '</i><span>' + label + '</span></' + tag + '>';
    const post = (href) => 'target="_blank" rel="noopener" href="' + href + q(words) + '"';
    const items = [
      phone && item('button', 'type="button" data-k="share"', svg(IC.share, 1), T('分享', '共有'), 1),
      canFiles && sfile && item('button', 'type="button" data-k="story"', svg(IC.instagram), T('IG 限動', 'ストーリーズ')),
      item('button', 'type="button" data-k="link"', svg(IC.link, 1), T('複製連結', 'リンクをコピー'), !phone),
      item('button', 'type="button" data-k="copy"', svg(IC.copy, 1), T('複製文字', '文章をコピー')),
      item('a', post('https://x.com/intent/tweet?text='), svg(IC.x), 'X'),
      item('a', post('https://www.threads.com/intent/post?text='), svg(IC.threads), 'Threads')].filter(Boolean);
    const saves = [furl && '<a href="' + furl + '" download="' + name + '">' + T('下載圖片', '画像を保存') + '</a>',
      surl && !canFiles && '<a href="' + surl + '" download="' + sname + '">' + T('下載限動用直式圖', 'ストーリーズ用の縦長画像') + '</a>'].filter(Boolean);
    box.innerHTML = '<div class="in" role="dialog" aria-modal="true"><button type="button" class="rs-x" aria-label="' + T('關閉', '閉じる') + '">✕</button><h2>' + T('分享', '共有') + '</h2>' +
      // the picture alone in its frame, the words under it outside the frame and named (inside it they read as part
      // of the picture, user 2026-12-18)
      '<div class="rs-pv"><img alt="" src="' + (furl || o.img) + '"' + (o.img2 ? ' data-alt="' + o.img2 + '"' : '') + '></div>' +
      (saves.length ? '<div class="rs-dl">' + saves.join('') + '</div>' : '') +
      '<div class="rs-lab">' + T('分享文字', '共有する文章') + '</div><div class="rs-txt">' + E(words) + '</div>' +
      '<div class="rs-acts">' + items.join('') + '</div>' +
      (o.attach ? '<p>' + T('X、Threads 不會自動帶圖，請附上下載的圖片。', 'X・Threads には画像が付きません。保存した画像を添付してください。') + '</p>' : '') + '</div>';
    // a video without a large thumbnail answers with a small grey picture: the smaller thumbnail then
    const im = box.querySelector('img'); if (im.dataset.alt) im.addEventListener('load', () => { if (im.naturalWidth < 200 && im.dataset.alt) { const a2 = im.dataset.alt; delete im.dataset.alt; im.src = a2; } });
  }

  async function open(o) {
    if (box) return;
    wait(o.ja);                                 // the card comes up at once, the pictures follow (two PNGs take a moment)
    const s = await song();
    const blob = await new Promise((r) => draw(o, s).toBlob(r, 'image/png')), sblob = await new Promise((r) => drawStory(o, s).toBlob(r, 'image/png'));
    if (!box) return;                           // closed with Esc while it was being made
    panel({ ja: o.ja, text: o.text, url: o.url, attach: true, file: blob, story: sblob, name: 'ruri-' + (o.file || 'game') + '.png', sname: 'ruri-' + (o.file || 'game') + '-story.png',
      more: '' });   // the new song is on the picture only: a line of it in the words without its address says nothing (user 2026-12-18)
  }
  addEventListener('keydown', (e) => { if (!box) return; if (e.key === 'Escape') shut(); if (!e.target.closest || !e.target.closest('#rshare')) e.stopImmediatePropagation(); }, true);
  window.RuriShare = { open, panel, isOpen: () => !!box };
})();
