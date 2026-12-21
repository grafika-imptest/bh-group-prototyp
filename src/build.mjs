// Sestaví statický prototyp BH Group do public/.  Spuštění: node src/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const V = Date.now().toString(36);

/* ------------------------------------------------------------------ ikony */
const I = {
	arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
	ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
	pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
	phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
	mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
	x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
	prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
	next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
	pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
	check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
	home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/></svg>',
	talk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/></svg>',
	chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
	shake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2l-3-3m2 1 2.5 2.5a1.4 1.4 0 0 0 2-2L14 11.4 12 9.5 9.5 12a1.4 1.4 0 0 1-2-2l3.4-3.4a2.8 2.8 0 0 1 3.4-.4L21 10M3 10l4.5-4.5a2.8 2.8 0 0 1 2-.8M3 10l7 7"/></svg>',
	column: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 21h18M4 7h16M12 3 4 7M12 3l8 4M6 7v11M10 7v11M14 7v11M18 7v11M4 18h16"/></svg>',
	leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7"/></svg>',
	sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
	heat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 3c-2 3 2 4 0 7M12 3c-2 3 2 4 0 7M16 3c-2 3 2 4 0 7M3 14h18v6H3z"/></svg>',
	window: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/></svg>',
	car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/></svg>',
	door: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="15" cy="12" r=".8" fill="currentColor"/></svg>',
	cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4h2l2.5 11h11L21 7H6.2"/><circle cx="9" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/></svg>',
	cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V8ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2"/></svg>',
	school: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
	health: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
	tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 22v-6M12 2 6 10h3l-4 6h14l-4-6h3L12 2Z"/></svg>',
	metro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/></svg>',
	in: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 9h3v11H5zM6.5 3.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM10 9h3v1.6c.5-.9 1.7-1.8 3.4-1.8 3.3 0 3.6 2.1 3.6 4.9V20h-3v-5.6c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-3V9Z"/></svg>',
	fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8V6.5c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.4 2 10.5 3.6 10.5 6.2V8H8v3.2h2.5V22H14V11.2h2.6L17 8h-3Z"/></svg>',
	ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
};

/* ------------------------------------------------------------------ data */
const PROJECTS = [
	{ id: 'aura', name: 'Vila Aura', loc: 'Liběšická, Praha 5 – Stodůlky', city: 'praha', claim: 'Byty s energií přírody.', img: 'p-aura.jpg', url: 'vila-aura.html', internal: true, status: 'V prodeji', facts: [['10', 'bytů'], ['1+kk – 5+kk', ''], ['třída A', 'energie']], text: 'Solitérní vila na okraji Prokopského údolí. Deset bytů s vlastním vstupem, zahrady, fotovoltaika a tepelné čerpadlo v každém bytě.', lat: 50.0442, lng: 14.3331, from: '5,9 mil.' },
	{ id: 'zlichov', name: 'Zlíchovské výhledy', loc: 'Praha 5 – Zlíchov', city: 'praha', claim: 'Výhled, který si necháte.', img: 'p-zlichov.jpg', url: 'https://zlichovskevyhledy.cz/', status: 'V prodeji', facts: [['Revitalizace', 'činžovních domů'], ['Praha 5', '']], text: 'Obnova historické uliční fronty pod Barrandovskými skalami. Původní fasády, nové technologie a byty s výhledem na Vltavu.', lat: 50.0496, lng: 14.4069 },
	{ id: 'jedlova', name: 'Bytový dům Jedlová', loc: 'Jedlová, Plzeň', city: 'plzen', claim: 'Bydlení s charakterem.', img: 'p-jedlova.jpg', url: 'https://jedlova-plzen.cz/', status: 'V prodeji', facts: [['Novostavba', ''], ['Plzeň', '']], text: 'Městský dům s čistou architekturou, který doplňuje stávající zástavbu a nabízí byty s lodžiemi a garážovým stáním.', lat: 49.7612, lng: 13.3995 },
	{ id: 'kovarska', name: 'Rezidence Kovářská–Poděbradova', loc: 'Kovářská / Poděbradova, Plzeň', city: 'plzen', claim: 'Byty v srdci Plzně.', img: 'p-kovarska.jpg', url: 'https://bytykovarska-podebradova.cz/', status: 'V prodeji', facts: [['Nároží', 'v centru'], ['Komerční parter', '']], text: 'Nárožní rezidence pár minut od náměstí Republiky. Byty s balkony, komerční parter a podzemní parkování.', lat: 49.7419, lng: 13.3843 },
	{ id: 'klinovec', name: 'Rezidence Klínovec', loc: 'Háj 104, Loučná pod Klínovcem', city: 'hory', claim: 'Klid hor. Domov pro život.', img: 'p-klinovec.jpg', url: 'https://rezidenceklinovec.cz/', status: 'V prodeji', facts: [['Krušné hory', ''], ['Ski areál', 'v docházce']], text: 'Horské apartmány pod Klínovcem — pro vlastní rekreaci i k pronájmu. Sjezdovky, běžkařské trasy a cyklostezky za domem.', lat: 50.4222, lng: 12.9849 },
];

const UNITS = [
	// floor: pp = 1. PP (zahradní byty v suterénu), np1, np2
	{ n: '01', code: 'A-01', disp: '1+kk', area: 38.4, price: 5900000, st: 'free', floor: 'pp', extra: 'Předzahrádka 24 m²', img: 'aura-g10.jpg' },
	{ n: '02', code: 'A-02', disp: '2+kk', area: 54.7, price: 8200000, st: 'sold', floor: 'pp', extra: 'Zahrada 61 m²', img: 'aura-g09.jpg' },
	{ n: '03', code: 'A-03', disp: '2+kk', area: 58.1, price: 8900000, st: 'free', floor: 'np1', extra: 'Terasa 12 m² + zahrada 48 m²', img: 'aura-g09.jpg' },
	{ n: '04', code: 'A-04', disp: '3+kk', area: 76.3, price: 11400000, st: 'reserved', floor: 'np1', extra: 'Terasa 18 m² + zahrada 72 m²', img: 'aura-g11.jpg' },
	{ n: '05', code: 'A-05', disp: '3+kk', area: 79.8, price: 11900000, st: 'free', floor: 'np1', extra: 'Terasa 21 m² + zahrada 86 m²', img: 'aura-g10.jpg' },
	{ n: '06', code: 'A-06', disp: '4+kk', area: 112.5, price: 16800000, st: 'free', floor: 'np1', extra: 'Mezonet, terasa 26 m²', label: 'mezonet', img: 'aura-g11.jpg' },
	{ n: '07', code: 'A-07', disp: '3+kk', area: 81.2, price: 12600000, st: 'sold', floor: 'np2', extra: 'Balkon 9 m²', img: 'aura-g10.jpg' },
	{ n: '08', code: 'A-08', disp: '4+kk', area: 98.4, price: 15200000, st: 'free', floor: 'np2', extra: 'Terasa 31 m²', img: 'aura-g09.jpg' },
	{ n: '09', code: 'A-09', disp: '4+kk', area: 124.9, price: null, st: 'free', floor: 'np2', extra: 'Mezonet, terasa 34 m²', label: 'mezonet', img: 'aura-g11.jpg' },
	{ n: '10', code: 'A-10', disp: '5+kk', area: 148.6, price: null, st: 'reserved', floor: 'np2', extra: 'Penthouse, střešní terasa 58 m²', label: 'penthouse', img: 'aura-g10.jpg' },
];
const FLOORS = { pp: '1. PP – zahradní byty', np1: '1. NP', np2: '2. NP' };
const ST = { free: 'Volný', reserved: 'Rezervováno', sold: 'Prodáno' };

