// Plain ES / EN translations for UpSense dashboard (no external libraries).
const TRANSLATIONS = {
  es: {
    langBtn: 'EN',
    nav: { demo: 'Ejemplo', vivo: 'Mi aula', csv: 'Datos' },
    hero: {
      kicker: 'Monitor de aire para aulas',
      title: 'Precisión de 600 dólares, por 65.',
      ctaDemo: 'Ver la demo',
      ctaTeam: 'Cómo es el equipo',
    },
    panels: {
      csvTitle: 'Elegir un archivo CSV',
      connect: 'Conectar',
      simVapor: 'Simular vapor',
      downloadCsv: 'Descargar datos',
    },
  },
  en: {
    langBtn: 'ES',
    nav: { demo: 'Example', vivo: 'My classroom', csv: 'Data' },
    hero: {
      kicker: 'Classroom air monitor',
      title: '$600 accuracy, for $65.',
      ctaDemo: 'View demo',
      ctaTeam: 'See the hardware',
    },
    panels: {
      csvTitle: 'Choose a CSV file',
      connect: 'Connect',
      simVapor: 'Simulate steam',
      downloadCsv: 'Download data',
    },
  },
};

function applyLang(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  document.documentElement.lang = lang;
  const set = (sel, text) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = text;
  };
  set('#btnLang', t.langBtn);
  set('button[data-fuente="demo"]', t.nav.demo);
  set('button[data-fuente="vivo"]', t.nav.vivo);
  set('button[data-fuente="csv"]', t.nav.csv);
  set('.portada-k', t.hero.kicker);
  set('.portada-txt h1', t.hero.title);
  set('.portada-b .primario', t.hero.ctaDemo);
  set('.portada-b .link', t.hero.ctaTeam);
  set('#panelCsv .soltar-t', t.panels.csvTitle);
  set('#btnConectar', t.panels.connect);
  set('#btnVapor', t.panels.simVapor);
  set('#btnCsv', t.panels.downloadCsv);
}

(function initI18n() {
  const saved = localStorage.getItem('upsense_lang');
  let current = saved === 'en' ? 'en' : 'es';
  applyLang(current);
  const btn = document.getElementById('btnLang');
  if (btn) {
    btn.addEventListener('click', () => {
      current = current === 'es' ? 'en' : 'es';
      localStorage.setItem('upsense_lang', current);
      applyLang(current);
    });
  }
})();
