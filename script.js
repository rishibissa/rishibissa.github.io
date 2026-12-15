/* This file builds the page from content.js. You never need to edit it. */
{
  const S = window.SITE || {};
  const C = S.contact || {};
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = a => Array.isArray(a) ? a : [];
  const hide = id => { const el = $(id); if (el) el.closest('section').hidden = true; };

  // Image with a labelled placeholder until the photo file exists
  const img = (file, alt) => {
    const ph = `<div class="ph"><div><b>Add photo</b>${esc(file || 'photos/your-photo.jpg')}</div></div>`;
    if (!file) return ph;
    return `<img src="${esc(file)}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML=this.dataset.ph" data-ph='${ph.replace(/'/g,'&#39;')}'>`;
  };

  // Basics
  const name = S.name || 'Your Name';
  document.title = `${name} | ${list(S.roles).join(' and ')}`;
  $('brand').textContent = name;
  $('roles').textContent = list(S.roles).join(' · ');
  $('tagline').textContent = S.tagline || '';
  $('based').textContent = S.basedIn ? `Based in ${S.basedIn}` : '';
  $('footName').textContent = `© ${new Date().getFullYear()} by ${name}`;
  $('notice').hidden = !S.showSampleNotice;

  // Giant name: animate letter by letter
  let d = 0;
  $('name').innerHTML = name.split(' ').map(w =>
    `<span class="w">${[...w].map(ch => `<span class="ch" style="animation-delay:${(d++ * 0.04 + 0.15).toFixed(2)}s">${esc(ch)}</span>`).join('')}</span>`
  ).join('');
  ['tagline','based','heroCta'].forEach(id => $(id).classList.add('fade-in'));

  $('heroPhoto').innerHTML = img(S.heroPhoto, name);
  // Optional background video: a YouTube link or an .mp4 file. Starts muted
  // (browsers only allow silent autoplay); the Sound button turns audio on.
  if (S.heroVideo) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hero = document.querySelector('.hero');
    const yt = (String(S.heroVideo).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
    const btn = document.createElement('button');
    btn.className = 'vid-btn'; btn.hidden = true;
    btn.setAttribute('aria-pressed', 'false');
    const label = on => { btn.innerHTML = on ? '<span aria-hidden="true">♪</span> Sound on' : '<span aria-hidden="true">♪</span> Sound off'; btn.setAttribute('aria-pressed', on); };
    label(false);
    hero.appendChild(btn);
    let soundOn = false;
    if (yt) {
      const f = document.createElement('iframe');
      f.className = 'yt-bg'; f.title = 'Background video'; f.tabIndex = -1;
      f.allow = 'autoplay; encrypted-media';
      f.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=${calm ? 0 : 1}&mute=1&loop=1&playlist=${yt}&controls=0&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
      const cmd = (func, args = []) => f.contentWindow && f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
      f.onload = () => f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
      let shown = false;
      window.addEventListener('message', e => {
        let host = ''; try { host = new URL(e.origin).hostname; } catch {}
        if (shown || !/youtube(-nocookie)?\.com$/.test(host)) return;
        shown = true;   // the player answered, so it really loads here: fade it in
        setTimeout(() => { f.classList.add('on'); btn.hidden = false; }, 900);
      });
      $('heroPhoto').appendChild(f);
      btn.onclick = () => {
        soundOn = !soundOn;
        if (soundOn) { cmd('unMute'); cmd('setVolume', [100]); cmd('playVideo'); } else cmd('mute');
        label(soundOn);
      };
    } else {
      const v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, autoplay: !calm, preload: 'metadata' });
      v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      if (S.heroPhoto) v.poster = S.heroPhoto;
      v.src = S.heroVideo;
      v.addEventListener('playing', () => { v.classList.add('on'); btn.hidden = false; }, { once: true });
      v.onerror = () => v.remove();
      $('heroPhoto').appendChild(v);
      btn.onclick = () => { soundOn = !soundOn; v.muted = !soundOn; if (soundOn) v.play().catch(() => {}); label(soundOn); };
    }
  }
  $('heroCta').innerHTML =
    (S.showreel ? `<a class="btn primary" href="${esc(S.showreel)}" target="_blank" rel="noopener">▶ Watch showreel</a>` : `<a class="btn primary" href="#videos">▶ Watch my work</a>`) +
    `<a class="btn ghost" href="#contact">Book me</a>` +
    (S.resumeFile ? `<a class="btn ghost" href="${esc(S.resumeFile)}" target="_blank" rel="noopener">Résumé</a>` : '');

  // Ticker under the hero: roles, film credits and event cities
  const tick = [...list(S.roles), ...list(S.credits).filter(c => /release|award|festival|lead/i.test(c.note || '')).map(c => c.title), ...list(S.eventTypes).slice(0,4), S.basedIn].filter(Boolean);
  const strip = arr => { const h = arr.map(t => `<span>${esc(t)}</span>`).join(''); return h + h; };
  $('ticker').innerHTML = strip(tick.length ? tick : ['Actor','Emcee']);

  // About
  $('aboutText').innerHTML = list(S.about).map(p => `<p>${esc(p)}</p>`).join('');
  $('talents').innerHTML = list(S.talents).map(t => `<li>${esc(t)}</li>`).join('');
  $('profile').innerHTML = list(S.profile).map(([k,v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('languages').innerHTML = list(S.languages).map(t => `<li>${esc(t)}</li>`).join('');

  // Credits
  const credits = list(S.credits);
  const star = c => /release|award|festival|lead/i.test(c.note || '');
  $('credits').innerHTML = credits.map(c => `
    <div class="credit reveal${star(c) ? ' star' : ''}">
      <div class="yr">${esc(c.year)}</div>
      <div>
        <div class="t">${esc(c.title)}</div>
        <div class="m">as <b>${esc(c.role)}</b>${c.director ? ` · Dir. ${esc(c.director)}` : ''}${c.note ? ` · <span class="${star(c) ? 'rel' : ''}">${esc(c.note)}</span>` : ''}</div>
      </div>
      <div class="tag">${esc(c.type)}</div>
    </div>`).join('');

  // Training
  $('training').innerHTML = list(S.training).map(t => `
    <li class="reveal"><div class="yr">${esc(t.year)}</div><div class="c">${esc(t.course)}</div>
    <div class="s">${esc(t.school)}</div><div class="d">${esc(t.detail)}</div></li>`).join('');
  if (!credits.length && !list(S.training).length) hide('credits');

  // Photos + lightbox
  const photos = list(S.photos);
  $('photos').innerHTML = photos.map((p, i) => `
    <button class="photo reveal${i === 0 ? ' big' : ''}" data-i="${i}" aria-label="View ${esc(p.caption || 'photo')}">
      ${img(p.file, p.caption)}${p.caption ? `<span class="cap">${esc(p.caption)}</span>` : ''}
    </button>`).join('');
  if (!photos.length) hide('photos');
  let cur = 0;
  const lb = $('lightbox');
  const show = i => {
    cur = (i + photos.length) % photos.length;
    $('lbImg').src = photos[cur].file; $('lbImg').alt = photos[cur].caption || '';
    $('lbCap').textContent = photos[cur].caption || '';
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  $('photos').addEventListener('click', e => {
    const b = e.target.closest('.photo'); if (!b || b.querySelector('.ph')) return;
    show(+b.dataset.i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('lbClose').focus();
  });
  $('lbClose').onclick = close;
  $('lbPrev').onclick = () => show(cur - 1);
  $('lbNext').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, {passive:true});
  lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });

  // Videos: YouTube thumbnail, plays in place on tap
  const ytId = u => (String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
  const videos = list(S.videos);
  const kinds = ['All', ...new Set(videos.map(v => v.kind).filter(Boolean))];
  const drawVideos = k => {
    $('videoGrid').innerHTML = videos.filter(v => k === 'All' || v.kind === k).map(v => {
      const id = ytId(v.link);
      const frame = id
        ? `<img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><button class="play" data-id="${id}" aria-label="Play ${esc(v.title)}"><span>▶</span></button>`
        : v.link ? `<a class="play" href="${esc(v.link)}" target="_blank" rel="noopener"><span>▶</span></a>`
        : `<div class="ph"><div><b>Add video</b>Paste a YouTube link in content.js</div></div>`;
      return `<div class="video reveal in"><div class="frame">${frame}</div><div class="meta"><b>${esc(v.title)}</b><small>${esc(v.kind)}</small></div></div>`;
    }).join('');
  };
  $('videoTabs').innerHTML = kinds.length > 2 ? kinds.map((k, i) => `<button aria-pressed="${i === 0}" data-k="${esc(k)}">${esc(k)}</button>`).join('') : '';
  $('videoTabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $('videoTabs').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    drawVideos(b.dataset.k);
  });
  $('videoGrid').addEventListener('click', e => {
    const b = e.target.closest('button.play'); if (!b) return;
    b.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Video"></iframe>`;
  });
  drawVideos('All');
  if (!videos.length) hide('videoGrid');

  // Emcee
  const events = list(S.events);
  $('emceeIntro').textContent = S.emceeIntro || '';
  $('eventTypes').innerHTML = list(S.eventTypes).map(t => `<li>${esc(t)}</li>`).join('');
  const cities = [...new Set(events.map(e => e.city).filter(Boolean))];
  $('cities').innerHTML = cities.length ? strip(cities) : '';
  $('cities').parentElement.hidden = !cities.length;
  $('events').innerHTML = events.map(e => `
    <div class="event reveal"><i>${esc(e.city)}</i><b>${esc(e.name)}</b><span>${esc(e.type)}${e.year ? ' · ' + esc(e.year) : ''}</span></div>`).join('');
  if (!events.length && !S.emceeIntro) hide('events');

  // Contact
  const digits = n => String(n).replace(/[^\d+]/g, '');
  const btns = [];
  if (C.email) btns.push(`<a class="btn primary" href="mailto:${esc(C.email)}">Email me</a>`);
  if (C.whatsapp) btns.push(`<a class="btn line" href="https://wa.me/${digits(C.whatsapp).replace('+','')}" target="_blank" rel="noopener">WhatsApp</a>`);
  if (C.phone) btns.push(`<a class="btn line" href="tel:${digits(C.phone)}">Call</a>`);
  $('contactButtons').innerHTML = btns.join('');
  const row = (label, val, href) => val ? `<div class="contact-row"><small>${label}</small>${href ? `<a href="${esc(href)}">${esc(val)}</a>` : esc(val)}</div>` : '';
  $('contactCard').innerHTML =
    `<h3>Direct</h3>` + row('Email', C.email, C.email && 'mailto:' + C.email) + row('Phone', C.phone, C.phone && 'tel:' + digits(C.phone)) + row('WhatsApp', C.whatsapp) +
    (C.agentName || C.agentEmail || C.agentPhone ? `<h3>Representation</h3>` + row('Agency / manager', C.agentName) + row('Email', C.agentEmail, C.agentEmail && 'mailto:' + C.agentEmail) + row('Phone', C.agentPhone, C.agentPhone && 'tel:' + digits(C.agentPhone)) : '');
  const socials = [['Instagram', C.instagram], ['YouTube', C.youtube], ['IMDb', C.imdb]].filter(s => s[1]);
  const ICONS = {
    Instagram: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" width="28" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/></svg>',
    IMDb: '<svg viewBox="0 0 48 24" width="48" height="24"><rect width="48" height="24" rx="3" fill="currentColor"/><text x="24" y="17" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="13" fill="var(--bg)">IMDb</text></svg>'
  };
  $('social').innerHTML = socials.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${ICONS[n] || n}</a>`).join('');

  // Section headings, scroll reveal
  document.querySelectorAll('section h2').forEach(h => h.classList.add('reveal'));
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 }) : null;
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // Minimal layout: once the photo scrolls away, the menu turns into a solid bar
  {
    const hd = document.querySelector('header.nav');
    const solid = () => {
      const fr = document.querySelector('.frame');
      hd.classList.toggle('solid', document.body.classList.contains('studio') && fr && fr.getBoundingClientRect().bottom < 90);
    };
    addEventListener('scroll', solid, { passive: true }); addEventListener('resize', solid); solid();
  }

  // Mobile menu
  const nav = $('navLinks'), mb = $('menuBtn');
  mb.onclick = () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.closest('.nav').classList.toggle('menu-open', o); };
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.closest('.nav').classList.remove('menu-open'); } });

  // ---------- Framed slideshow (used by the minimal studio layout) ----------
  {
    const hero = document.querySelector('.hero');
    const frame = document.createElement('div'); frame.className = 'frame';
    const first = $('heroPhoto'); first.classList.add('slide', 'on');
    frame.appendChild(first);
    // the background video gets its own slide right after the headshot (unless videoFirst is true)
    const vs = document.createElement('div'); vs.className = 'slide vslide'; vs.id = 'videoSlide';
    frame.appendChild(vs);
    const extra = list(S.photos).filter(p => p.file && p.file !== S.heroPhoto);
    extra.forEach(p => { const d = document.createElement('div'); d.className = 'slide'; d.innerHTML = img(p.file, p.caption); frame.appendChild(d); });
    const slides = () => [...frame.querySelectorAll('.slide')].filter(el => !el.classList.contains('vslide') || el.childElementCount);
    const arrow = dir => `<svg viewBox="0 0 20 40" width="20" height="40" fill="none" stroke="currentColor" stroke-width="1.2"><path d="${dir < 0 ? 'M18 2 2 20l16 18' : 'M2 2l16 18L2 38'}"/></svg>`;
    let at = 0;
    const go = i => {
      const sl = slides(); const cur = sl.indexOf(frame.querySelector('.slide.on'));
      sl.forEach(el => el.classList.remove('on'));
      at = (i + sl.length) % sl.length; sl[at].classList.add('on');
      const vb = hero.querySelector('.vid-btn');
      if (vb) vb.style.visibility = sl[at].querySelector('.yt-bg, video') ? '' : 'hidden';
    };
    window.__goSlide = go;
    if (slides().length > 1 || S.heroVideo) {
      frame.insertAdjacentHTML('beforeend', `<button class="fr-nav prev" aria-label="Previous photo">${arrow(-1)}</button><button class="fr-nav next" aria-label="Next photo">${arrow(1)}</button>`);
      frame.querySelector('.prev').onclick = () => go(at - 1);
      frame.querySelector('.next').onclick = () => go(at + 1);
      let fx = 0;
      frame.addEventListener('touchstart', e => fx = e.touches[0].clientX, { passive: true });
      frame.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - fx; if (Math.abs(dx) > 50) go(at + (dx < 0 ? 1 : -1)); });
      // without a background video, the photos move on by themselves
      if (!S.heroVideo && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(() => { if (document.body.classList.contains('studio') && !frame.matches(':hover')) go(at + 1); }, 6000);
      }
    }
    hero.prepend(frame);
  }

  // Buttons glow where the cursor is
  document.addEventListener('pointermove', e => {
    const b = e.target.closest && e.target.closest('.btn'); if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', `${e.clientX - r.left}px`); b.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  // Highlight the menu item for the section on screen
  {
    const links = [...document.querySelectorAll('#navLinks a[href^="#"]')];
    const spy = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' }) : null;
    if (spy) links.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (t) spy.observe(t); });
  }

  // ---------- Colour schemes and font pairings ----------
  const THEMES = {
    // Minimal set (studio layout). page = colours for the whole page.
    studio:    { min: true, label: 'Charcoal & tan',       mode: 'Dark',  page: ['#131313','#171717','#e6e6e6','#8e8e8e','#2a2a2a','#181818'], accent: '#b9a283', onAccent: '#131313' },
    graphite:  { min: true, label: 'Graphite & silver',    mode: 'Dark',  page: ['#18191b','#1d1e21','#e8e9eb','#93969c','#2d2f33','#1e1f22'], accent: '#c4c7cc', onAccent: '#18191b' },
    espresso:  { min: true, label: 'Espresso & champagne', mode: 'Dark',  page: ['#1a1613','#1f1a16','#efe8de','#a0958a','#342c25','#211b17'], accent: '#d6c3a1', onAccent: '#1a1613' },
    ivorytan:  { min: true, label: 'Ivory & tan',          mode: 'Light', page: ['#f6f3ee','#efebe4','#1c1b19','#6f6a63','#dcd6cc','#fbf9f6'], accent: '#8f7552', onAccent: '#ffffff' },
    gallery:   { min: true, label: 'Gallery white',        mode: 'Light', page: ['#ffffff','#f5f5f4','#111111','#6e6e6e','#e4e4e2','#ffffff'], accent: '#111111', onAccent: '#ffffff' },
    stone:     { min: true, label: 'Stone & slate',        mode: 'Light', page: ['#ecebe6','#e4e3dd','#22252a','#676b70','#d3d2cb','#f4f3ef'], accent: '#4a5a70', onAccent: '#ffffff' },
    luxe:   { label: 'Teal & antique gold', lux: true, wine: '#0f2a2c', wine2: '#16393b', accent: '#c6a15b', soft: '#d9bf86', band: '#0f2a2c', bandText: '#efe9dd', bandInk: '#c6a15b', onAccent: '#0f2a2c', alt: '#f3f1ec', text: '#8a6a2a', heroInk: '#f3efe6' },
    ivory:  { label: 'Ivory, teal & gold (light)', lux: true, wine: '#f4f1ea', wine2: '#e9e4d8', accent: '#0f3b3d', soft: '#9a7531', band: '#0f3b3d', bandText: '#f4f1ea', bandInk: '#c6a15b', onAccent: '#f4f1ea', alt: '#efebe2', bg: '#fbfaf7', text: '#9a7531', heroInk: '#0f2a2c' },
    noir:   { label: 'Noir & cinema red', wine: '#0c0c0d', wine2: '#1b1b1d', accent: '#ff3d2e', soft: '#ff8a7c', band: '#e8291c', bandText: '#ffffff', bandInk: '#0c0c0d', onAccent: '#ffffff', alt: '#f1f1ef' },
    teal:   { label: 'Deep teal & coral', wine: '#0b2f33', wine2: '#134148', accent: '#ff6f59', soft: '#ffb3a6', band: '#ff6f59', bandText: '#0b2f33', bandInk: '#ffffff', onAccent: '#0b2f33', alt: '#eef4f3' },
    marigold: { label: 'Deep teal & marigold', wine: '#0b2f33', wine2: '#134148', accent: '#ffb627', soft: '#ffd27a', band: '#ffb627', bandText: '#0b2f33', bandInk: '#0b2f33', onAccent: '#0b2f33', alt: '#eef4f3', text: '#9a6200' },
    plum:   { label: 'Plum & marigold',   wine: '#2a1033', wine2: '#3c1a48', accent: '#ffb627', soft: '#ffd27a', band: '#ffb627', bandText: '#2a1033', bandInk: '#2a1033', onAccent: '#2a1033', alt: '#f6f1f7', text: '#9a6200' },
    cobalt: { label: 'Black & cobalt',    wine: '#0d0f14', wine2: '#1a1e28', accent: '#3355ff', soft: '#9fb0ff', band: '#3355ff', bandText: '#ffffff', bandInk: '#0d0f14', onAccent: '#ffffff', alt: '#f0f2f8' },
    wine:   { label: 'Wine & blush',      wine: '#3d0f19', wine2: '#55162a', accent: '#e2473b', soft: '#ffb4a8', band: '#3d0f19', bandText: '#fbeff1', bandInk: '#ffb4a8', onAccent: '#ffffff', alt: '#f6f1f2' }
  };
  const FONTS = {
    // Minimal set (studio layout)
    studio:    { min: true, label: 'Thin sans',     note: 'Jost light, widely spaced', display: '"Jost"', w: 300, serif: '"Jost"', sans: '"Jost"', fs: .5, tt: 'uppercase', ls: '.14em', bw: 300,
                 q: 'family=Jost:ital,wght@0,300;0,400;0,500;1,300' },
    josefin:   { min: true, label: 'Art deco sans', note: 'Josefin Sans + Lato', display: '"Josefin Sans"', w: 300, serif: '"Josefin Sans"', sans: '"Lato"', fs: .5, tt: 'uppercase', ls: '.16em', bw: 400,
                 q: 'family=Josefin+Sans:ital,wght@0,300;1,300&family=Lato:wght@300;400;700' },
    tenor:     { min: true, label: 'Gallery sans',  note: 'Tenor Sans + Karla', display: '"Tenor Sans"', w: 400, serif: '"Tenor Sans"', sans: '"Karla"', fs: .48, tt: 'uppercase', ls: '.12em', bw: 400,
                 q: 'family=Tenor+Sans&family=Karla:wght@300;400;500' },
    garamond:  { min: true, label: 'Classic serif', note: 'Cormorant Garamond + Jost', display: '"Cormorant Garamond"', w: 500, serif: '"Cormorant Garamond"', sans: '"Jost"', fs: .58, tt: 'uppercase', ls: '.1em', bw: 300,
                 q: 'family=Cormorant+Garamond:ital,wght@0,500;1,400&family=Jost:wght@300;400;500' },
    italiana:  { min: true, label: 'Fashion serif', note: 'Italiana + Jost', display: '"Italiana"', w: 400, serif: '"Italiana"', sans: '"Jost"', fs: .58, tt: 'uppercase', ls: '.1em', bw: 300,
                 q: 'family=Italiana&family=Jost:wght@300;400;500' },
    luxe:      { label: 'Luxe serif', note: 'Cormorant Garamond + Jost', display: '"Cormorant Garamond"', w: 500, serif: '"Cormorant Garamond"', sans: '"Jost"', fs: 1, tt: 'none', ls: '-.01em', bw: 300,
                 q: 'family=Cormorant+Garamond:ital,wght@0,500;1,400;1,500&family=Jost:wght@300;400;500;600' },
    didone:    { label: 'Fashion serif', note: 'Playfair Display + Manrope', display: '"Playfair Display"', w: 400, serif: '"Playfair Display"', sans: '"Manrope"', fs: .72, tt: 'none', ls: '-.02em', bw: 400,
                 q: 'family=Playfair+Display:ital,wght@0,400;1,400&family=Manrope:wght@300;400;500;600' },
    poster:    { label: 'Poster',    note: 'Big Shoulders + Instrument Serif', display: '"Big Shoulders Display"', w: 900, serif: '"Instrument Serif"', sans: '"Inter Tight"', fs: 1,
                 q: 'family=Big+Shoulders+Display:wght@700;900&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600' },
    editorial: { label: 'Editorial', note: 'Fraunces + Manrope', display: '"Fraunces"', w: 900, serif: '"Fraunces"', sans: '"Manrope"', fs: .7,
                 q: 'family=Fraunces:ital,opsz,wght@0,9..144,900;1,9..144,400&family=Manrope:wght@400;500;600' },
    bold:      { label: 'Bold',      note: 'Anton + Cormorant Garamond', display: '"Anton"', w: 400, serif: '"Cormorant Garamond"', sans: '"DM Sans"', fs: .88,
                 q: 'family=Anton&family=Cormorant+Garamond:ital,wght@1,500&family=DM+Sans:wght@400;500;600' },
    wide:      { label: 'Wide',      note: 'Unbounded + Newsreader', display: '"Unbounded"', w: 800, serif: '"Newsreader"', sans: '"Outfit"', fs: .6,
                 q: 'family=Unbounded:wght@800&family=Newsreader:ital@1&family=Outfit:wght@400;500;600' },
    classic:   { label: 'Classic',   note: 'Bebas Neue + DM Serif', display: '"Bebas Neue"', w: 400, serif: '"DM Serif Display"', sans: '"Inter"', fs: 1.05,
                 q: 'family=Bebas+Neue&family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600' }
  };
  const root = document.documentElement.style;
  const loadFont = k => {
    if (document.getElementById('font-' + k)) return;
    const l = document.createElement('link');
    l.id = 'font-' + k; l.rel = 'stylesheet';
    l.href = `https://fonts.googleapis.com/css2?${FONTS[k].q}&display=swap`;
    document.head.appendChild(l);
  };
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } },
                  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let look = {
    c: (S.showStylePicker && store.get('look-c')) || S.colours || 'noir',
    f: (S.showStylePicker && store.get('look-f')) || S.fonts || 'poster'
  };
  if (!THEMES[look.c]) look.c = 'studio';
  if (!FONTS[look.f]) look.f = 'studio';
  look.l = (S.showStylePicker && store.get('look-l')) || S.layout || 'studio';
  const applyLook = () => {
    const t = THEMES[look.c], f = FONTS[look.f];
    root.setProperty('--wine', t.wine); root.setProperty('--wine-2', t.wine2);
    root.setProperty('--accent', t.accent); root.setProperty('--accent-soft', t.soft);
    root.setProperty('--red-band', t.band); root.setProperty('--band-text', t.bandText);
    root.setProperty('--band-ink', t.bandInk); root.setProperty('--on-accent', t.onAccent);
    root.setProperty('--accent-text', t.text ? `light-dark(${t.text},${t.accent})` : t.accent);
    root.setProperty('--bg-alt', `light-dark(${t.alt},#17171a)`);
    root.setProperty('--bg', `light-dark(${t.bg || '#ffffff'},#0f0f10)`);
    root.setProperty('--hero-ink', t.heroInk || '#ffffff');
    root.setProperty('--pill', t.lux ? '2px' : '999px');
    root.setProperty('--rc', t.lux ? '2px' : '14px');
    root.setProperty('--grain', t.lux ? '0' : '.13');
    // minimal themes set the whole page's colours
    const P = t.page;
    if (P) {
      const [bg, alt, ink, muted, line, card] = P;
      Object.entries({ '--bg': bg, '--bg-alt': alt, '--ink': ink, '--muted': muted, '--line': line, '--card': card,
        '--wine': bg, '--wine-2': alt, '--hero-ink': ink, '--red-band': bg, '--band-text': ink, '--band-ink': t.accent,
        '--accent-soft': t.accent, '--accent-text': t.accent }).forEach(([k, v]) => root.setProperty(k, v));
      document.documentElement.style.colorScheme = t.mode === 'Light' ? 'light' : 'dark';
    } else {
      ['--ink', '--muted', '--line', '--card'].forEach(k => root.removeProperty(k));
      document.documentElement.style.colorScheme = '';
    }
    document.body.classList.toggle('studio', look.l === 'studio');
    // minimal layout: the name line and buttons sit on top of the photo
    const ht = document.querySelector('.hero-text'), fr = document.querySelector('.frame');
    if (ht && fr) (look.l === 'studio' ? fr : document.querySelector('.hero')).appendChild(ht);
    // ...and so do the name and menu, centred at the top of the photo
    const hd = document.querySelector('header.nav');
    if (hd && fr) { if (look.l === 'studio') fr.prepend(hd); else document.body.insertBefore(hd, document.querySelector('main')); }
    // where the background video sits: its own slide (studio) or behind the name (cinema)
    const vid = document.querySelector('.yt-bg, .hero-photo video, .vslide video');
    const vs = $('videoSlide');
    if (vid && vs) {
      const own = look.l === 'studio' && !S.videoFirst;
      const target = own ? vs : $('heroPhoto');
      if (vid.parentElement !== target) target.appendChild(vid);
      if (window.__goSlide) window.__goSlide(0);
    }
    loadFont(look.f);
    root.setProperty('--display', `${f.display},Impact,"Arial Narrow",sans-serif`);
    root.setProperty('--serif', `${f.serif},Georgia,serif`);
    root.setProperty('--sans', `${f.sans},system-ui,-apple-system,"Segoe UI",sans-serif`);
    root.setProperty('--dw', f.w); root.setProperty('--fs', f.fs);
    root.setProperty('--tt', f.tt || 'uppercase'); root.setProperty('--ls', f.ls || '-.01em'); root.setProperty('--bw', f.bw || 400);
  };
  applyLook();

  if (S.showStylePicker) {
    const tog = document.createElement('button');
    tog.className = 'sp-toggle'; tog.textContent = 'Style'; tog.setAttribute('aria-expanded', 'false');
    const panel = document.createElement('div');
    panel.className = 'sp'; panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Choose colours and fonts');
    const draw = () => {
      panel.innerHTML = `
        <h4>Layout</h4><div class="sp-row">${[['studio','Minimal studio','Framed slideshow, quiet and elegant'],['cinema','Cinematic','Full-screen photo or video behind your name']].map(([k, n, d]) =>
          `<button class="sp-opt" data-l="${k}" aria-pressed="${look.l === k}"><span>${n}<small>${d}</small></span></button>`).join('')}</div>
        <h4>Colours</h4><div class="sp-row">${Object.entries(THEMES).filter(([, t]) => !!t.min === (look.l === 'studio')).map(([k, t]) =>
          `<button class="sp-opt" data-c="${k}" aria-pressed="${look.c === k}"><span class="sp-sw"><i style="background:${t.page ? t.page[0] : t.wine}"></i><i style="background:${t.page ? t.page[2] : t.band}"></i><i style="background:${t.accent}"></i></span><span>${t.label}${t.mode ? `<small>${t.mode}</small>` : ''}</span></button>`).join('')}</div>
        <h4>Fonts</h4><div class="sp-row">${Object.entries(FONTS).filter(([, f]) => !!f.min === (look.l === 'studio')).map(([k, f]) =>
          `<button class="sp-opt" data-f="${k}" aria-pressed="${look.f === k}"><span class="sp-fp" style="font-family:${f.display.replace(/"/g, "'")};font-weight:${f.w};text-transform:${f.tt || 'uppercase'}">Aa <em style="font-family:${f.serif.replace(/"/g, "'")};font-style:italic;font-weight:400">a</em></span><span>${f.label}<small>${f.note}</small></span></button>`).join('')}</div>
        <h4>Your pick</h4>
        <small>Tell Claude, or write this in content.js:</small>
        <div class="sp-code">layout: "${look.l}",<br>colours: "${look.c}",<br>fonts: "${look.f}",</div>`;
    };
    panel.addEventListener('click', e => {
      const b = e.target.closest('.sp-opt'); if (!b) return;
      if (b.dataset.c) { look.c = b.dataset.c; store.set('look-c', look.c); }
      if (b.dataset.f) { look.f = b.dataset.f; store.set('look-f', look.f); }
      if (b.dataset.l) {
        look.l = b.dataset.l; store.set('look-l', look.l);
        const st = look.l === 'studio';
        if (!!THEMES[look.c].min !== st) { look.c = st ? 'studio' : 'luxe'; store.set('look-c', look.c); }
        if (!!FONTS[look.f].min !== st) { look.f = st ? 'studio' : 'luxe'; store.set('look-f', look.f); }
      }
      applyLook(); draw();
    });
    tog.onclick = () => {
      panel.hidden = !panel.hidden; tog.setAttribute('aria-expanded', !panel.hidden);
      tog.textContent = panel.hidden ? 'Style' : 'Close';
      if (!panel.hidden) { Object.keys(FONTS).forEach(loadFont); draw(); }
    };
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) tog.click(); });
    document.body.append(panel, tog);
  }
}