const NEWS = [
	{ slug: 'nova-akvizice-v-srdci-prahy', date: '12. března 2026', tag: 'Akvizice', t: 'Nová akvizice v srdci Prahy', p: 'Uzavřeli jsme smlouvu o koupi dalšího historického činžovního domu na Novém Městě, který projde kompletní revitalizací.', img: 'news-1.jpg', body: 'Dům z roku 1908 nabídne po rekonstrukci dvacet jedna bytových jednotek a komerční parter. Fasáda s původní štukovou výzdobou projde restaurováním, dvorní trakt doplníme o nové lodžie a výtah.' },
	{ slug: 'pokrok-na-stavbe-rezidence', date: '12. března 2026', tag: 'Výstavba', t: 'Pokrok na stavbě Rezidence', p: 'Stavební práce pokračují podle harmonogramu. Úspěšně jsme dokončili hrubou stavbu a přecházíme k interiérovým úpravám.', img: 'news-2.jpg', body: 'Na stavbě teď pracují profese rozvodů a suché výstavby. V dubnu začne montáž oken a v létě dokončení fasády. Termín kolaudace držíme.' },
	{ slug: 'dokoncili-jsme-rekonstrukci-v-karline', date: '20. ledna 2026', tag: 'Dokončeno', t: 'Dokončili jsme rekonstrukci v Karlíně', p: 'Po osmnácti měsících předáváme klientům zrekonstruovaný činžovní dům v Karlíně.', img: 'about-hero.jpg', body: 'Dům prošel kompletní obnovou od základů po střechu. Zachovali jsme původní schodiště, dlažby i štukové stropy a doplnili moderní technologie.' },
	{ slug: 'vysledky-fondu-za-rok-2025', date: '15. prosince 2025', tag: 'Investice', t: 'Výsledky fondu za rok 2025', p: 'Uzavřeli jsme rok s výnosem nad plánem. Portfolio se rozrostlo o tři nemovitosti.', img: 'invest-hero.jpg', body: 'Fond v roce 2025 rozšířil portfolio o tři nemovitosti v Praze a Plzni. Podrobné výsledky najdou investoři ve výroční zprávě.' },
];

const TEAM = [
	['Richard Dvořák', 'CEO'], ['Marek Horák', 'Vedoucí akvizic'], ['Lucie Benešová', 'Projektová manažerka'],
	['Jana Nováková', 'Finanční oddělení'], ['Petra Svobodová', 'Asistentka ředitele'], ['Jiří Mádl', 'Grafika a fotografie'],
];

const FAQ = [
	['Jak dlouho trvá obnova jedné budovy?', 'Záleží na stavu objektu a na tom, v jakém je památkovém režimu. U běžné rekonstrukce bytového domu počítejte v řádu měsíců, u budov s historickou hodnotou je to obvykle déle — část času zabere příprava projektu a jednání s dotčenými orgány.'],
	['Prodáváte i jednotlivé byty?', 'Ano. U projektů, které jsou ve fázi prodeje, najdete v detailu konkrétní jednotky včetně dispozic a dostupnosti. Pokud je projekt vyprodaný, rádi vás upozorníme, až se uvolní další.'],
	['Jak probíhá rezervace jednotky?', 'Po prohlídce a odsouhlasení podmínek následuje rezervační smlouva, na ni navazuje smlouva o smlouvě budoucí a nakonec kupní smlouva. Celým procesem vás provedeme a všechny dokumenty vám dopředu vysvětlíme.'],
	['Pomůžete s financováním?', 'Sami úvěry neposkytujeme, ale máme zkušenost s tím, co banky u našich projektů potřebují, a umíme vás nasměrovat na partnery, kteří financování řeší denně. Podklady k nemovitosti pro banku připravíme.'],
	['Jak vybíráte budovy, do kterých jdete?', 'Sledujeme lokalitu, technický stav a architektonickou hodnotu. Zajímá nás, jestli má budova příběh, který stojí za zachování, a zda dává smysl i ekonomicky. Každý objekt prochází prověrkou právního stavu a odborným posouzením.'],
	['Jaké investiční příležitosti nabízíte?', 'Pracujeme s nemovitostmi, které mají reálnou hodnotu a potenciál dlouhodobého zhodnocení — činžovní domy k obnově, rezidenční projekty i komerční prostory. Podoba spolupráce se liší podle fáze projektu.'],
];

/* ------------------------------------------------------------- helpers */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = (v) => (v == null ? 'Cena na vyžádání' : v.toLocaleString('cs-CZ').replace(/\s/g, '\u00a0') + '\u00a0Kč');
const initials = (n) => n.split(' ').map((p) => p[0]).join('');
const img = (f, alt, attrs = '') => `<img src="assets/img/${f}" alt="${esc(alt)}" loading="lazy" decoding="async" ${attrs}>`;

const NAV = [
	['index.html', 'Úvod'],
	['projekty.html', 'Projekty'],
	['vila-aura.html', 'Vila Aura'],
	['pro-investory.html', 'Pro investory'],
	['o-nas.html', 'O nás'],
	['aktuality.html', 'Aktuality'],
	['kontakty.html', 'Kontakt'],
];

function header(active, { solid = false } = {}) {
	return `
<a class="skip" href="#main">Přeskočit na obsah</a>
<header class="nav${solid ? ' nav--solid' : ''}" id="nav">
	<div class="w w--wide nav__in">
		<a class="nav__logo" href="index.html" aria-label="BH Group – úvod">
			<img class="l-light" src="assets/img/logo-light.png" alt="BH Group" width="640" height="327">
			<img class="l-dark" src="assets/img/logo.png" alt="" width="640" height="327">
		</a>
		<nav class="nav__menu" aria-label="Hlavní navigace">
			${NAV.slice(1).map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
		</nav>
		<div class="nav__acts">
			<a class="nav__tel" href="tel:+420123456789">${I.phone}+420 123 456 789</a>
			<a class="btn btn--gold btn--sm" href="projekty.html#nabidka">Nabídka bytů</a>
			<button class="burger" type="button" aria-label="Otevřít menu" aria-expanded="false" aria-controls="oc" data-menu><span></span></button>
		</div>
	</div>
</header>
<div class="oc" id="oc" aria-hidden="true" inert>
	<div class="oc__bg" data-menu-close></div>
	<aside class="oc__panel" role="dialog" aria-modal="true" aria-label="Menu">
		<div class="oc__top"><img src="assets/img/logo-light.png" alt="BH Group"><button class="oc__close" type="button" aria-label="Zavřít menu" data-menu-close>${I.x}</button></div>
		<nav class="oc__list" aria-label="Menu">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
		<div class="oc__projects">
			<span class="eyebrow">Projekty v prodeji</span>
			${PROJECTS.map((p) => `<a href="${p.url}"${p.internal ? '' : ' target="_blank" rel="noopener"'}>${p.name}<span>${p.loc.split(',').pop().trim()}</span></a>`).join('')}
		</div>
		<div class="oc__foot">
			<a class="t" href="tel:+420123456789">+420 123 456 789</a>
			<a class="t" href="mailto:info@bhgroup.cz">info@bhgroup.cz</a>
		</div>
	</aside>
</div>`;
}

