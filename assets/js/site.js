/* BH Group — prototyp: chování stránek (bez závislostí; Leaflet jen pro mapy) */
(function () {
	'use strict';
	var html = document.documentElement;
	var $ = function (s, c) { return (c || document).querySelector(s); };
	var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* --- Hlavička: průhledná nad hero, plná po scrollu, schová se při scrollu dolů */
	var nav = $('#nav');
	var lastY = window.scrollY;
	var heroEl = $('.hero, .phero, .xhero');
	function onScroll() {
		var y = window.scrollY;
		var limit = heroEl ? Math.max(60, heroEl.offsetHeight - 120) : 0;
		html.classList.toggle('nav-solid', !heroEl || y > 40);
		if (y > limit && y > lastY + 4) html.classList.add('nav-hidden');
		else if (y < lastY - 4 || y <= limit) html.classList.remove('nav-hidden');
		lastY = y;
		var mbar = $('#mbar');
		if (mbar) mbar.classList.toggle('is-on', y > window.innerHeight * 0.8);
	}
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	/* --- Offcanvas menu */
	var oc = $('#oc');
	var burger = $('[data-menu]');
	function menu(open) {
		html.classList.toggle('menu-open', open);
		oc.setAttribute('aria-hidden', String(!open)); oc.inert = !open;
		burger.setAttribute('aria-expanded', String(open));
		document.body.style.overflow = open ? 'hidden' : '';
		if (open) $('.oc__close', oc).focus(); else burger.focus();
	}
	if (burger) burger.addEventListener('click', function () { menu(true); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && html.classList.contains('menu-open')) menu(false); });
	$$('[data-menu-close]').forEach(function (b) { b.addEventListener('click', function () { menu(false); }); });
	$$('.oc a').forEach(function (a) { a.addEventListener('click', function () { if (a.hash && a.pathname === location.pathname) menu(false); }); });

	/* --- Hero video: pauza / přehrát (a pauza mimo obrazovku) */
	var vid = $('#heroVideo');
	var vbtn = $('[data-video-toggle]');
	if (vid) {
		if (reduce) vid.pause();
		var pauseIcon = vbtn ? vbtn.innerHTML : '';
		var playIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
		var userPaused = reduce;
		var sync = function () { if (vbtn) { vbtn.innerHTML = vid.paused ? playIcon : pauseIcon; vbtn.setAttribute('aria-label', vid.paused ? 'Přehrát video' : 'Pozastavit video'); } };
		if (vbtn) vbtn.addEventListener('click', function () { userPaused = !vid.paused; if (vid.paused) vid.play(); else vid.pause(); });
		vid.addEventListener('play', sync); vid.addEventListener('pause', sync); sync();
		if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { if (userPaused) return; if (e[0].isIntersecting) vid.play().catch(function () {}); else vid.pause(); }).observe(vid);
	}

	/* --- Animace při scrollu + počítadla */
	var rv = $$('.rv');
	if ('IntersectionObserver' in window && !reduce) {
		var io = new IntersectionObserver(function (es) {
			es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
		}, { rootMargin: '0px 0px -8% 0px' });
		rv.forEach(function (el) { io.observe(el); });
	} else rv.forEach(function (el) { el.classList.add('is-in'); });

	$$('[data-count]').forEach(function (el) {
		var raw = el.getAttribute('data-count');
		var target = parseFloat(raw.replace(',', '.'));
		var dec = (raw.split(',')[1] || '').length;
		if (reduce || isNaN(target)) return;
		el.textContent = (0).toFixed(dec).replace('.', ',');
		var co = new IntersectionObserver(function (es) {
			if (!es[0].isIntersecting) return; co.disconnect();
			var t0 = performance.now(), dur = 1600;
			(function tick(t) {
				var k = Math.min(1, (t - t0) / dur); k = 1 - Math.pow(1 - k, 3);
				el.textContent = (target * k).toFixed(dec).replace('.', ',');
				if (k < 1) requestAnimationFrame(tick); else el.textContent = raw;
			})(t0);
		}, { threshold: .6 });
		co.observe(el);
	});

	/* --- Filtr projektů podle lokality (+ parametr z rychlého vyhledávání) */
	$$('[data-filter]').forEach(function (group) {
		var list = $(group.getAttribute('data-filter'));
		var chips = $$('.chip', group);
		function apply(v) {
			chips.forEach(function (c) { var on = c.getAttribute('data-f') === v; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
			$$('.pcard', list).forEach(function (card) { card.classList.toggle('is-out', !!v && card.getAttribute('data-city') !== v); });
		}
		chips.forEach(function (c) { c.addEventListener('click', function () { apply(c.getAttribute('data-f')); }); });
		var q = new URLSearchParams(location.search);
		if (q.get('lokalita')) {
			apply(q.get('lokalita'));
			var note = $('[data-search-note]');
			if (note) {
				var bits = [q.get('dispozice'), q.get('cena') ? 'do ' + q.get('cena') + ' mil. Kč' : ''].filter(Boolean).join(', ');
				note.innerHTML = 'Výsledky pro lokalitu <b>' + ({ praha: 'Praha', plzen: 'Plzeň', hory: 'Hory' }[q.get('lokalita')] || '') + '</b>' + (bits ? ' · ' + bits : '') + '. Konkrétní byty najdete v detailu projektu.';
			}
		} else apply('');
	});
	// rychlé vyhledávání: pokud lokalita = Praha nebo nic a je zadaná dispozice/cena, posílá rovnou do výběru Vily Aura
	var srch = $('.srch');
	if (srch) srch.addEventListener('submit', function (e) {
		var f = new FormData(srch);
		if ((f.get('dispozice') || f.get('cena')) && (!f.get('lokalita') || f.get('lokalita') === 'praha')) {
			e.preventDefault();
			var p = new URLSearchParams();
			['dispozice', 'cena', 'stav'].forEach(function (k) { if (f.get(k)) p.set(k, f.get(k)); });
			location.href = 'vila-aura.html?' + p.toString() + '#vyber';
		}
	});

	/* --- Filtr aktualit */
	var nf = $('[data-nfilter]');
	if (nf) $$('.chip', nf).forEach(function (c) {
		c.addEventListener('click', function () {
			var v = c.getAttribute('data-f');
			$$('.chip', nf).forEach(function (x) { x.classList.toggle('is-on', x === c); });
			$$('#newsList .ncard').forEach(function (n) { n.hidden = !!v && n.getAttribute('data-tag') !== v; });
		});
	});

	/* --- Vícekrokový formulář */
	$$('[data-steps]').forEach(function (form) {
		var steps = $$('.step', form), marks = $$('.steps li', form);
		var prev = $('[data-prev]', form), next = $('[data-next]', form), done = $('.done', form);
		var i = 0;
		var nextLabel = next.innerHTML;
		function show(k) {
			i = k;
			steps.forEach(function (s, n) { s.classList.toggle('is-on', n === k); });
			marks.forEach(function (m, n) { m.classList.toggle('is-on', n === k); m.classList.toggle('is-done', n < k); });
			prev.hidden = k === 0;
			next.innerHTML = k === steps.length - 1 ? 'Odeslat poptávku' : nextLabel;
		}
		function valid(step) {
			var ok = true;
			$$('input[required], select[required]', step).forEach(function (inp) {
				var good = inp.type === 'checkbox' ? inp.checked : inp.type === 'email' ? /^\S+@\S+\.\S+$/.test(inp.value) : inp.value.trim() !== '';
				inp.closest('.field').classList.toggle('is-err', !good);
				if (!good && ok) { inp.focus(); ok = false; }
			});
			return ok;
		}
		next.addEventListener('click', function () {
			if (!valid(steps[i])) return;
			if (i < steps.length - 1) { show(i + 1); var f = $('input, select, textarea', steps[i]); if (f) f.focus({ preventScroll: true }); return; }
			steps.forEach(function (s) { s.classList.remove('is-on'); });
			marks.forEach(function (m) { m.classList.add('is-done'); m.classList.remove('is-on'); });
			$('.form-nav', form).hidden = true; done.classList.add('is-on');
		});
		prev.addEventListener('click', function () { if (i > 0) show(i - 1); });
		form.addEventListener('input', function (e) { var f = e.target.closest('.field'); if (f) f.classList.remove('is-err'); });
		form.addEventListener('submit', function (e) { e.preventDefault(); next.click(); });
		form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') { e.preventDefault(); next.click(); } });
		show(0);
	});

	/* --- Vila Aura: tabulka jednotek, vizualizace pater, detail ------------ */
	var units = window.UNITS;
	var tbody = $('#utable tbody');
	if (units && tbody) {
		var state = { floor: '', disp: '', st: 'avail', sort: 'n', dir: 'asc' };
		var q = new URLSearchParams(location.search);
		if (q.get('dispozice')) state.disp = q.get('dispozice');
		var maxPrice = q.get('cena') ? parseFloat(q.get('cena')) * 1e6 : null;
		if (q.get('stav') === '') state.st = '';

		var render = function () {
			var list = units.filter(function (u) {
				return (!state.floor || u.floor === state.floor) && (!state.disp || u.disp === state.disp) && (state.st !== 'avail' || u.st !== 'sold') && (!maxPrice || (u.price && u.price <= maxPrice));
			});
			list.sort(function (a, b) {
				var k = state.sort, x = a[k], y = b[k];
				if (k === 'price') { x = x || 9e12; y = y || 9e12; }
				var r = x < y ? -1 : x > y ? 1 : 0;
				return state.dir === 'asc' ? r : -r;
			});
			tbody.innerHTML = list.map(function (u) {
				var sold = u.st === 'sold';
				return '<tr data-n="' + u.n + '"' + (sold ? ' class="is-sold"' : ' tabindex="0"') + '>' +
					'<td><span class="u-name">Byt ' + u.n + (u.label ? ' <small class="muted" style="font-family:var(--sans);font-size:12px">' + u.label + '</small>' : '') + '</span><span class="u-code">' + u.code + '</span></td>' +
					'<td data-l="Dispozice"><b>' + u.disp + '</b></td><td data-l="Podlaží">' + u.floorName.split(' –')[0] + '</td>' +
					'<td data-l="Plocha">' + String(u.area).replace('.', ',') + ' m²</td><td data-l="Venku" class="muted">' + u.extra + '</td>' +
					'<td data-l="Cena" class="u-price">' + (sold ? '—' : u.priceText) + '</td>' +
					'<td><span class="st st--' + u.st + '">' + u.stName + '</span></td>' +
					'<td>' + (sold ? '' : '<span class="link" style="padding-bottom:3px">Detail</span>') + '</td></tr>';
			}).join('');
			$('#uempty').hidden = list.length > 0;
			$$('[data-ufilter]').forEach(function (g) {
				var key = g.getAttribute('data-ufilter');
				$$('.chip', g).forEach(function (c) { var on = c.getAttribute('data-v') === state[key]; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
			});
			$$('#utable th button').forEach(function (b) { b.removeAttribute('data-dir'); if (b.getAttribute('data-sort') === state.sort) b.setAttribute('data-dir', state.dir); });
			$$('.viz .fl, .viz__floors button').forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-floor') === state.floor); });
		};
		$$('[data-ufilter]').forEach(function (g) {
			var key = g.getAttribute('data-ufilter');
			$$('.chip', g).forEach(function (c) { c.addEventListener('click', function () { state[key] = c.getAttribute('data-v'); render(); }); });
		});
		$$('#utable th button').forEach(function (b) {
			b.addEventListener('click', function () { var k = b.getAttribute('data-sort'); state.dir = state.sort === k && state.dir === 'asc' ? 'desc' : 'asc'; state.sort = k; render(); });
		});
		var reset = $('[data-ureset]');
		if (reset) reset.addEventListener('click', function () { state.floor = state.disp = ''; state.st = ''; maxPrice = null; render(); });

		/* vizualizace */
		var tip = $('#vizTip'), viz = $('#viz');
		var floorInfo = function (f) {
			var fl = units.filter(function (u) { return u.floor === f; });
			var free = fl.filter(function (u) { return u.st === 'free'; });
			var prices = free.map(function (u) { return u.price; }).filter(Boolean);
			return { name: fl[0].floorName, total: fl.length, free: free.length, disp: Array.from(new Set(fl.map(function (u) { return u.disp; }))).join(', '), from: prices.length ? (Math.min.apply(null, prices) / 1e6).toFixed(1).replace('.', ',') + ' mil. Kč' : 'na vyžádání' };
		};
		var pickFloor = function (f) {
			state.floor = state.floor === f ? '' : f; render();
			var t = $('#cenik'); var y = t.getBoundingClientRect().top + window.scrollY - 150;
			window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
		};
		$$('.viz .fl').forEach(function (p) {
			var f = p.getAttribute('data-floor');
			p.addEventListener('mousemove', function (e) {
				var r = viz.getBoundingClientRect(), info = floorInfo(f);
				tip.innerHTML = '<b>' + info.name + '</b><dl><dt>Byty</dt><dd>' + info.total + '</dd><dt>Volné</dt><dd style="color:var(--free)">' + info.free + '</dd><dt>Dispozice</dt><dd>' + info.disp + '</dd><dt>Cena od</dt><dd>' + info.from + '</dd></dl><span class="small muted">Kliknutím zobrazíte byty</span>';
				tip.style.left = Math.min(Math.max(e.clientX - r.left, 130), r.width - 130) + 'px';
				tip.style.top = (e.clientY - r.top) + 'px';
				tip.classList.add('is-on'); viz.classList.remove('is-hint');
			});
			p.addEventListener('mouseleave', function () { tip.classList.remove('is-on'); });
			p.addEventListener('click', function () { pickFloor(f); });
			p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickFloor(f); } });
		});
		$$('.viz__floors button').forEach(function (b) { b.addEventListener('click', function () { pickFloor(b.getAttribute('data-floor')); }); });

		/* detail bytu */
		var modal = $('#unitModal');
		var lastFocus;
		var plan = function (u) {
			// schematický půdorys podle dispozice (prototyp)
			var rooms = parseInt(u.disp, 10);
			var w = 480, h = 340, cells = [], names = ['Obytný prostor s kuchyní', 'Ložnice', 'Pokoj', 'Pokoj', 'Pokoj'];
			var lw = rooms === 1 ? w : Math.round(w * 0.56);
			cells.push('<rect x="10" y="10" width="' + (lw - 10) + '" height="' + (h - 90) + '"/><text x="' + (lw / 2 + 5) + '" y="' + (h / 2 - 40) + '">' + names[0] + '</text><text class="a" x="' + (lw / 2 + 5) + '" y="' + (h / 2 - 18) + '">' + Math.round(u.area * (rooms === 1 ? .7 : .42)) + ' m²</text>');
			var rest = rooms - 1;
			for (var k = 0; k < rest; k++) {
				var rh = (h - 90) / rest;
				cells.push('<rect x="' + lw + '" y="' + (10 + k * rh) + '" width="' + (w - lw) + '" height="' + rh + '"/><text x="' + (lw + (w - lw) / 2) + '" y="' + (10 + k * rh + rh / 2) + '">' + names[k + 1] + '</text>');
			}
			cells.push('<rect x="10" y="' + (h - 80) + '" width="' + (w * 0.3) + '" height="70"/><text x="' + (10 + w * 0.15) + '" y="' + (h - 40) + '">Koupelna</text>');
			cells.push('<rect x="' + (10 + w * 0.3) + '" y="' + (h - 80) + '" width="' + (w * 0.22) + '" height="70"/><text x="' + (10 + w * 0.41) + '" y="' + (h - 40) + '">Předsíň</text>');
			cells.push('<rect class="t" x="' + (10 + w * 0.52) + '" y="' + (h - 80) + '" width="' + (w * 0.48 - 10) + '" height="70"/><text x="' + (10 + w * 0.76) + '" y="' + (h - 40) + '">Terasa / zahrada</text>');
			return '<svg viewBox="0 0 ' + (w + 10) + ' ' + (h + 10) + '" role="img" aria-label="Schematický půdorys"><style>rect{fill:#faf7f1;stroke:#16181b;stroke-width:3}rect.t{fill:#eef3ea;stroke-dasharray:6 5;stroke-width:2}text{font:500 12px Poppins,sans-serif;fill:#3a3e45;text-anchor:middle}text.a{font-size:20px;fill:#8a6a30;font-family:"Cormorant Garamond",serif}</style>' + cells.join('') + '</svg><span class="small muted">Schematický půdorys — v prototypu ilustrační</span>';
		};
		var openUnit = function (n) {
			var u = units.filter(function (x) { return x.n === n; })[0];
			if (!u || u.st === 'sold') return;
			lastFocus = document.activeElement;
			$('#um-plan').innerHTML = plan(u);
			$('#um-body').innerHTML =
				'<span class="st st--' + u.st + '">' + u.stName + '</span>' +
				'<div><span class="eyebrow">Vila Aura · ' + u.code + '</span><h2 class="h2" id="um-t" style="margin-top:10px">Byt ' + u.n + ' <em>' + u.disp + '</em></h2></div>' +
				'<dl class="specs"><div><dt>Podlaží</dt><dd>' + u.floorName + '</dd></div><div><dt>Plocha</dt><dd>' + String(u.area).replace('.', ',') + ' m²</dd></div><div><dt>Venkovní plocha</dt><dd>' + u.extra + '</dd></div><div><dt>Příslušenství</dt><dd>Sklep, garážové stání</dd></div><div><dt>Vytápění</dt><dd>Tepelné čerpadlo, podlahové</dd></div><div><dt>Energetická třída</dt><dd>A</dd></div></dl>' +
				'<div><span class="small muted">Cena vč. DPH</span><div class="price">' + u.priceText + '</div></div>' +
				'<div class="hero__acts"><a class="btn btn--gold" href="#kontakt-form" data-close data-interest="' + u.n + '">Mám zájem o byt</a><a class="btn btn--line" href="#" onclick="return false">Stáhnout PDF</a></div>' +
				'<img src="assets/img/' + u.img + '" alt="Vizualizace interiéru" style="border-radius:12px;aspect-ratio:16/9;object-fit:cover;width:100%">';
			modal.classList.add('is-on'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
			$('.modal__x', modal).focus();
		};
		var closeModal = function () {
			if (!modal.classList.contains('is-on')) return;
			modal.classList.remove('is-on'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
			if (lastFocus) lastFocus.focus({ preventScroll: true });
		};
		modal.addEventListener('click', function (e) {
			var c = e.target.closest('[data-close]'); if (!c) return;
			var n = c.getAttribute('data-interest');
			closeModal();
			if (n) {
				var msg = $('#kontakt-form textarea'); if (msg) msg.value = 'Mám zájem o byt ' + n + ' ve Vile Auře.';
			}
		});
		tbody.addEventListener('click', function (e) { var tr = e.target.closest('tr'); if (tr) openUnit(tr.getAttribute('data-n')); });
		tbody.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var tr = e.target.closest('tr'); if (tr) openUnit(tr.getAttribute('data-n')); } });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
		render();
	}

	/* --- Sub-navigace projektu: aktivní sekce */
	var subLinks = $$('.subnav__links a');
	if (subLinks.length && 'IntersectionObserver' in window) {
		var map = {};
		subLinks.forEach(function (a) { var s = $(a.hash); if (s) map[a.hash.slice(1)] = a; });
		var so = new IntersectionObserver(function (es) {
			es.forEach(function (e) {
				if (!e.isIntersecting) return;
				subLinks.forEach(function (a) { a.classList.remove('is-on'); });
				var a = map[e.target.id]; if (a) { a.classList.add('is-on'); a.scrollIntoView({ block: 'nearest', inline: 'center' }); }
			});
		}, { rootMargin: '-45% 0px -50% 0px' });
		Object.keys(map).forEach(function (id) { so.observe(document.getElementById(id)); });
	}

	/* --- Lightbox galerie */
	var gal = $('[data-gallery]'), lb = $('#lb');
	if (gal && lb) {
		var items = JSON.parse($('#galData').textContent), cur = 0, lbImg = $('img', lb);
		var showLb = function (k) { cur = (k + items.length) % items.length; lbImg.src = 'assets/img/' + items[cur][0]; lbImg.alt = items[cur][1]; $('[data-lb-count]', lb).textContent = (cur + 1) + ' / ' + items.length + ' — ' + items[cur][1]; };
		var openLb = function (k) { showLb(k); lb.classList.add('is-on'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('.lb__x', lb).focus(); };
		var closeLb = function () { lb.classList.remove('is-on'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
		gal.addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); openLb(+a.getAttribute('data-i')); });
		$('[data-lb-prev]', lb).addEventListener('click', function () { showLb(cur - 1); });
		$('[data-lb-next]', lb).addEventListener('click', function () { showLb(cur + 1); });
		$('[data-lb-close]', lb).addEventListener('click', closeLb);
		lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb__stage')) closeLb(); });
		document.addEventListener('keydown', function (e) {
			if (!lb.classList.contains('is-on')) return;
			if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') showLb(cur - 1); if (e.key === 'ArrowRight') showLb(cur + 1);
		});
		var sx = 0;
		lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
		lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) showLb(cur + (dx < 0 ? 1 : -1)); });
	}

	/* --- Mapy (Leaflet, OpenStreetMap / CARTO podklad) */
	function maps() {
		if (!window.L) return;
		var tiles = function (m) { L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19 }).addTo(m); };
		var pinIcon = function (txt, sm) { return L.divIcon({ className: '', html: '<div class="pin' + (sm ? ' pin--sm' : '') + '"><span>' + txt + '</span></div>', iconSize: sm ? [30, 30] : [44, 44], iconAnchor: sm ? [15, 30] : [22, 44], popupAnchor: [0, -40] }); };
		var pm = $('#projectsMap');
		if (pm) {
			var data = JSON.parse(pm.getAttribute('data-projects'));
			var m = L.map(pm, { scrollWheelZoom: false }); tiles(m);
			var b = [];
			data.forEach(function (p) {
				L.marker([p.lat, p.lng], { icon: pinIcon(p.n), title: p.name }).addTo(m)
					.bindPopup('<img src="assets/img/' + p.img + '" alt="" style="width:220px;height:130px;object-fit:cover;border-radius:8px;margin-bottom:10px"><b>' + p.name + '</b>' + p.loc + '<br><a href="' + p.url + '"' + (p.internal ? '' : ' target="_blank" rel="noopener"') + '>' + (p.internal ? 'Detail projektu →' : 'Web projektu ↗') + '</a>');
				b.push([p.lat, p.lng]);
			});
			m.fitBounds(b, { padding: [60, 60] });
		}
		[['#auraMap', 'B', 15, [['Prokopské údolí', 50.0418, 14.3478], ['Metro Nové Butovice', 50.0510, 14.3523], ['ZŠ a MŠ', 50.0475, 14.3360], ['Obchody', 50.0465, 14.3300]]], ['#officeMap', 'B', 15, []]].forEach(function (cfg) {
			var el = $(cfg[0]); if (!el) return;
			var c = [+el.getAttribute('data-lat'), +el.getAttribute('data-lng')];
			var mm = L.map(el, { scrollWheelZoom: false }).setView(c, cfg[2]); tiles(mm);
			L.marker(c, { icon: pinIcon(cfg[1]) }).addTo(mm).bindPopup(cfg[0] === '#auraMap' ? '<b>Vila Aura</b>Liběšická, Praha 5' : '<b>BH Group</b>Kancelář');
			cfg[3].forEach(function (p, k) { L.marker([p[1], p[2]], { icon: pinIcon(k + 1, true), title: p[0] }).addTo(mm).bindPopup('<b>' + p[0] + '</b>'); });
			if (cfg[3].length) mm.fitBounds([c].concat(cfg[3].map(function (p) { return [p[1], p[2]]; })), { padding: [50, 50] });
		});
	}
	if (window.L) maps(); else window.addEventListener('load', maps);
})();
