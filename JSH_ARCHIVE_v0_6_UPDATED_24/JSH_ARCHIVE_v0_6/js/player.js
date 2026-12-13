/* Reproductores J.SH ARCHIVE — un estilo por lanzamiento. Ver js/audio.js para cargar audio. */
(() => {
  const mount = document.getElementById('jsh-player');
  if (!mount) return;
  const id = mount.dataset.id;
  const R = document.body.dataset.root || '';
  const D = (window.JSH || []).find(p => p.id === id) || { t: id, ty: '' };
  const CFG = (window.JSH_AUDIO || {})[id] || {};
  const pad = n => String(n).padStart(2, '0');
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---- pistas ----
  let raw = CFG.tracks || D.tr || (D.ty === 'Sencillo' ? [D.t] : []);
  const tracks = raw.map((x, i) => {
    const o = typeof x === 'string' ? { t: x } : x;
    return { t: o.t, src: R + (o.src || `assets/audio/${id}/${pad(i + 1)}.mp3`) };
  });


  // ---- enlaces de plataformas (Spotify, YouTube, SoundCloud, Bandcamp, Apple Music) ----
  const platform = u => /spotify/.test(u) ? 'Spotify' : /youtu/.test(u) ? 'YouTube' : /soundcloud/.test(u) ? 'SoundCloud' : /bandcamp/.test(u) ? 'Bandcamp' : /apple/.test(u) ? 'Apple Music' : /amazon/.test(u) ? 'Amazon Music' : /deezer/.test(u) ? 'Deezer' : 'Escuchar';
  const toEmbed = raw => {
    let u = String(raw).trim(), m;
    if ((m = u.match(/<iframe[^>]+src=["']([^"']+)["']/i))) u = m[1];
    if ((m = u.match(/open\.spotify\.com\/(?:embed\/)?(?:intl-[a-z]+\/)?(album|track|playlist|episode|show|artist)\/([A-Za-z0-9]+)/)))
      return { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, h: m[1] === 'track' || m[1] === 'episode' ? 152 : 352, u };
    if ((m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/)))
      return { src: `https://www.youtube.com/embed/${m[1]}`, h: 315, u };
    if ((m = u.match(/youtube\.com\/playlist\?(?:.*&)?list=([\w-]+)/)))
      return { src: `https://www.youtube.com/embed/videoseries?list=${m[1]}`, h: 315, u };
    if (/^https?:\/\/(www\.)?soundcloud\.com\//.test(u))
      return { src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(u)}&color=%23ff5500&auto_play=false&show_teaser=false`, h: /\/sets\//.test(u) ? 380 : 166, u };
    if (/w\.soundcloud\.com\/player/.test(u)) return { src: u, h: 300, u };
    if (/bandcamp\.com\/EmbeddedPlayer/.test(u)) return { src: u, h: /size=small/.test(u) ? 42 : /size=large/.test(u) && !/tracklist=false/.test(u) ? 470 : 120, u };
    if (/music\.apple\.com/.test(u)) return { src: u.replace('//music.apple.com', '//embed.music.apple.com'), h: 450, u };
    return { src: null, u };
  };
  const own = [].concat(CFG.link || CFG.embed || []).filter(Boolean);
  const links = (own.length ? own : [].concat(window.JSH_DEFAULT || [])).filter(Boolean).map(toEmbed);
  const emb = links.find(l => l.src);
  const extra = own.length ? [].concat(window.JSH_DEFAULT || []).filter(Boolean).map(toEmbed) : [];
  const seen = new Set();
  const others = links.filter(l => l !== emb && /^https?:/.test(l.u)).concat(extra.filter(l => !links.some(k => k.u === l.u))).filter(l => { const n = platform(l.u); if (seen.has(n)) return false; seen.add(n); return true; });

  // ---- estilos ----
  const THEMES = {
    'morir-morden-v5': ['crt', 'VHS // MORIR. MORDEN'],
    'morir-morden-demos': ['tape', 'CINTA DE DEMOS'],
    'alfalfa-loves-me-i-hate-everybody-v5': ['hearts', '♥ ALFALFA PLAYER ♥'],
    'california-nuevo-dia-vol-1': ['rancia', '★ ¡¡ESCUCHA CALIFORNIA!! ★'],
    'sad-ep-2026': ['glitch', 'señal'],
    'juan-is-dead': ['doodle', '✶ play me ✶'],
    'sorry-agam-demos': ['sorry', "'sorry'"]
  };
  const [theme, label] = THEMES[id] || ['amp', D.t];

  const DECO = {
    crt: '<div class="crt"><i class="rec"></i><span class="tc">0:00</span><div class="eq">' + '<i></i>'.repeat(12) + '</div></div>',
    tape: '<div class="cas"><div class="lbl"><b class="jp-title">—</b><small>DEMO · J.SH</small></div><div class="tw"><i class="reel"></i><i class="reel"></i></div></div>',
    amp: '<div class="lcd"><span class="tc">00:00</span><div class="eq">' + '<i></i>'.repeat(16) + '</div><div class="mq"><span class="jp-title">—</span></div></div>',
    hearts: '<div class="hp">' + '<i></i>'.repeat(5) + '</div>',
    rancia: '<div class="rn"><div class="mq"><span class="jp-title">—</span></div><div class="cnt">REPRODUCCIONES: <b>000000</b></div></div>',
    glitch: '<div class="gl"><span class="g" data-t="—">—</span></div>',
    dust: '<div class="ds">' + '<i></i>'.repeat(40) + '</div>',
    doodle: '<div class="cdd"><i class="disc"></i><span>✶</span></div>',
    sorry: '<div class="orb"><i></i></div>'
  };

  const root = document.createElement('section');
  root.className = 'jp jp-' + theme;
  root.innerHTML = `
    <div class="jp-head"><span class="jp-label">${esc(label)}</span><span class="jp-state">STOP</span></div>
    <div class="jp-main">
      <div class="jp-deco">${DECO[theme]}</div>
      <div class="jp-ui">
        <div class="jp-now"><b class="jp-title jp-main-title">${tracks.length ? '—' : esc(D.t)}</b><span class="jp-sub">${esc(D.t)}</span></div>
        <div class="jp-seek"><span class="jp-t">0:00</span><input class="jp-bar" type="range" min="0" max="1000" value="0" aria-label="Posición"><span class="jp-d">0:00</span></div>
        <div class="jp-ctl">
          <button class="pv" aria-label="Anterior">⏮</button>
          <button class="pp" aria-label="Reproducir / pausa">▶</button>
          <button class="nx" aria-label="Siguiente">⏭</button>
          <label class="vol">🔊<input class="jp-vol" type="range" min="0" max="100" value="80" aria-label="Volumen"></label>
        </div>
      </div>
    </div>
    <ol class="jp-list">${tracks.map((t, i) => `<li><button data-i="${i}"><i>${pad(i + 1)}</i><span>${esc(t.t)}</span></button></li>`).join('')}</ol>
    <p class="jp-msg"></p>
    ${emb ? `<iframe class="jp-embed" src="${esc(emb.src)}" loading="lazy" allow="autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture" allowfullscreen height="${emb.h}"></iframe>` : ''}
    ${(emb ? others : links).length ? `<p class="jp-also">${emb ? 'También en: ' : 'Escuchar en: '}${(emb ? others : links).map(l => `<a href="${esc(l.u)}" target="_blank" rel="noopener">${platform(l.u)} ↗</a>`).join(' · ')}</p>` : ''}
  `;
  mount.replaceWith(root);

  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const au = new Audio(); au.preload = 'none'; au.volume = .8;
  let cur = 0, plays = 0;
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + pad(Math.floor(s % 60)) : '0:00';
  const msg = t => $('.jp-msg').textContent = t || '';
  const setTitle = t => { $$('.jp-title').forEach(e => e.textContent = t); const g = $('.g'); if (g) { g.textContent = t; g.dataset.t = t; } };

  if (emb) { root.classList.add('embed'); $('.jp-state').textContent = platform(emb.u).toUpperCase(); $$('.jp-ctl button, .jp-bar').forEach(b => b.disabled = true); }
  if (!tracks.length) {
    root.classList.add('empty');
    if (!emb && !links.length) msg('Aún no hay canciones cargadas para este lanzamiento. Agrega los MP3 en assets/audio/' + id + '/ y lístalos en js/audio.js.');
    $$('.jp-ctl button, .jp-bar').forEach(b => b.disabled = true);
  }

  const load = (i, play) => {
    if (!tracks.length) return;
    cur = (i + tracks.length) % tracks.length;
    const t = tracks[cur];
    au.src = t.src; setTitle(t.t); msg('');
    $$('.jp-list li').forEach((li, k) => li.classList.toggle('on', k === cur));
    $('.jp-bar').value = 0; $('.jp-t').textContent = '0:00'; $('.jp-d').textContent = '0:00';
    paint(0);
    if (play) au.play().catch(() => {});
  };
  const paint = p => {
    const tc = $('.tc'); if (tc) tc.textContent = fmt(au.currentTime);
    const h = $$('.hp i'); h.forEach((e, k) => e.style.setProperty('--f', Math.max(0, Math.min(1, p * h.length - k))));
    const d = $$('.ds i'); d.forEach((e, k) => e.classList.toggle('gone', k / d.length < p));
    root.style.setProperty('--p', p);
  };

  $('.pp').onclick = () => { if (!au.src) load(cur, true); else au.paused ? au.play().catch(() => {}) : au.pause(); };
  $('.nx').onclick = () => load(cur + 1, true);
  $('.pv').onclick = () => au.currentTime > 3 ? (au.currentTime = 0) : load(cur - 1, true);
  $$('.jp-list button').forEach(b => b.onclick = () => load(+b.dataset.i, true));
  $('.jp-vol').oninput = e => au.volume = e.target.value / 100;
  $('.jp-bar').oninput = e => { if (au.duration) au.currentTime = au.duration * e.target.value / 1000; };
  au.onplay = () => { root.classList.add('playing'); $('.pp').textContent = '❚❚'; $('.jp-state').textContent = 'PLAY'; plays++; const c = $('.cnt b'); if (c) c.textContent = String(plays).padStart(6, '0'); };
  au.onpause = () => { root.classList.remove('playing'); $('.pp').textContent = '▶'; $('.jp-state').textContent = 'PAUSA'; };
  au.onended = () => { if (cur < tracks.length - 1) load(cur + 1, true); else { root.classList.remove('playing'); $('.pp').textContent = '▶'; $('.jp-state').textContent = 'FIN'; } };
  au.ontimeupdate = () => { const p = au.duration ? au.currentTime / au.duration : 0; $('.jp-bar').value = p * 1000; $('.jp-t').textContent = fmt(au.currentTime); paint(p); };
  au.onloadedmetadata = () => $('.jp-d').textContent = fmt(au.duration);
  au.onerror = () => { root.classList.remove('playing'); $('.pp').textContent = '▶'; $('.jp-state').textContent = 'SIN AUDIO'; msg('No se encontró el audio: ' + tracks[cur].src.replace(R, '') + ' — copia el archivo en esa ruta para escucharlo.'); };

  if (tracks.length) { setTitle(tracks[0].t); $$('.jp-list li')[0].classList.add('on'); }

})();