function leadForm(title = 'Máte zájem? <em>Ozveme se vám.</em>', perex = 'Vyplňte pár údajů a do jednoho pracovního dne se vám ozve člověk z našeho týmu — ne automat.', person = ['Marek Horák', 'Vedoucí akvizic a prodeje'], presetType = '') {
	const types = ['Byt', 'Dům', 'Komerční prostor', 'Investice do fondu'];
	return `
<section class="sec" id="kontakt-form" aria-labelledby="lf-h">
	<div class="w">
		<div class="lead-box rv">
			<div class="lead-box__aside on-dark">
				<span class="eyebrow">Kontakt</span>
				<h2 class="h2" id="lf-h">${title}</h2>
				<p class="lead">${perex}</p>
				<ul class="ticks small" style="color:#cfc8bc">
					<li>Osobní schůzka v kanceláři nebo přímo na stavbě</li>
					<li>Kompletní podklady k projektu a financování</li>
					<li>Bez závazku a bez spamu</li>
				</ul>
				<div class="person">
					<div class="avatar">${initials(person[0])}</div>
					<div><b>${person[0]}</b><span>${person[1]}</span><a href="tel:+420123456789">+420 123 456 789</a><a href="mailto:info@bhgroup.cz">info@bhgroup.cz</a></div>
				</div>
			</div>
			<form class="lead-box__form" data-steps novalidate>
				<ol class="steps" aria-hidden="true"><li class="is-on">Vaše údaje</li><li>Co hledáte</li><li>Firma</li><li>Schůzka</li></ol>
				<fieldset class="step is-on" style="border:0;padding:0;margin:0">
					<div class="step__h"><span class="h3">Začněme tím, kdo jste</span><span class="muted small">Krok 1 ze 4</span></div>
					<div class="field"><label for="f-name">Vaše jméno</label><input id="f-name" name="name" autocomplete="name" required><span class="err">Vyplňte prosím jméno.</span></div>
					<div class="grid2">
						<div class="field"><label for="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autocomplete="email" required><span class="err">Zadejte platný e-mail.</span></div>
						<div class="field"><label for="f-tel">Telefon</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" placeholder="+420"></div>
					</div>
				</fieldset>
				<fieldset class="step" style="border:0;padding:0;margin:0">
					<div class="step__h"><span class="h3">Co vás zajímá?</span><span class="muted small">Krok 2 ze 4 — podle toho vybereme vhodné příležitosti</span></div>
					<div class="field"><span>Typ</span><div class="opts">${types.map((t, i) => `<label class="opt"><input type="radio" name="type" value="${t}"${(presetType ? t === presetType : i === 0) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>
					<div class="grid2">
						<div class="field"><label for="f-proj">Projekt</label><select id="f-proj" name="project"><option value="">Zatím nevím</option>${PROJECTS.map((p) => `<option${p.id === 'aura' && presetType === 'Byt' ? ' selected' : ''}>${p.name}</option>`).join('')}</select></div>
						<div class="field"><label for="f-budget">Rozpočet</label><select id="f-budget" name="budget"><option>Nevybráno</option><option>do 5 mil. Kč</option><option>5–15 mil. Kč</option><option>15–50 mil. Kč</option><option>nad 50 mil. Kč</option></select></div>
					</div>
				</fieldset>
				<fieldset class="step" style="border:0;padding:0;margin:0">
					<div class="step__h"><span class="h3">Zastupujete firmu?</span><span class="muted small">Krok 3 ze 4 — nepovinné, vyplňte, pokud kupujete nebo investujete na firmu</span></div>
					<div class="field"><label for="f-co">Název firmy</label><input id="f-co" name="company" autocomplete="organization"></div>
					<div class="grid2">
						<div class="field"><label for="f-ico">IČO</label><input id="f-ico" name="ico" inputmode="numeric"></div>
						<div class="field"><label for="f-pos">Vaše pozice</label><input id="f-pos" name="position"></div>
					</div>
				</fieldset>
				<fieldset class="step" style="border:0;padding:0;margin:0">
					<div class="step__h"><span class="h3">Kde a kdy se potkáme?</span><span class="muted small">Krok 4 ze 4</span></div>
					<div class="grid2">
						<div class="field"><label for="f-place">Místo</label><select id="f-place" name="place"><option>Kancelář BH Group</option><option>Přímo na projektu</option><option>Online hovor</option></select></div>
						<div class="field"><label for="f-date">Preferovaný termín</label><input id="f-date" name="date" type="date"></div>
					</div>
					<div class="field"><label for="f-msg">Zpráva</label><textarea id="f-msg" name="msg" placeholder="Zajímá vás něco konkrétního?"></textarea></div>
					<div class="field"><label class="check"><input type="checkbox" name="gdpr" required><span>Souhlasím se <a href="#">zpracováním osobních údajů</a>.</span></label><span class="err">Bez souhlasu vás nemůžeme kontaktovat.</span></div>
				</fieldset>
				<div class="done" role="status">
					<div class="done__i">${I.check}</div>
					<span class="h3">Děkujeme, máme to.</span>
					<p class="muted">Ozveme se vám do jednoho pracovního dne. <br>(Prototyp — formulář nic neodesílá.)</p>
				</div>
				<div class="form-nav">
					<button type="button" class="btn btn--line btn--sm" data-prev hidden>Zpět</button>
					<button type="button" class="btn" data-next style="margin-left:auto">Pokračovat ${I.arrow}</button>
				</div>
			</form>
		</div>
	</div>
</section>`;
}

const footer = () => `
<footer class="foot">
	<div class="w">
		<div class="foot__top">
			<div class="foot__brand">
				<img src="assets/img/logo-light.png" alt="BH Group" loading="lazy">
				<p>Hledáme nemovitosti s potenciálem a vracíme jim nový život. Stavíme s respektem k historii — v Praze, Plzni a na horách.</p>
				<div class="social"><a href="#" aria-label="LinkedIn">${I.in}</a><a href="#" aria-label="Facebook">${I.fb}</a><a href="#" aria-label="Instagram">${I.ig}</a></div>
			</div>
			<div><h4>Projekty</h4><ul>${PROJECTS.map((p) => `<li><a href="${p.url}"${p.internal ? '' : ' target="_blank" rel="noopener"'}>${p.name}</a></li>`).join('')}</ul></div>
			<div><h4>BH Group</h4><ul>${NAV.slice(3).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="projekty.html#faq">Časté dotazy</a></li></ul></div>
			<div><h4>Kontakt</h4><ul>
				<li class="foot__big"><a href="tel:+420123456789">+420 123 456 789</a></li>
				<li class="foot__big"><a href="mailto:info@bhgroup.cz">info@bhgroup.cz</a></li>
				<li>Název ulice 12/123<br>123 45 Název města</li>
				<li>IČ 123456 · DIČ CZ123456</li>
			</ul></div>
		</div>
		<div class="foot__bottom">
			<span>© 2026 BH Group. Všechna práva vyhrazena.</span>
			<nav><a href="#">Zpracování osobních údajů</a><a href="#">Cookies</a><a href="https://www.impnet.cz/" target="_blank" rel="noopener">Web: IMPnet</a></nav>
		</div>
	</div>
</footer>
<div class="proto"><i></i>Prototyp<span>&nbsp;· šablona Brave Development · obsah a ceny ilustrativní</span></div>`;

function page({ file, title, desc, active, body, solid = false, extraHead = '', extraFoot = '', bodyClass = '' }) {
	const html = `<!DOCTYPE html>
<html lang="cs" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#16181b">
<link rel="icon" href="assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Poppins:wght@400;500;600&display=swap">
<link rel="stylesheet" href="assets/css/site.css?v=${V}">
${extraHead}
<script>document.documentElement.classList.replace('no-js','js')</script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${header(active, { solid })}
<main id="main">
${body}
</main>
${footer()}
${extraFoot}
<script src="assets/js/site.js?v=${V}" defer></script>
</body>
</html>
`;
	const out = join(ROOT, file);
	mkdirSync(dirname(out), { recursive: true });
	writeFileSync(out, html);
	console.log('✓', file);
}

const LEAFLET_CSS = '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="">';
const LEAFLET_JS = '<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossorigin="" defer></script>';

/* ---------------------------------------------------------- komponenty */
function projectCard(p, variant = '', i = 0) {
	const target = p.internal ? '' : ' target="_blank" rel="noopener"';
	const free = UNITS.filter((u) => u.st === 'free').length;
	return `
<article class="pcard ${variant} rv" style="--d:${(i % 3) * 0.08}s" data-city="${p.city}">
	<div class="pcard__img">${img(p.img, p.name)}
		<div class="pcard__badges"><span class="badge"><i></i>${p.status}</span>${p.internal ? '<span class="badge badge--gold">Nový projekt</span>' : ''}</div>
	</div>
	<div class="pcard__body">
		<span class="pcard__loc">${I.pin}${p.loc}</span>
		<h3 class="pcard__t"><a class="pcard__link" href="${p.url}"${target}>${p.name}</a></h3>
		<p class="pcard__claim">${p.claim}</p>
		${variant === 'pcard--xl' ? `<p class="muted">${p.text}</p>
		<div class="pcard__units"><div><b>${free}</b><span>volných bytů</span></div><div><b>38–149</b><span>m² plochy</span></div><div><b>${p.from}</b><span>Kč — cena od</span></div></div>` : `<p class="muted small">${p.text}</p>`}
		<div class="pcard__foot">
			<span class="pcard__ext">${p.internal ? 'Detail projektu' : 'Web projektu'}</span>
			<span class="pcard__go">${p.internal ? I.arrow : I.ext}</span>
		</div>
	</div>
</article>`;
}

const kpiBlock = (items, cls = '') => `<div class="kpis ${cls}">${items.map(([v, s, l, k]) => `<div class="kpi rv">${k ? `<span class="kpi__k">${k}</span>` : ''}<span class="kpi__v"><span data-count="${v}">${v}</span>${s ? `<small>${s}</small>` : ''}</span><span class="kpi__l">${l}</span></div>`).join('')}</div>`;

function newsCards(list) {
	return `<div class="news">${list.map((n, i) => `
	<article class="ncard rv" style="--d:${i * 0.08}s">
		<div class="ncard__img">${img(n.img, '')}</div>
		<div class="ncard__meta"><b>${n.tag}</b><span>${n.date}</span></div>
		<h3 class="ncard__t"><a href="aktuality/${n.slug}.html">${n.t}</a></h3>
		<p>${n.p}</p>
	</article>`).join('')}</div>`;
}

function investBand() {
	return `
<section class="sec sec--tight">
	<div class="w">
		<div class="invest rv">
			<div class="invest__body on-dark">
				<span class="eyebrow">Investiční příležitosti</span>
				<h2 class="h2">Investujte s námi do hodnoty, <em>která roste</em></h2>
				<p class="lead">Vaše peníze pracují na rekonstrukcích činžovních domů v centrech měst — přes konkrétní nemovitost, nebo prostřednictvím našeho investičního fondu SICAV.</p>
				<div class="invest__nums"><div><b class="gold-text">až 8 %</b><span>cílené zhodnocení p.a.</span></div><div><b>1 mil. Kč</b><span>minimální vstup</span></div><div><b>27</b><span>dokončených projektů</span></div></div>
				<div class="hero__acts"><a class="btn btn--gold" href="pro-investory.html">Pro investory ${I.arrow}</a><a class="btn btn--light" href="pro-investory.html#kontakt-form">Domluvit schůzku</a></div>
				<p class="fineprint">Cílené zhodnocení není zaručené. Hodnota investice může kolísat. Prototyp — údaje jsou ilustrativní.</p>
			</div>
			<div class="invest__img">${img('invest-2.jpg', 'Schůzka s investorem v historickém interiéru')}</div>
		</div>
	</div>
</section>`;
}

function phero({ eyebrow, title, lead, bg, crumbs }) {
	return `
<section class="phero">
	<div class="phero__bg">${img(bg, '', 'fetchpriority="high" loading="eager"')}</div>
	<div class="w"><div class="phero__in">
		<ol class="crumbs"><li><a href="index.html">Úvod</a></li><li>${crumbs}</li></ol>
		<span class="eyebrow">${eyebrow}</span>
		<h1 class="h1">${title}</h1>
		${lead ? `<p class="lead">${lead}</p>` : ''}
	</div></div>
</section>`;
}

const VALUES = [
	[I.column, 'Respekt k historii', 'Zachováváme to, co má hodnotu — fasády, schodiště, štuky — a doplňujeme technologie v současné kvalitě.'],
	[I.talk, 'Jasná komunikace', 'Víte vždy, kde se projekt nachází a co se děje. Bez drobného písma.'],
	[I.chart, 'Reálné výnosy', 'Investice do konkrétních domů s jasným výsledkem a pravidelným reportingem.'],
	[I.shake, 'Partneři, kterým věříme', 'Pracujeme s architekty, památkáři a stavebními firmami, které rozumí trpělivosti.'],
];
const valuesBlock = () => `<div class="vals">${VALUES.map(([i, t, p], k) => `<div class="val rv" style="--d:${k * 0.06}s"><span class="val__i">${i}</span><h3 class="h4">${t}</h3><p>${p}</p></div>`).join('')}</div>`;

/* ============================================================== STRÁNKY */

/* --- Úvod -------------------------------------------------------------- */
page({
	file: 'index.html', active: 'index.html',
	title: 'BH Group — developer, který staví s respektem k historii',
	desc: 'BH Group hledá nemovitosti s potenciálem a vrací jim nový život. Nové byty v Praze, Plzni a na horách. Investiční příležitosti od 1 mil. Kč.',
	body: `
<section class="hero">
	<div class="hero__media">
		<video id="heroVideo" autoplay muted loop playsinline preload="auto" poster="assets/img/hero-poster.jpg" aria-hidden="true"><source src="assets/video/hero.mp4" type="video/mp4"></video>
	</div>
	<div class="w w--wide hero__in">
		<div class="hero__copy">
			<span class="eyebrow">BH Group · developer · Praha &amp; Plzeň</span>
			<h1 class="h1">Stavíme s respektem <em>k&nbsp;historii</em></h1>
			<p class="hero__lead">Hledáme nemovitosti s potenciálem a vracíme jim nový život. Každý projekt je příležitostí zachovat minulost a vytvořit budoucnost.</p>
			<div class="hero__acts">
				<a class="btn btn--gold" href="projekty.html">Naše projekty ${I.arrow}</a>
				<a class="btn btn--light" href="pro-investory.html">Investovat s námi</a>
			</div>
		</div>
		<form class="srch" action="projekty.html" aria-label="Rychlé vyhledávání bydlení">
			<label class="srch__f"><span>Lokalita</span><select name="lokalita"><option value="">Všechny lokality</option><option value="praha">Praha</option><option value="plzen">Plzeň</option><option value="hory">Hory</option></select></label>
			<label class="srch__f"><span>Dispozice</span><select name="dispozice"><option value="">Všechny</option><option>1+kk</option><option>2+kk</option><option>3+kk</option><option>4+kk</option><option>5+kk</option></select></label>
			<label class="srch__f"><span>Cena</span><select name="cena"><option value="">Bez omezení</option><option value="8">do 8 mil. Kč</option><option value="12">do 12 mil. Kč</option><option value="17">do 17 mil. Kč</option></select></label>
			<label class="srch__f"><span>Stav</span><select name="stav"><option value="free">Volné</option><option value="">Vše</option></select></label>
			<button class="btn btn--gold srch__go" type="submit">Hledat ${I.arrow}</button>
		</form>
	</div>
	<div class="hero__ctrl"><span class="hero__scroll"><i></i>Scroll</span><button type="button" data-video-toggle aria-label="Pozastavit video">${I.pause}</button></div>
</section>

<section class="sec sec--white" aria-labelledby="kpi-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Základní ukazatele</span><h2 class="h2" id="kpi-h">Čísla, která <em>mluví za nás</em></h2></div>
			<div class="head__aside"><p class="lead">Dvanáct let obnovujeme domy, které by jinak chátraly, a stavíme nové tam, kde dávají smysl. Portfolio roste každý rok — stejně jako důvěra investorů.</p></div>
		</div>
		${kpiBlock([['12', 'let', 'na trhu s rezidenčními nemovitostmi'], ['27', '', 'dokončených developerských projektů'], ['2,4', 'mld. Kč', 'hodnota spravovaného majetku'], ['340', '+', 'investorů, kteří nám svěřili prostředky']])}
	</div>
</section>

<section class="sec" id="projekty" aria-labelledby="pr-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Portfolio</span><h2 class="h2" id="pr-h">Projekty <em>v prodeji</em></h2></div>
			<div class="head__aside">
				<p class="lead">Od solitérní vily v Praze po horské apartmány pod Klínovcem. Každý dům má svůj příběh.</p>
				<div class="chips" role="group" aria-label="Filtr lokality" data-filter="#home-projects">
					<button class="chip is-on" type="button" data-f="">Vše <b>5</b></button><button class="chip" type="button" data-f="praha">Praha <b>2</b></button><button class="chip" type="button" data-f="plzen">Plzeň <b>2</b></button><button class="chip" type="button" data-f="hory">Hory <b>1</b></button>
				</div>
			</div>
		</div>
		<div class="projects" id="home-projects">
			${projectCard(PROJECTS[0], 'pcard--xl')}
			${PROJECTS.slice(1).map((p, i) => projectCard(p, 'pcard--lg', i)).join('')}
		</div>
		<div style="display:flex;justify-content:center;margin-top:56px"><a class="btn btn--line" href="projekty.html">Všechny projekty a mapa ${I.arrow}</a></div>
	</div>
</section>

<section class="sec sec--dark" aria-labelledby="aura-h">
	<div class="w">
		<div class="split">
			<div class="split__media rv">${img('aura-g08.jpg', 'Vila Aura — pohled ze zahrady', 'style="aspect-ratio:4/5"')}
				<div class="split__badge"><b class="gold-text">A</b><span>energetická třída — tepelné čerpadlo + FVE 10,8 kWp</span></div>
			</div>
			<div class="split__body rv" style="--d:.1s">
				<span class="eyebrow">Novinka · Praha 5 – Stodůlky</span>
				<h2 class="h2" id="aura-h">Vila Aura. <em>Byty s energií přírody.</em></h2>
				<p class="lead">Deset bytů od 1+kk po penthouse v solitérní vile na okraji Prokopského údolí. Každý byt má vlastní vstup, sklep a garážové stání, přízemní byty i zahradu.</p>
				<ul class="ticks" style="color:#ddd6ca"><li>Podlahové vytápění s tepelným čerpadlem v každém bytě</li><li>Fotovoltaika 10,8 kWp a okna s izolačním trojsklem</li><li>Metro B v docházce, do centra za 15 minut</li></ul>
				<div class="hero__acts"><a class="btn btn--gold" href="vila-aura.html#vyber">Vybrat byt ${I.arrow}</a><a class="btn btn--light" href="vila-aura.html">Detail projektu</a></div>
			</div>
		</div>
	</div>
</section>

<section class="sec sec--white" aria-labelledby="val-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Proč BH Group</span><h2 class="h2" id="val-h">Dům má mít <em>budoucnost</em> i minulost</h2></div>
			<div class="head__aside"><p class="lead">Hledáme budovy s příběhem a vracíme jim smysl. Historické prvky obnovujeme, technologie doplňujeme tak, aby dům obstál dalších několik desítek let.</p><a class="link" href="o-nas.html">Poznejte nás ${I.arrow}</a></div>
		</div>
		${valuesBlock()}
	</div>
</section>

${investBand()}

<section class="sec" aria-labelledby="news-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Aktuálně</span><h2 class="h2" id="news-h">Novinky z <em>BH Group</em></h2></div>
			<div class="head__aside"><p class="lead">Postup na stavbách, dokončené rekonstrukce, nové akvizice a výsledky našich investic.</p><a class="link" href="aktuality.html">Všechny články ${I.arrow}</a></div>
		</div>
		${newsCards(NEWS.slice(0, 3))}
	</div>
</section>

${leadForm()}`,
});

/* --- Projekty ----------------------------------------------------------- */
page({
	file: 'projekty.html', active: 'projekty.html',
	title: 'Developerské projekty | BH Group',
	desc: 'Aktuálně nabízené developerské projekty BH Group — Vila Aura, Zlíchovské výhledy, Jedlová, Kovářská–Poděbradova a Rezidence Klínovec.',
	extraHead: LEAFLET_CSS, extraFoot: LEAFLET_JS,
	body: `
${phero({ eyebrow: 'Projekty', title: 'Developerské <em>projekty</em>', lead: 'Moderní byty i obnovené činžovní domy v atraktivních lokalitách. U každého projektu najdete vizualizace, dispozice jednotek i možnosti financování.', bg: 'projects-hero.jpg', crumbs: 'Projekty' })}

<section class="sec" id="nabidka" aria-labelledby="pp-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Portfolio</span><h2 class="h2" id="pp-h">Vyberte si <em>projekt</em></h2></div>
			<div class="head__aside">
				<p class="lead" data-search-note>Filtrujte podle lokality. Detail Vily Aury máte přímo zde, ostatní projekty mají vlastní web.</p>
				<div class="chips" role="group" aria-label="Filtr lokality" data-filter="#all-projects">
					<button class="chip is-on" type="button" data-f="">Vše <b>5</b></button><button class="chip" type="button" data-f="praha">Praha <b>2</b></button><button class="chip" type="button" data-f="plzen">Plzeň <b>2</b></button><button class="chip" type="button" data-f="hory">Hory <b>1</b></button>
				</div>
			</div>
		</div>
		<div class="projects" id="all-projects">
			${projectCard(PROJECTS[0], 'pcard--xl')}
			${PROJECTS.slice(1).map((p, i) => projectCard(p, 'pcard--lg', i)).join('')}
		</div>
	</div>
</section>

<section class="sec sec--white" aria-labelledby="map-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Mapa projektů</span><h2 class="h2" id="map-h">Kde <em>stavíme</em></h2></div>
			<div class="head__aside"><p class="lead">Praha, Plzeň a Krušné hory. Klikněte na značku a přejděte na projekt.</p></div>
		</div>
		<div class="map map--tall rv" id="projectsMap" data-projects='${esc(JSON.stringify(PROJECTS.map((p, i) => ({ n: i + 1, name: p.name, loc: p.loc, url: p.url, lat: p.lat, lng: p.lng, internal: !!p.internal, img: p.img }))))}'></div>
	</div>
</section>

<section class="sec" id="faq" aria-labelledby="faq-h">
	<div class="w">
		<div class="split" style="align-items:start">
			<div class="head__t" style="position:sticky;top:120px">
				<span class="eyebrow">Otázky</span>
				<h2 class="h2" id="faq-h">Časté <em>dotazy</em></h2>
				<p class="lead">Odpovědi na nejčastější dotazy o našich projektech a spolupráci. Nenašli jste odpověď? Napište nám.</p>
				<div><a class="btn btn--line" href="#kontakt-form">Zeptat se ${I.arrow}</a></div>
			</div>
			<div class="faq">${FAQ.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}<i></i></summary><p>${a}</p></details>`).join('')}</div>
		</div>
	</div>
</section>

${leadForm()}`,
});

/* --- Vila Aura ------------------------------------------------------------ */
const GALLERY = [
	['aura-g08.jpg', 'Vila Aura — pohled ze zahrady s terasami'], ['aura-g06.jpg', 'Uliční fasáda vily'], ['aura-g07.jpg', 'Vjezd ke garážím'],
	['aura-g09.jpg', 'Kuchyň s ostrůvkem'], ['p-aura.jpg', 'Zahradní průčelí s terasami'], ['aura-g10.jpg', 'Obývací pokoj s výstupem na terasu'],
	['aura-g11.jpg', 'Obývací pokoj'], ['aura-g12.jpg', 'Dětský pokoj'], ['aura-g13.jpg', 'Koupelna'],
];
const floorCount = (f) => UNITS.filter((u) => u.floor === f && u.st === 'free').length;

page({
	file: 'vila-aura.html', active: 'vila-aura.html', bodyClass: 'has-mbar',
	title: 'Vila Aura — byty Praha 5 Stodůlky | BH Group',
	desc: 'Vila Aura: 10 bytů od 1+kk po penthouse na okraji Prokopského údolí. Vlastní vstup, zahrady, garáže, energetická třída A.',
	extraHead: LEAFLET_CSS, extraFoot: LEAFLET_JS + `
<div class="modal" id="unitModal" aria-hidden="true"><div class="modal__bg" data-close></div><div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="um-t"><button class="modal__x" type="button" aria-label="Zavřít" data-close>${I.x}</button><div class="modal__plan" id="um-plan"></div><div class="modal__body" id="um-body"></div></div></div>
<div class="lb" id="lb" aria-hidden="true" role="dialog" aria-label="Galerie"><button class="lb__x" type="button" aria-label="Zavřít" data-lb-close>${I.x}</button><div class="lb__stage"><img alt=""></div><div class="lb__bar"><button type="button" data-lb-prev aria-label="Předchozí">${I.prev}</button><span data-lb-count></span><button type="button" data-lb-next aria-label="Další">${I.next}</button></div></div>
<div class="mbar" id="mbar"><a class="btn btn--line" href="tel:+420123456789">${I.phone} Zavolat</a><a class="btn btn--gold" href="#vyber">Volné byty</a></div>
<script>window.UNITS=${JSON.stringify(UNITS.map((u) => ({ ...u, floorName: FLOORS[u.floor], stName: ST[u.st], priceText: money(u.price) })))};</script>`,
	body: `
<section class="xhero">
	<div class="phero__bg">${img('p-aura.jpg', 'Vila Aura — vizualizace', 'fetchpriority="high" loading="eager"')}</div>
	<div class="w w--wide xhero__in">
		<div class="xhero__copy">
			<ol class="crumbs"><li><a href="index.html">Úvod</a></li><li><a href="projekty.html">Projekty</a></li><li>Vila Aura</li></ol>
			<span class="eyebrow">Liběšická · Praha 5 – Stodůlky · v prodeji</span>
			<h1 class="h1">Vila Aura</h1>
			<p class="hero__lead">Deset bytů od 1+kk po penthouse v solitérní vile na okraji Prokopského údolí. Vlastní zahrady, šest garážových stání a energetická třída A.</p>
			<div class="hero__acts"><a class="btn btn--gold" href="#vyber">Volné byty a ceník ${I.arrow}</a><a class="btn btn--light" href="#galerie">Galerie</a></div>
		</div>
		<div class="xhero__facts"><div><b>${UNITS.filter((u) => u.st === 'free').length}/10</b><span>volných bytů</span></div><div><b>488 m²</b><span>započitatelné plochy</span></div><div><b>A</b><span>energetická třída</span></div></div>
	</div>
</section>

<nav class="subnav" aria-label="Sekce projektu">
	<div class="w w--wide subnav__in">
		<span class="subnav__name">Vila Aura</span>
		<div class="subnav__links">
			<a href="#o-projektu">O projektu</a><a href="#vyber">Výběr bytu</a><a href="#galerie">Galerie</a><a href="#standardy">Standardy</a><a href="#lokalita">Lokalita</a><a href="#financovani">Financování</a><a href="#kontakt-form">Kontakt</a>
		</div>
		<a class="btn btn--gold btn--sm" href="#kontakt-form">Mám zájem</a>
	</div>
</nav>

<section class="sec sec--white" id="o-projektu" aria-labelledby="op-h">
	<div class="w">
		<div class="split split--rev">
			<div class="split__media split__media--wide rv">${img('aura-g06.jpg', 'Uliční fasáda Vily Aura', 'style="aspect-ratio:4/3"')}</div>
			<div class="split__body rv">
				<span class="eyebrow">O projektu</span>
				<h2 class="h2" id="op-h">Byty s <em>energií přírody</em></h2>
				<p class="lead">Vila Aura je solitérní dům na okraji Prokopského údolí. Byty mají vlastní vstup a dispozice od 1+kk po penthouse, část z nich je řešená jako mezonet.</p>
				<p class="muted">Dům je navržený jako mimořádně úsporný: podlahové vytápění s tepelným čerpadlem vzduch–voda v každém bytě, fotovoltaika 10,8 kWp na střeše a okna s izolačním trojsklem.</p>
			</div>
		</div>
		<div style="margin-top:clamp(48px,6vw,90px)">${kpiBlock([['10', '', 'bytových jednotek s vlastním vstupem'], ['488', 'm²', 'započitatelné plochy'], ['6', '', 'garážových stání v domě'], ['10,8', 'kWp', 'fotovoltaika na střeše']])}</div>
	</div>
</section>

<section class="sec" id="vyber" aria-labelledby="vy-h">
	<div class="w w--wide">
		<div class="head head--center">
			<div class="head__t"><span class="eyebrow">Interaktivní vizualizace</span><h2 class="h2" id="vy-h">Vyberte si byt <em>přímo v domě</em></h2></div>
			<div class="head__aside"><p class="lead" style="text-align:center">Najeďte na podlaží a klikněte — tabulka níže ukáže jen jeho byty.</p></div>
		</div>
		<div class="viz rv is-hint" id="viz">
			<div class="viz__stage">
				${img('p-aura.jpg', 'Vila Aura — výběr podlaží', 'width="1920" height="1280"')}
				<svg viewBox="0 0 1200 800" preserveAspectRatio="none" role="group" aria-label="Podlaží domu">
					<polygon class="fl" data-floor="np2" tabindex="0" role="button" aria-label="${FLOORS.np2}" points="255,218 555,214 620,206 935,216 1052,246 1052,392 935,402 870,388 520,384 445,378 200,378 200,348 255,344"/>
					<polygon class="fl" data-floor="np1" tabindex="0" role="button" aria-label="${FLOORS.np1}" points="170,384 445,382 520,388 870,392 935,404 1052,394 1052,478 960,548 860,598 805,600 700,640 455,592 455,586 170,556"/>
					<polygon class="fl" data-floor="pp" tabindex="0" role="button" aria-label="${FLOORS.pp}" points="455,592 700,640 805,602 860,600 960,550 1052,480 1052,540 960,648 860,664 805,646 700,690 455,640"/>
				</svg>
				<div class="viz__tip" id="vizTip"></div>
			</div>
			<span class="viz__hint"><i></i>Najeďte na patro a vyberte byt</span>
			<div class="viz__floors" role="group" aria-label="Podlaží">
				${['np2', 'np1', 'pp'].map((f) => `<button type="button" data-floor="${f}">${FLOORS[f].split(' –')[0]}<span>${floorCount(f)} volné</span></button>`).join('')}
			</div>
		</div>

		<div class="w" style="padding:0;margin-top:56px" id="cenik">
			<div class="units__bar">
				<div class="units__filters">
					<div class="units__group"><span>Podlaží</span><div class="chips" data-ufilter="floor"><button class="chip is-on" type="button" data-v="">Vše</button>${Object.entries(FLOORS).reverse().map(([k, v]) => `<button class="chip" type="button" data-v="${k}">${v.split(' –')[0]}</button>`).join('')}</div></div>
					<div class="units__group"><span>Dispozice</span><div class="chips" data-ufilter="disp"><button class="chip is-on" type="button" data-v="">Vše</button>${['1+kk', '2+kk', '3+kk', '4+kk', '5+kk'].map((d) => `<button class="chip" type="button" data-v="${d}">${d}</button>`).join('')}</div></div>
					<div class="units__group"><span>Stav</span><div class="chips" data-ufilter="st"><button class="chip" type="button" data-v="">Vše</button><button class="chip is-on" type="button" data-v="avail">Jen dostupné</button></div></div>
				</div>
				<div class="units__legend"><span class="st">Volný</span><span class="st st--reserved">Rezervováno</span><span class="st st--sold">Prodáno</span></div>
			</div>
			<table class="utable" id="utable">
				<thead><tr><th><button type="button" data-sort="n">Jednotka</button></th><th><button type="button" data-sort="disp">Dispozice</button></th><th>Podlaží</th><th><button type="button" data-sort="area">Plocha</button></th><th>Venkovní plocha</th><th><button type="button" data-sort="price">Cena</button></th><th>Stav</th><th><span class="sr">Detail</span></th></tr></thead>
				<tbody></tbody>
			</table>
			<p class="units__empty" id="uempty" hidden>Vybraným filtrům neodpovídá žádný byt. <button class="link" type="button" data-ureset>Zrušit filtry</button></p>
			<p class="muted small" style="margin-top:16px">Uvedená plocha je započitatelná plocha bytu včetně příslušenství. Ceny jsou uvedeny vč. DPH. Ke každému bytu náleží sklep a garážové stání.</p>
		</div>
	</div>
</section>

<section class="sec sec--white" id="galerie" aria-labelledby="ga-h">
	<div class="w w--wide">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Fotogalerie projektu</span><h2 class="h2" id="ga-h">Podívejte se <em>dovnitř</em></h2></div>
			<div class="head__aside"><p class="lead">Vizualizace exteriéru a interiérů. Světlé materiály, dřevo a velká okna do zahrady.</p></div>
		</div>
		<div class="gal" data-gallery>
			${GALLERY.slice(0, 8).map(([f, a], i) => `<a href="assets/img/${f}" data-i="${i}" aria-label="${esc(a)}">${img(f, a)}${i === 7 ? `<span class="gal__more">+${GALLERY.length - 7} fotografie</span>` : ''}</a>`).join('')}
		</div>
		<script type="application/json" id="galData">${JSON.stringify(GALLERY)}</script>
	</div>
</section>

<section class="sec" id="standardy" aria-labelledby="st-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Standardy</span><h2 class="h2" id="st-h">Úsporný dům, <em>který vydrží</em></h2></div>
			<div class="head__aside"><div class="energy"><span class="energy__a">A</span><p class="muted small">Průkaz energetické náročnosti budovy — třída A, mimořádně úsporná.</p></div></div>
		</div>
		<div class="stds">
			${[[I.heat, 'Tepelné čerpadlo v každém bytě', 'Podlahové vytápění s vlastním tepelným čerpadlem vzduch–voda. Žádné společné kotelny, žádné rozúčtování.'], [I.sun, 'Fotovoltaika 10,8 kWp', 'Střešní elektrárna snižuje náklady na provoz společných prostor i tepelných čerpadel.'], [I.window, 'Izolační trojskla', 'Velkoformátová okna s trojsklem a venkovními žaluziemi s přípravou na elektrické ovládání.'], [I.door, 'Vlastní vstup', 'Každý byt má samostatný vstup — soukromí jako v rodinném domě, servis jako v rezidenci.'], [I.car, 'Garáž a sklep', 'Šest garážových stání v domě, sklepní kóje ke každému bytu a nabíjení pro elektromobil.'], [I.leaf, 'Zahrady a terasy', 'Přízemní byty mají vlastní zahradu, horní byty terasy. Penthouse střešní terasu 58 m².']].map(([i, t, p], k) => `<div class="std rv" style="--d:${(k % 3) * 0.06}s"><span class="std__i">${i}</span><h3 class="h4">${t}</h3><p>${p}</p></div>`).join('')}
		</div>
	</div>
</section>

<section class="sec sec--white" id="lokalita" aria-labelledby="lo-h">
	<div class="w">
		<div class="loc">
			<div class="split__body">
				<span class="eyebrow">Lokalita</span>
				<h2 class="h2" id="lo-h">Praha 5 – <em>Stodůlky</em></h2>
				<p class="lead">Dům stojí v ulici Liběšická, pár minut od Prokopského údolí a jeho vápencových skal. Metro linky B je v docházkové vzdálenosti, do centra Prahy se dostanete za čtvrt hodiny.</p>
				<ul class="poi">
					${[[I.tree, 'Prokopské údolí', '5 min pěšky'], [I.metro, 'Metro B Nové Butovice', '12 min pěšky'], [I.school, 'ZŠ a MŠ', '600 m'], [I.cart, 'Obchody a služby', '400 m'], [I.cup, 'Restaurace a kavárny', '8 v okolí'], [I.health, 'Lékař a lékárna', '700 m']].map(([i, t, d]) => `<li><span>${i}${t}</span><b>${d}</b></li>`).join('')}
				</ul>
			</div>
			<div class="map rv" id="auraMap" data-lat="50.0442" data-lng="14.3331"></div>
		</div>
	</div>
</section>

<section class="sec" id="financovani" aria-labelledby="fi-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Financování</span><h2 class="h2" id="fi-h">Platební <em>harmonogram</em></h2></div>
			<div class="head__aside"><p class="lead">Jasné splátky navázané na postup výstavby. S hypotékou vám pomohou naši partneři.</p><a class="link" href="#kontakt-form">Konzultace financování ${I.arrow}</a></div>
		</div>
		<ol class="plan">
			<li class="rv"><span class="plan__d">Rezervace</span><span class="plan__v">200 000 Kč</span><p>Podpisem rezervační smlouvy dojde k fixaci kupní ceny. Částka vč. DPH.</p></li>
			<li class="rv" style="--d:.08s"><span class="plan__d">Smlouva o smlouvě budoucí</span><span class="plan__v">15 % z ceny</span><p>Včetně již zaplacené rezervační zálohy.</p></li>
			<li class="rv" style="--d:.16s"><span class="plan__d">Po kolaudaci</span><span class="plan__v">85 % z ceny</span><p>Po dokončení výstavby se stáváte majitelem nového bytu.</p></li>
		</ol>
	</div>
</section>

${leadForm('Líbí se vám <em>Vila Aura?</em>', 'Domluvte si prohlídku nebo si nechte poslat ceník a půdorysy. Ozve se vám makléřka projektu.', ['Lucie Benešová', 'Projektová manažerka · Vila Aura'], 'Byt')}`,
});

/* --- Pro investory ------------------------------------------------------- */
page({
	file: 'pro-investory.html', active: 'pro-investory.html',
	title: 'Pro investory | BH Group',
	desc: 'Investujte s BH Group do rekonstrukcí činžovních domů a rezidenčních projektů. Vstup od 1 mil. Kč, cílené zhodnocení až 8 % p.a.',
	body: `
${phero({ eyebrow: 'Pro investory', title: 'Investujte do domů, <em>které mají příběh</em>', lead: 'Stavíme nemovitosti s respektem k historii a budoucnosti. Připojte se k našim projektům — přímo, nebo přes investiční fond.', bg: 'invest-hero.jpg', crumbs: 'Pro investory' })}

<section class="sec sec--white" aria-labelledby="ik-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Základní ukazatele</span><h2 class="h2" id="ik-h">Výsledky, které <em>můžete ověřit</em></h2></div>
			<div class="head__aside"><p class="lead">Naše portfolio roste každý rok. Investoři dostávají pravidelný reporting o každém projektu.</p></div>
		</div>
		${kpiBlock([['18', '%', 'průměrný roční výnos dokončených projektů', 'Zhodnocení'], ['2,4', 'mld. Kč', 'hodnota spravovaného majetku', 'Portfolio'], ['27', '', 'dokončených developerských projektů', 'Projekty'], ['340', '+', 'partnerů, kteří nám svěřili prostředky', 'Investoři'], ['12', 'let', 'na trhu s rezidenčními nemovitostmi', 'Zkušenost'], ['97', '%', 'průměrná obsazenost našich budov', 'Obsazenost'], ['1', 'mil. Kč', 'minimální výše investice do fondu', 'Vstup od'], ['6', 'měst', 'kde aktuálně stavíme a rekonstruujeme', 'Lokality']], 'kpis--8')}
		<p class="fineprint" style="margin-top:24px;color:var(--mute-2)">Minulé výnosy nejsou zárukou budoucích výnosů. Údaje v prototypu jsou ilustrativní.</p>
	</div>
</section>

<section class="sec" aria-labelledby="how-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Proces</span><h2 class="h2" id="how-h">Jak se stáváte <em>naším investorem</em></h2></div>
			<div class="head__aside"><p class="lead">Cesta je jednoduchá a přímá. Vedeme vás každým krokem, od prvního setkání až k realizaci výnosů.</p></div>
		</div>
		<ol class="how">
			<li class="rv"><b>01</b><span class="eyebrow">Krok 1</span><h3 class="h3">Seznámení</h3><p>Porozumíme vašim cílům a možnostem. Probereme, jaká forma investice vám vyhovuje.</p></li>
			<li class="rv" style="--d:.08s"><b>02</b><span class="eyebrow">Krok 2</span><h3 class="h3">Výběr projektu</h3><p>Nabídneme projekty, které odpovídají vaší strategii. Na rozhodnutí máte čas, podklady dostanete předem.</p></li>
			<li class="rv" style="--d:.16s"><b>03</b><span class="eyebrow">Krok 3</span><h3 class="h3">Realizace</h3><p>Podepíšeme smlouvy a prostředky vstupují do projektu. Pravidelně reportujeme, co se na stavbě děje.</p></li>
		</ol>
	</div>
</section>

<section class="sec sec--dark" aria-labelledby="two-h">
	<div class="w">
		<div class="split">
			<div class="split__media rv">${img('invest-cta.jpg', '')}</div>
			<div class="split__body rv">
				<span class="eyebrow">Dvě cesty</span>
				<h2 class="h2" id="two-h">Konkrétní byt, nebo <em>fond SICAV</em></h2>
				<p class="lead">Můžete vlastnit konkrétní nemovitost z našich projektů, nebo investovat do portfolia prostřednictvím fondu kvalifikovaných investorů.</p>
				<ul class="ticks" style="color:#ddd6ca"><li><span><b style="color:#fff">Přímá investice</b> — byt nebo komerční prostor k pronájmu, se správou od nás</span></li><li><span><b style="color:#fff">Fond SICAV</b> — diverzifikace napříč projekty, vstup od 1 mil. Kč</span></li><li><span><b style="color:#fff">Spoluinvestice</b> — pro partnery se zájmem o konkrétní akvizici</span></li></ul>
				<div><a class="btn btn--gold" href="#kontakt-form">Domluvit schůzku ${I.arrow}</a></div>
			</div>
		</div>
	</div>
</section>

<section class="sec" aria-labelledby="ipr-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Portfolio</span><h2 class="h2" id="ipr-h">Projekty, <em>na kterých pracujeme</em></h2></div>
			<div class="head__aside"><a class="link" href="projekty.html">Všechny projekty ${I.arrow}</a></div>
		</div>
		<div class="projects">${PROJECTS.slice(0, 3).map((p, i) => projectCard(p, '', i)).join('')}</div>
	</div>
</section>

${leadForm('Chcete investovat? <em>Pojďme se potkat.</em>', 'Řekněte nám, co hledáte a s jakým rozpočtem počítáte. Připravíme přehled aktuálních příležitostí.', ['Richard Dvořák', 'CEO'], 'Investice do fondu')}`,
});

/* --- O nás ---------------------------------------------------------------- */
page({
	file: 'o-nas.html', active: 'o-nas.html',
	title: 'O nás | BH Group',
	desc: 'BH Group — lidé, kteří rozumějí realitě a staví budoucnost s péčí o minulost.',
	body: `
${phero({ eyebrow: 'O nás', title: 'Poznejte <em>nás</em>', lead: 'Lidé, kteří rozumějí realitě a staví budoucnost s péčí o minulost.', bg: 'about-hero.jpg', crumbs: 'O nás' })}

<section class="sec sec--white" aria-labelledby="svc-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Činnost</span><h2 class="h2" id="svc-h">Co pro vás <em>děláme</em></h2></div>
			<div class="head__aside"><p class="lead">Vyhledáváme nemovitosti s potenciálem a vracíme jim smysl.</p></div>
		</div>
		<div class="svc">
			${[['service-1.jpg', 'Revitalizace', 'Obnova historických budov s respektem k jejich původnímu charakteru.'], ['service-2.jpg', 'Financování', 'Příležitosti pro partnery, kteří věří v kvalitní projekty.'], ['service-3.jpg', 'Památková ochrana', 'Každá stavba má svou historii, kterou chceme zachovat.']].map(([f, t, p], i) => `<article class="rv" style="--d:${i * 0.08}s">${img(f, '')}<h3 class="h3">${t}</h3><p>${p}</p></article>`).join('')}
		</div>
	</div>
</section>

<section class="sec" aria-labelledby="q-h">
	<div class="w">
		<div class="quote">
			<div class="rv">${img('founders.jpg', 'Zakladatelé BH Group')}</div>
			<div class="rv" style="--d:.1s">
				<span class="eyebrow" id="q-h">Slovo zakladatelů</span>
				<blockquote style="margin-top:24px">Ukazujeme vám projekty, za kterými si stojíme. A zároveň vám dáváme možnost být jejich součástí — vlastnictvím konkrétní nemovitosti, nebo prostřednictvím našeho investičního fondu.</blockquote>
				<div class="sigs"><div><b>Jan Novák</b><span>zakladatel a majitel</span></div><div><b>Jiří Novák</b><span>partner a obchodní ředitel</span></div></div>
			</div>
		</div>
	</div>
</section>

<section class="sec sec--dark" aria-labelledby="why-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Výhody</span><h2 class="h2" id="why-h">Proč pracovat <em>s námi</em></h2></div>
			<div class="head__aside"><p class="lead">Máme zkušenosti a víme, jak postupovat. Transparentnost a výsledky jsou naším základem.</p></div>
		</div>
		${valuesBlock()}
	</div>
</section>

<section class="sec" aria-labelledby="team-h">
	<div class="w">
		<div class="head">
			<div class="head__t"><span class="eyebrow">Tým</span><h2 class="h2" id="team-h">Lidé <em>za projekty</em></h2></div>
			<div class="head__aside"><p class="lead">Rozumíme architektuře, historii i tržnímu potenciálu.</p></div>
		</div>
		<div class="team">${TEAM.map(([n, r], i) => `<div class="tm rv" style="--d:${(i % 3) * 0.06}s"><div class="avatar">${initials(n)}</div><div><b>${n}</b><span>${r}</span><a href="mailto:info@bhgroup.cz">Napsat e-mail</a></div></div>`).join('')}</div>
	</div>
</section>

${leadForm()}`,
});

/* --- Aktuality ----------------------------------------------------------- */
page({
	file: 'aktuality.html', active: 'aktuality.html',
	title: 'Aktuality | BH Group',
	desc: 'Co je u BH Group nového: postup na stavbách, dokončené rekonstrukce, nové akvizice a výsledky investic.',
	body: `
${phero({ eyebrow: 'Aktuálně', title: '<em>Aktuality</em>', lead: 'Co je u nás nového: postup na stavbách, dokončené rekonstrukce, nové akvizice a výsledky našich investic.', bg: 'news-2.jpg', crumbs: 'Aktuality' })}
<section class="sec"><div class="w">
	<div class="chips" style="margin-bottom:40px" role="group" aria-label="Filtr kategorie" data-nfilter>
		<button class="chip is-on" type="button" data-f="">Vše</button>${[...new Set(NEWS.map((n) => n.tag))].map((t) => `<button class="chip" type="button" data-f="${t}">${t}</button>`).join('')}
	</div>
	<div class="news" id="newsList">${NEWS.map((n, i) => `
	<article class="ncard rv" style="--d:${(i % 3) * 0.08}s" data-tag="${n.tag}">
		<div class="ncard__img">${img(n.img, '')}</div>
		<div class="ncard__meta"><b>${n.tag}</b><span>${n.date}</span></div>
		<h3 class="ncard__t"><a href="aktuality/${n.slug}.html">${n.t}</a></h3>
		<p>${n.p}</p>
	</article>`).join('')}</div>
</div></section>
${investBand()}`,
});

/* články */
for (const n of NEWS) {
	const others = NEWS.filter((x) => x !== n).slice(0, 3);
	page({
		file: `aktuality/${n.slug}.html`, active: 'aktuality.html',
		title: `${n.t} | BH Group`, desc: n.p,
		body: `
${phero({ eyebrow: `${n.tag} · ${n.date}`, title: n.t, lead: '', bg: n.img, crumbs: '<a href="aktuality.html">Aktuality</a>' })}
<section class="sec sec--white"><div class="w"><article class="article">
	<p class="lead">${n.p}</p>
	<p>${n.body}</p>
	<p>Na projektu spolupracujeme s architektonickým ateliérem a památkáři od první skici. Postup prací budeme průběžně zveřejňovat v aktualitách a na sociálních sítích.</p>
	${img(n.img, n.t)}
	<p class="muted small">Text článku je v prototypu ilustrativní.</p>
	<div><a class="link" href="aktuality.html">${I.prev} Zpět na výpis aktualit</a></div>
</article></div></section>
<section class="sec"><div class="w">
	<div class="head"><div class="head__t"><span class="eyebrow">Aktuálně</span><h2 class="h2">Další <em>aktuality</em></h2></div></div>
	${newsCards(others)}
</div></section>`,
	});
}
// články leží o úroveň níž — doplnit ../ do odkazů
for (const n of NEWS) {
	const f = join(ROOT, 'aktuality', `${n.slug}.html`);
	let s = readFileSync(f, 'utf8');
	s = s.replace(/(href|src)="(?!https?:|#|mailto:|tel:|\.\.\/|data:)([^"]+)"/g, '$1="../$2"').replace(/url\("\.\.\/img/g, 'url("../img');
	writeFileSync(f, s);
}

