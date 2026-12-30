// Idioma del dashboard y de Autor (ES/EN, con ?lang=en). El HTML se escribe en español y acá
// se traduce lo que se muestra. Nombres de entidades, países y títulos de fondos son datos y
// quedan como vienen. Un texto nuevo en español queda sin traducir hasta agregarlo a T.
(() => {
  const CFG = {"donde": "header nav", "enlaces": []};
  const T = {
    "Monitor Trazabilidad AECID": "AECID Traceability Monitor",
    "🔍 Monitor Trazabilidad AECID": "🔍 AECID Traceability Monitor",
    "Autor — Ph.D. Vicente Humberto Monteverde": "Author — Ph.D. Vicente Humberto Monteverde",
    "Ph.D. Vicente Humberto Monteverde — Algoritmos contra la Corrupción": "Ph.D. Vicente Humberto Monteverde — Algorithms against Corruption",
    "Cargando...": "Loading...",
    "🏠 Inicio": "🏠 Home",
    "📖 Manual": "📖 Manual",
    "👤 Autor": "👤 Author",
    "📊 Resumen": "📊 Summary",
    "🕸️ Grafos": "🕸️ Graphs",
    "ℹ️ Un fondo puede tener varias rupturas a la vez: R1, R2 y R3 no son excluyentes y no suman 100%.": "ℹ️ A fund can have several breaks at once: R1, R2 and R3 are not exclusive and do not add up to 100%.",
    "ℹ️ Un fondo puede tener varias rupturas a la vez: R1, R2 y R3 no son excluyentes y no suman 100%. El gráfico circular cuenta cada fondo una sola vez, por su ruptura más grave (R1 > R2 > R3), y ese sí suma 100%.": "ℹ️ A fund can have several breaks at once: R1, R2 and R3 are not exclusive and do not add up to 100%. The doughnut chart counts each fund only once, by its most serious break (R1 > R2 > R3), so it does add up to 100%.",
    "🔗 Rupturas de trazabilidad": "🔗 Traceability breaks",
    "📊 Distribución por eslabón": "📊 Distribution by link",
    "📈 Evolución anual acumulada (M€)": "📈 Cumulative yearly trend (M€)",
    "🌍 Distribución por región (M€)": "🌍 Distribution by region (M€)",
    "🗺️ Top países por importe": "🗺️ Top countries by amount",
    "📆 Evolución mensual por región": "📆 Monthly trend by region",
    "ℹ️ La fuente AECID publica fechas anuales (1 de enero), por eso cada año aparece como un único punto.": "ℹ️ The AECID source publishes yearly dates (1 January), so each year shows as a single point.",
    "🏢 Ranking entidades por riesgo": "🏢 Entity risk ranking",
    "📋 Fondos analizados": "📋 Funds analysed",
    "Buscar...": "Search...",
    "Buscar fondo o entidad...": "Search fund or entity...",
    "Todos los niveles": "All levels",
    "Todas las clasificaciones": "All ratings",
    "Todos los eslabones": "All links",
    "Todos los años": "All years",
    "Crítico": "Critical",
    "Alto": "High",
    "Medio": "Medium",
    "Bajo": "Low",
    "ROJO": "RED",
    "NARANJA": "ORANGE",
    "AMARILLO": "YELLOW",
    "VERDE": "GREEN",
    "🔴 Clasif. ROJO": "🔴 RED rating",
    "🟠 NARANJA": "🟠 ORANGE",
    "🟡 AMARILLO": "🟡 YELLOW",
    "🟢 VERDE": "🟢 GREEN",
    "Entidad": "Entity",
    "Nivel": "Level",
    "Fondos": "Funds",
    "Importe": "Amount",
    "Título": "Title",
    "País": "Country",
    "Año": "Year",
    "Eslabón": "Link",
    "Trazabilidad": "Traceability",
    "Clasif.": "Rating",
    "Total fondos": "Total funds",
    "Total analizado": "Total analysed",
    "Score trazabilidad": "Traceability score",
    "R1 — OOII caja negra": "R1 — IO black box",
    "R2 — Sin PLACE/OCDS": "R2 — No PLACE/OCDS",
    "R2 — Sin contrato OCDS": "R2 — No OCDS contract",
    "R3 — Sin justificante": "R3 — No supporting report",
    "R1 OOII": "R1 IOs",
    "R2 Sin PLACE": "R2 No PLACE",
    "R3 Sin justif.": "R3 No report",
    "Trazables": "Traceable",
    "Importe año (M€)": "Yearly amount (M€)",
    "Acumulado (M€)": "Cumulative (M€)",
    "Importe (M€)": "Amount (M€)",
    "América Latina": "Latin America",
    "Multipaís/Global": "Multi-country/Global",
    "África": "Africa",
    "Otros": "Other",
    "América Latina (M€)": "Latin America (M€)",
    "Multipaís/Global (M€)": "Multi-country/Global (M€)",
    "África (M€)": "Africa (M€)",
    "Otros (M€)": "Other (M€)",
    "🕸️ Red de flujo de fondos: AECID → Entidad → Eslabón de corte": "🕸️ Fund flow network: AECID → Entity → Break link",
    "Top 15 entidades": "Top 15 entities",
    "Top 30 entidades": "Top 30 entities",
    "Top 60 entidades": "Top 60 entities",
    "Top 150 entidades": "Top 150 entities",
    "⭐ AECID (origen)": "⭐ AECID (source)",
    "◻️ Eslabón de corte (E1–E7)": "◻️ Break link (E1–E7)",
    "┄ Arista punteada = sin contrato PLACE/OCDS trazable (R2)": "┄ Dashed edge = no traceable PLACE/OCDS contract (R2)",
    "E1 · Presupuesto": "E1 · Budget",
    "E2 · Transferencia": "E2 · Transfer",
    "E3 · OOII/BDNS": "E3 · IOs/BDNS",
    "E4 · Destino": "E4 · Destination",
    "E5 · Contratos": "E5 · Contracts",
    "E6 · Justificantes": "E6 · Justification",
    "E7 · Beneficiario": "E7 · Beneficiary",
    "© 2026 Vicente H. Monteverde | Monitor Trazabilidad AECID. Todos los derechos reservados.": "© 2026 Vicente H. Monteverde | AECID Traceability Monitor. All rights reserved.",
    "Monitor AECID v2.0 · github.com/Viny2030/Fenomenos_corruptivos_spain · Actualización diaria via GitHub Actions": "AECID Monitor v2.0 · github.com/Viny2030/Fenomenos_corruptivos_spain · Daily update via GitHub Actions",
    "Monitor AECID v2.0 · github.com/Viny2030/Fenomenos_corruptivos_spain · Ph.D. Vicente Humberto Monteverde ·": "AECID Monitor v2.0 · github.com/Viny2030/Fenomenos_corruptivos_spain · Ph.D. Vicente Humberto Monteverde ·",
    "👤 Autor del proyecto": "👤 Project author",
    "Investigador en economía política y fenómenos de corrupción. Doctor en Ciencias Económicas. Autor de la teoría de": "Researcher in political economy and corruption phenomena. PhD in Economic Sciences. Author of the theory of",
    "Transferencia Regresiva de Ingresos": "Regressive Income Transfer",
    "y desarrollador del algoritmo": "and developer of the",
    "aplicado al análisis de contrataciones públicas.": "algorithm applied to the analysis of public procurement.",
    "Publicaciones en": "Publications in",
    "(Emerald Publishing). Asesor en transparencia y auditoría algorítmica del gasto público.": "(Emerald Publishing). Adviser on transparency and algorithmic auditing of public spending.",
    "💛 Apoyar este proyecto — Donaciones voluntarias": "💛 Support this project — Voluntary donations",
    "Si este proyecto te resulta útil, podés apoyarlo con una donación voluntaria.": "If you find this project useful, you can support it with a voluntary donation.",
    "🇦🇷 Argentina · Pesos (ARS)": "🇦🇷 Argentina · Pesos (ARS)",
    "🇦🇷 Argentina · Dólares (USD)": "🇦🇷 Argentina · US dollars (USD)",
    "🌐 Desde el Exterior (USD Wire)": "🌐 From abroad (USD wire)",
    "Tipo": "Type",
    "Caja de Ahorro": "Savings account",
    "Caja de Ahorro Dólares": "US dollar savings account",
    "Titular": "Holder",
    "Banco": "Bank",
    "Beneficiario": "Beneficiary",
    "Dirección": "Address",
    "Cuenta USD": "USD account"
  };
  const R = [
    [/^(\d+) nodos · (\d+) conexiones · (\d+) entidades totales en el sistema$/, "$1 nodes · $2 connections · $3 entities in total"],
  ];

  const originales = new WeakMap();   // nodo o elemento → texto en español
  let lang = 'es';

  function traducir(txt) {
    if (txt[0] === '[') {             // etiquetas de un gráfico, guardadas como lista
      try { return JSON.stringify(JSON.parse(txt).map(x => typeof x === 'string' ? traducir(x) : x)); } catch (e) {}
    }
    const limpio = txt.replace(/\s+/g, ' ').trim();
    if (!limpio) return txt;
    let en = Object.prototype.hasOwnProperty.call(T, limpio) ? T[limpio] : undefined;
    if (en === undefined) {
      for (const [re, por] of R) if (re.test(limpio)) { en = limpio.replace(re, por); break; }
    }
    if (en === undefined && limpio.includes(' · ')) {   // listas "A · B · C": se traduce cada parte conocida
      const partes = limpio.split(' · ').map(p => Object.prototype.hasOwnProperty.call(T, p) ? T[p] : p);
      if (partes.join(' · ') !== limpio) en = partes.join(' · ');
    }
    if (en === undefined) return txt;
    return txt.match(/^\s*/)[0] + en + txt.match(/\s*$/)[0];
  }

  // Números escritos a la argentina → formato inglés (28.975 → 28,975 · 12,5% → 12.5%).
  // Lo que ya está en formato inglés (1,234) no se toca.
  const numeros = t => t
    .replace(/(?<![\d.,])[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?(?!\d|[.,]\d)/g, n => n.replace(/[.,]/g, c => c === '.' ? ',' : '.'))
    .replace(/(?<![\d.,])(\d+),(\d{1,2}|\d{4,})(?!\d|,\d)/g, '$1.$2');
  const aIngles = txt => {
    const en = traducir(txt);
    if (txt[0] === '[') {
      try { return JSON.stringify(JSON.parse(en).map(x => typeof x === 'string' ? numeros(x) : x)); } catch (e) {}
    }
    return numeros(en);
  };

  const fuera = el => !el || el.closest('script,style,[data-no-i18n]' + (CFG.excluir ? ',' + CFG.excluir : ''));

  function campo(obj, clave, leer, escribir) {
    const guardados = originales.get(obj) || {};
    const actual = leer();
    // Si la página reescribió el texto, ese es el nuevo original
    if (!guardados[clave] || (actual !== guardados[clave].es && actual !== guardados[clave].en))
      guardados[clave] = { es: actual, en: aIngles(actual) };
    originales.set(obj, guardados);
    const nuevo = guardados[clave][lang];
    if (nuevo !== actual) escribir(nuevo);
  }

  function nodo(n) {
    if (n.nodeType === 3) {
      if (!fuera(n.parentElement)) campo(n, 'txt', () => n.nodeValue, v => { n.nodeValue = v; });
      return;
    }
    if (n.nodeType !== 1 || fuera(n)) return;
    for (const a of ['title', 'placeholder'])
      if (n.hasAttribute(a)) campo(n, a, () => n.getAttribute(a), v => n.setAttribute(a, v));
    n.childNodes.forEach(nodo);
  }

  // Texto dibujado en canvas (ejes, globos y rótulos de los gráficos): no pasa por el DOM
  const pincel = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  if (pincel) {
    const pintar = pincel.fillText;
    const hechos = new Map();
    pincel.fillText = function (t, ...resto) {
      if (lang === 'en' && typeof t === 'string' && !fuera(this.canvas)) {
        if (!hechos.has(t)) hechos.set(t, aIngles(t).replace(/\bbillones\b|\bbill\.(?!\w)/g, 'trillion'));
        t = hechos.get(t);
      }
      return pintar.call(this, t, ...resto);
    };
  }

  // Los gráficos en canvas: se traducen las etiquetas antes de cada dibujo
  if (window.Chart) Chart.register({
    id: 'i18n',
    beforeUpdate(chart) {
      const d = chart.data;
      if (d.labels) campo(d, 'labels', () => JSON.stringify(d.labels), v => { d.labels = JSON.parse(v); });
      d.datasets.forEach(s => { if (s.label) campo(s, 'label', () => s.label, v => { s.label = v; }); });
    },
  });

  // Botones ES / EN: si la página no los trae, se agregan al encabezado
  function botones() {
    if (document.querySelector('.lang-btn')) return;
    const estilo = document.createElement('style');
    estilo.textContent = '.lang-switch{display:inline-flex;gap:4px;margin-left:10px;vertical-align:middle;position:relative;z-index:20}' +
      '.lang-switch.flota{position:fixed;top:10px;right:12px;z-index:9999}' +
      '.lang-btn{background:#fff;border:1px solid #64748b;color:#334155;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer}' +
      '.lang-btn[aria-pressed=true]{background:#334155;color:#fff}';
    document.head.appendChild(estilo);
    const caja = document.createElement('div');
    caja.className = 'lang-switch';
    caja.setAttribute('data-no-i18n', '');
    caja.setAttribute('role', 'group');
    caja.setAttribute('aria-label', 'Idioma / Language');
    caja.innerHTML = '<button type="button" class="lang-btn" data-lang="es">ES</button><button type="button" class="lang-btn" data-lang="en">EN</button>';
    const donde = CFG.donde && document.querySelector(CFG.donde);
    if (!donde) caja.classList.add('flota');
    if (donde && CFG.alInicio) donde.insertBefore(caja, donde.children[1] || null);
    else (donde || document.body).appendChild(caja);
  }

  // Los enlaces a páginas que ya son bilingües llevan el idioma elegido
  function enlaces() {
    const rutas = { '/': '/en', '/manual': '/en/manual', '/dashboard': '/dashboard?lang=en', '/autor': '/autor?lang=en' };
    document.querySelectorAll('.nav-links a').forEach(a => {
      if (!a.dataset.es) a.dataset.es = a.getAttribute('href');
      a.setAttribute('href', lang === 'en' && rutas[a.dataset.es] || a.dataset.es);
    });
    (CFG.enlaces || []).forEach(ruta => document.querySelectorAll('a[href^="' + ruta + '"]').forEach(a => {
      const u = new URL(a.getAttribute('href'), location.href);
      if (u.pathname !== ruta) return;
      if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
      a.setAttribute('href', u.pathname + u.search + u.hash);
    }));
  }

  const titulo = document.title;
  function poner(nuevo) {
    lang = nuevo;
    document.documentElement.lang = nuevo;
        nodo(document.body);
    document.title = nuevo === 'en' ? traducir(titulo) : titulo;
    document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === nuevo));
    enlaces();
    if (window.Chart) Object.values(Chart.instances).forEach(c => c.update());
    if (CFG.manual && typeof window[CFG.manual] === 'function') window[CFG.manual](nuevo);
  }

  function iniciar() {
    botones();
    new MutationObserver(cambios => {
      if (lang === 'es') return;
      for (const c of cambios) {
        if (c.type === 'childList') c.addedNodes.forEach(nodo);
        else nodo(c.target);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true,
                                attributes: true, attributeFilter: ['title', 'placeholder'] });
    document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => poner(b.dataset.lang)));
    let inicial = new URLSearchParams(location.search).get('lang');
        poner(inicial === 'en' ? 'en' : 'es');
    window.ponerIdioma = poner;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