/* --- Kontakty ------------------------------------------------------------ */
page({
	file: 'kontakty.html', active: 'kontakty.html',
	title: 'Kontakt | BH Group',
	desc: 'Kontaktujte kancelář BH Group — telefon, e-mail, adresa a kontaktní osoby.',
	extraHead: LEAFLET_CSS, extraFoot: LEAFLET_JS,
	body: `
${phero({ eyebrow: 'Kontakt', title: 'Kontaktujte <em>naši kancelář</em>', lead: 'Rádi vás uvidíme osobně. Schůzku domluvíme v kanceláři, přímo na projektu nebo online.', bg: 'invest-2.jpg', crumbs: 'Kontakt' })}
<section class="sec sec--white"><div class="w">
	<div class="contact">
		<div class="cinfo">
			<span class="eyebrow">BH Group s.r.o.</span>
			<dl>
				<div><dt>Telefon</dt><dd><a href="tel:+420123456789">+420 123 456 789</a></dd></div>
				<div><dt>E-mail</dt><dd><a href="mailto:info@bhgroup.cz">info@bhgroup.cz</a></dd></div>
				<div><dt>Adresa</dt><dd>Název ulice 12/123<br>123 45 Název města</dd></div>
				<div><dt>Fakturační údaje</dt><dd class="s">IČ: 123456 · DIČ: CZ123456<br>Společnost je evidována v obchodním rejstříku vedeném Krajským soudem v …, spisová značka …</dd></div>
				<div><dt>Otevírací doba</dt><dd class="s">Po–Pá 9:00–17:00, schůzky i mimo tento čas po domluvě</dd></div>
			</dl>
		</div>
		<div class="map rv" id="officeMap" data-lat="50.0755" data-lng="14.4378"></div>
	</div>
</div></section>
<section class="sec"><div class="w">
	<div class="head"><div class="head__t"><span class="eyebrow">Kontaktní osoby</span><h2 class="h2">Chcete mluvit <em>s někým konkrétním?</em></h2></div><div class="head__aside"><p class="lead">Zkušení profesionálové, kteří vedou strategii, akvizice i prodej.</p></div></div>
	<div class="team">${TEAM.map(([n, r], i) => `<div class="tm rv" style="--d:${(i % 3) * 0.06}s"><div class="avatar">${initials(n)}</div><div><b>${n}</b><span>${r}</span><a href="tel:+420123456789">+420 123 456 789</a></div></div>`).join('')}</div>
</div></section>
${leadForm()}`,
});

/* --- 404 ------------------------------------------------------------------- */
page({
	file: '404.html', active: '', solid: true,
	title: 'Stránka nenalezena | BH Group', desc: '',
	body: `<section class="sec" style="padding-top:220px;min-height:70vh"><div class="w" style="text-align:center;display:grid;gap:24px;justify-items:center"><span class="eyebrow">404</span><h1 class="h1">Tady nic <em>nestojí</em></h1><p class="lead">Stránka, kterou hledáte, neexistuje. Zkuste některý z našich projektů.</p><a class="btn btn--gold" href="index.html">Zpět na úvod ${I.arrow}</a></div></section>`,
});
