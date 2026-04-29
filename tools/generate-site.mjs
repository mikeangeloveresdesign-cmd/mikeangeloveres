import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(".");
const siteUrl = "https://www.mikeangeloveres.com";
const brand = "Mike Angelo Veres";

const nav = [
  ["Servizi", "/servizi/"],
  ["Portfolio", "/portfolio/"],
  ["Metodo", "/metodo/"],
  ["Chi sono", "/chi-sono/"],
  ["Blog", "/blog/"],
  ["Preventivo", "/preventivo/"],
];

const serviceData = {
  "realizzazione-siti-web": {
    label: "Realizzazione siti web",
    short: "Siti professionali, veloci e progettati per generare contatti qualificati.",
    nationalKeyword: "realizzazione siti web professionali",
    localKeyword: "realizzazione siti web Roma",
    title: "Realizzazione Siti Web Professionali | Mike Angelo Veres",
    localTitle: "Realizzazione Siti Web Roma | Siti Professionali per Aziende",
    meta: "Realizzo siti web moderni, veloci, SEO-oriented e progettati per convertire visitatori in contatti qualificati.",
    localMeta: "Realizzo siti web a Roma per aziende e professionisti: design moderno, SEO locale, performance e conversione.",
    h1: "Realizzazione siti web professionali orientati ai risultati",
    localH1: "Realizzazione siti web a Roma per aziende che vogliono piu contatti",
    include: ["Architettura delle pagine", "UX/UI mobile-first", "Copy commerciale", "SEO on-page tecnica", "Performance e Core Web Vitals", "Setup analytics e conversioni"],
    benefits: ["Presenza online piu credibile", "Percorsi chiari verso il contatto", "Struttura pronta per SEO e campagne", "Gestione semplice dei contenuti"],
    relatedBlogs: ["/blog/quanto-costa-sito-web-professionale/", "/blog/come-scegliere-sviluppatore-sito/"],
    localBlogs: ["/blog/quanto-costa-sito-web-roma/", "/blog/web-designer-roma-professionisti/"],
  },
  "landing-page": {
    label: "Landing page",
    short: "Pagine verticali per campagne, offerte e acquisizione lead.",
    nationalKeyword: "landing page professionali",
    localKeyword: "landing page Roma",
    title: "Landing Page Professionali che Convertono | Mike Angelo Veres",
    localTitle: "Landing Page Roma | Pagine per Lead e Campagne",
    meta: "Creo landing page chiare, veloci e focalizzate sulla conversione per trasformare traffico qualificato in richieste.",
    localMeta: "Landing page a Roma per campagne locali, servizi professionali e aziende che vogliono generare lead qualificati.",
    h1: "Landing page progettate per convertire traffico in richieste",
    localH1: "Landing page a Roma per acquisire lead qualificati",
    include: ["Headline e offerta", "Sezioni persuasive", "Form qualificante", "Tracciamento conversioni", "Versione mobile ottimizzata"],
    benefits: ["Messaggio coerente con Ads e SEO", "Meno distrazioni", "Contatti piu qualificati", "Misurazione chiara dei risultati"],
    relatedBlogs: ["/blog/landing-page-che-convertono/", "/blog/seo-e-performance-perche-contano/"],
    localBlogs: ["/blog/landing-page-roma-lead/", "/blog/seo-locale-roma-attivita/"],
  },
  "restyling-siti-web": {
    label: "Restyling siti web",
    short: "Riprogettazione di siti lenti, datati o poco efficaci.",
    nationalKeyword: "restyling sito web",
    localKeyword: "restyling sito web Roma",
    title: "Restyling Siti Web | Rinnova Design, SEO e Conversioni",
    localTitle: "Restyling Sito Web Roma | Design, SEO e Performance",
    meta: "Rinnovo siti web datati migliorando design, velocita, struttura SEO e percorsi di conversione.",
    localMeta: "Restyling siti web a Roma per aziende e professionisti che vogliono un sito piu moderno, veloce e credibile.",
    h1: "Restyling siti web per trasformare un sito datato in uno strumento commerciale",
    localH1: "Restyling siti web a Roma per migliorare immagine, SEO e contatti",
    include: ["Audit del sito attuale", "Nuova gerarchia contenuti", "Redesign UI", "Migrazione contenuti utili", "Ottimizzazione performance", "Redirect e controllo SEO"],
    benefits: ["Percezione piu premium", "Migliore esperienza mobile", "Meno dispersione nel percorso utente", "Base tecnica piu solida"],
    relatedBlogs: ["/blog/seo-e-performance-perche-contano/", "/blog/quanto-costa-sito-web-professionale/"],
    localBlogs: ["/blog/restyling-sito-web-roma/", "/blog/seo-locale-roma-attivita/"],
  },
  "seo-performance": {
    label: "SEO & performance",
    short: "Architettura, velocita e ottimizzazioni per farsi trovare meglio.",
    nationalKeyword: "SEO e performance sito web",
    localKeyword: "SEO performance Roma",
    title: "SEO e Performance per Siti Web | Mike Angelo Veres",
    localTitle: "SEO e Performance Roma | Ottimizzazione Siti Web",
    meta: "Ottimizzo struttura, contenuti, velocita e segnali tecnici per rendere il sito piu trovabile e piu efficace.",
    localMeta: "SEO locale e performance a Roma per siti aziendali che devono caricarsi in fretta e generare richieste.",
    h1: "SEO e performance per siti web piu veloci, chiari e competitivi",
    localH1: "SEO e performance a Roma per farti trovare da clienti locali",
    include: ["Audit tecnico", "Architettura SEO", "Ottimizzazione meta e heading", "Core Web Vitals", "Internal linking", "Schema markup"],
    benefits: ["Migliore indicizzazione", "Esperienza piu rapida", "Contenuti piu ordinati", "Più opportunita organiche"],
    relatedBlogs: ["/blog/seo-e-performance-perche-contano/", "/blog/come-scegliere-sviluppatore-sito/"],
    localBlogs: ["/blog/seo-locale-roma-attivita/", "/blog/quanto-costa-sito-web-roma/"],
  },
  "software-custom": {
    label: "Software custom",
    short: "Strumenti su misura per processi, automazioni e gestione operativa.",
    nationalKeyword: "software custom aziendale",
    localKeyword: "software custom Roma",
    title: "Software Custom per Aziende | Mike Angelo Veres",
    localTitle: "Software Custom Roma | Soluzioni su Misura per Aziende",
    meta: "Progetto software custom, dashboard e strumenti web su misura per semplificare processi e ridurre lavoro manuale.",
    localMeta: "Software custom a Roma per aziende, startup e professionisti che hanno bisogno di strumenti web su misura.",
    h1: "Software custom per trasformare processi complessi in strumenti semplici",
    localH1: "Software custom a Roma per processi aziendali piu efficienti",
    include: ["Analisi processo", "Mappa funzionalita", "Prototipo", "Sviluppo progressivo", "Test e revisione", "Rilascio e supporto"],
    benefits: ["Meno lavoro ripetitivo", "Processi piu controllabili", "Strumento costruito sulle tue esigenze", "Scalabilita nel tempo"],
    relatedBlogs: ["/blog/quando-scegliere-software-custom/", "/blog/come-scegliere-sviluppatore-sito/"],
    localBlogs: ["/blog/seo-locale-roma-attivita/", "/blog/quanto-costa-sito-web-roma/"],
  },
};

const blogPosts = [
  ["quanto-costa-sito-web-roma", "Quanto costa un sito web a Roma?", "Guida per aziende e professionisti di Roma che vogliono capire budget, variabili e scelte corrette.", "realizzazione siti web Roma", "/realizzazione-siti-web-roma/"],
  ["web-designer-roma-professionisti", "Web designer a Roma per professionisti: come scegliere", "Criteri pratici per valutare un professionista senza fermarsi al prezzo o all'estetica.", "web designer Roma professionisti", "/realizzazione-siti-web-roma/"],
  ["restyling-sito-web-roma", "Restyling sito web a Roma: quando rifarlo davvero", "Segnali, rischi e opportunita per rinnovare un sito locale che non porta piu richieste.", "restyling sito web Roma", "/restyling-siti-web-roma/"],
  ["seo-locale-roma-attivita", "SEO locale a Roma per attivita e aziende", "Come strutturare pagine, contenuti e segnali locali per intercettare clienti nella capitale.", "SEO locale Roma", "/seo-performance-roma/"],
  ["landing-page-roma-lead", "Landing page a Roma per generare lead", "Come costruire una pagina locale chiara, coerente con le campagne e orientata alla richiesta.", "landing page Roma", "/landing-page-roma/"],
  ["quanto-costa-sito-web-professionale", "Quanto costa un sito web professionale?", "Una guida chiara sui fattori che influenzano il prezzo di un sito orientato al business.", "costo sito web professionale", "/realizzazione-siti-web/"],
  ["come-scegliere-sviluppatore-sito", "Come scegliere uno sviluppatore per il tuo sito", "Metodo, domande e segnali da valutare prima di affidare un progetto web.", "scegliere sviluppatore sito web", "/realizzazione-siti-web/"],
  ["landing-page-che-convertono", "Landing page che convertono: cosa conta davvero", "Struttura, messaggio, CTA e form: gli elementi che rendono una landing piu efficace.", "landing page che convertono", "/landing-page/"],
  ["seo-e-performance-perche-contano", "SEO e performance: perche contano insieme", "Velocita, struttura e contenuti lavorano insieme per migliorare esperienza e posizionamento.", "SEO performance sito web", "/seo-performance/"],
  ["quando-scegliere-software-custom", "Quando scegliere un software custom", "Quando uno strumento su misura e piu utile di fogli, plugin o software generici.", "software custom aziendale", "/software-custom/"],
];

const landingPages = [
  ["lp-siti-web-roma", "Sito web professionale a Roma", "Il tuo nuovo sito web a Roma, pensato per portare contatti", "Richiedi una valutazione", "realizzazione siti web"],
  ["lp-restyling-siti-web-roma", "Restyling sito web a Roma", "Rinnova il tuo sito a Roma e trasformalo in uno strumento commerciale", "Valuta il restyling", "restyling sito web"],
  ["lp-landing-page-roma", "Landing page a Roma", "Una landing page chiara per trasformare campagne in richieste", "Crea la landing", "landing page"],
  ["lp-software-custom-roma", "Software custom a Roma", "Uno strumento su misura per semplificare il lavoro operativo", "Parliamo del software", "software custom"],
];

function cleanUrl(filePath) {
  if (filePath === "index.html") return "/";
  return `/${filePath.replace(/index\.html$/, "").replace(/\\/g, "/")}`;
}

function depthPrefix(filePath) {
  const dir = path.dirname(filePath);
  if (dir === ".") return ".";
  return dir.split(/[\\/]+/).map(() => "..").join("/");
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

function link(prefix, href) {
  if (href.startsWith("http")) return href;
  const clean = href.replace(/^\//, "");
  return `${prefix}/${clean}`;
}

function layout(page, body, options = {}) {
  const prefix = depthPrefix(page.file);
  const canonical = `${siteUrl}${cleanUrl(page.file)}`;
  const isLanding = options.landing === true;
  const navHtml = nav.map(([label, href]) => `<a href="${link(prefix, href)}">${label}</a>`).join("");
  const bodyHtml = body.replace(/href="\/(?!\/)/g, `href="${prefix}/`);
  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteUrl}/Logo-Socials.png">
  <link rel="icon" href="${prefix}/New-Favicon-300x300.png">
  <link rel="stylesheet" href="${prefix}/assets/css/styles.css">
  <link rel="stylesheet" href="${prefix}/assets/css/visual-layer.css">
  <script type="application/ld+json">${JSON.stringify(schemaFor(page, canonical))}</script>
</head>
<body>
  <a class="skip-link" href="#main">Vai al contenuto</a>
  <header class="site-header ${isLanding ? "site-header--landing" : ""}">
    <a class="brand" href="${prefix}/" aria-label="${brand}">
      <img src="${prefix}/New-Favicon-300x300.png" alt="" width="34" height="34">
      <span>MikeAngeloVeres</span>
    </a>
    ${isLanding ? `<a class="header-action" href="#form">Preventivo</a>` : `<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button><nav id="site-nav" class="site-nav">${navHtml}</nav><a class="header-action" href="${link(prefix, "/preventivo/")}">Preventivo</a>`}
  </header>
  <main id="main">
    ${bodyHtml}
  </main>
  ${isLanding ? landingFooter() : footer(prefix)}
  <script src="${prefix}/assets/js/main.js"></script>
</body>
</html>`;
}

function schemaFor(page, canonical) {
  return {
    "@context": "https://schema.org",
    "@type": page.schemaType || "ProfessionalService",
    name: brand,
    url: canonical,
    areaServed: ["Italia", "Roma"],
    email: "info@mikeangeloveres.com",
    telephone: "+39 351 533 0669",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via Tiburtina 1447",
      postalCode: "00131",
      addressLocality: "Roma",
      addressCountry: "IT",
    },
    sameAs: [],
  };
}

function footer(prefix) {
  const services = Object.keys(serviceData).map((slug) => `<a href="${prefix}/${slug}/">${serviceData[slug].label}</a>`).join("");
  return `<footer class="site-footer">
    <div>
      <strong>MikeAngeloVeres</strong>
      <p>Siti web, landing page, SEO & performance e software custom per aziende che vogliono crescere con ordine.</p>
    </div>
    <div><h2>Servizi</h2>${services}</div>
    <div><h2>Contatti</h2><a href="mailto:info@mikeangeloveres.com">info@mikeangeloveres.com</a><a href="tel:+393515330669">+39 351 533 0669</a><span>Via Tiburtina 1447, Roma</span></div>
  </footer>`;
}

function landingFooter() {
  return `<footer class="site-footer site-footer--landing"><strong>MikeAngeloVeres</strong><span>Via Tiburtina 1447, Roma</span><a href="mailto:info@mikeangeloveres.com">info@mikeangeloveres.com</a></footer>`;
}

function hero({ eyebrow, h1, text, cta = "Richiedi un preventivo", secondary = "Scopri il metodo", secondaryHref = "/metodo/", visual = true }) {
  return `<section class="hero">
    <div class="hero__content">
      <p class="eyebrow">${esc(eyebrow)}</p>
      <h1>${esc(h1)}</h1>
      <p class="lead">${esc(text)}</p>
      <div class="actions"><a class="btn btn--primary" href="/preventivo/">${esc(cta)}</a><a class="btn btn--ghost" href="${secondaryHref}">${esc(secondary)}</a></div>
      <ul class="proof"><li>Mobile-first</li><li>SEO-ready</li><li>Performance-first</li></ul>
    </div>
    ${visual ? `<div class="hero__panel" aria-label="Sintesi progetto">
      <span class="status">Audit iniziale</span>
      <strong>Strategia, design e sviluppo in un unico percorso.</strong>
      <div class="metric"><span>Core Web Vitals</span><b>Prioritari</b></div>
      <div class="metric"><span>Obiettivo</span><b>Lead qualificati</b></div>
      <div class="metric"><span>Focus</span><b>Business</b></div>
    </div>` : ""}
  </section>`;
}

function sectionHeader(label, title, text = "") {
  return `<div class="section-head"><p class="eyebrow">${esc(label)}</p><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
}

function cards(items, className = "grid-3") {
  return `<div class="${className}">${items.map((item) => `<article class="card"><h3>${esc(item[0])}</h3><p>${esc(item[1])}</p></article>`).join("")}</div>`;
}

function list(items) {
  return `<ul class="check-list">${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

function ctaBlock(title = "Vuoi capire se il progetto ha senso?", text = "Raccontami obiettivi, stato attuale e priorita. Ti rispondo con una valutazione chiara e orientata al risultato.") {
  return `<section class="cta-band"><div><h2>${esc(title)}</h2><p>${esc(text)}</p></div><a class="btn btn--light" href="/preventivo/">Richiedi un preventivo</a></section>`;
}

function formBlock() {
  return `<form class="form" id="form">
    <label>Nome e cognome<input name="name" autocomplete="name" required></label>
    <label>Email<input type="email" name="email" autocomplete="email" required></label>
    <label>Telefono<input type="tel" name="phone" autocomplete="tel"></label>
    <label>Servizio<select name="service"><option>Sito web</option><option>Landing page</option><option>Restyling sito web</option><option>SEO & performance</option><option>Software custom</option></select></label>
    <label>Budget indicativo<select name="budget"><option>1200 - 3000 euro</option><option>3000 - 6000 euro</option><option>6000 - 10000 euro</option><option>10000+ euro</option><option>Da definire</option></select></label>
    <label>Obiettivo del progetto<textarea name="message" rows="5" placeholder="Raccontami cosa vuoi ottenere, se hai gia un sito e quali risultati ti interessano."></textarea></label>
    <button class="btn btn--primary" type="submit">Invia richiesta</button>
    <p class="form-note">Modulo dimostrativo statico: collegarlo a CRM, email o automazione in fase di sviluppo backend.</p>
  </form>`;
}

const pages = [];
function add(file, title, description, body, schemaType) {
  pages.push({ file, title, description, body, schemaType });
}

add("index.html", "Siti Web, Landing Page e SEO per Aziende | Mike Angelo Veres", "Realizzo siti web, landing page e soluzioni custom veloci, moderne e orientate alla conversione.", `${hero({
  eyebrow: "Web design, SEO e sviluppo custom",
  h1: "Siti web progettati per far crescere il tuo business",
  text: "Creo esperienze digitali chiare, veloci e orientate al contatto: dal sito istituzionale alla landing page, fino a strumenti custom per processi specifici.",
  secondary: "Guarda i progetti",
  secondaryHref: "/portfolio/",
})}
<section>${sectionHeader("Trust", "Un sito deve fare piu che essere bello", "Ogni scelta di struttura, copy e interfaccia deve aiutare l'utente a capire, fidarsi e contattarti.")}
${cards([["Design moderno", "Interfacce pulite, leggibili e coerenti con un posizionamento professionale."], ["SEO & performance", "Architettura tecnica, velocita e contenuti pensati per essere trovati."], ["Conversione", "CTA, form e percorsi progettati per richieste qualificate."]])}</section>
<section>${sectionHeader("Servizi", "Soluzioni web focalizzate")}
<div class="service-list">${Object.keys(serviceData).map((slug) => `<a class="service-row" href="/${slug}/"><span>${serviceData[slug].label}</span><p>${serviceData[slug].short}</p></a>`).join("")}</div></section>
<section>${sectionHeader("Problemi", "Cosa risolvo davvero")}
${cards([["Il sito non porta richieste", "Rendo chiari offerta, valore e prossima azione."], ["La presenza online sembra datata", "Ripulisco struttura, visual e messaggio commerciale."], ["SEO e velocita non reggono", "Ottimizzo basi tecniche e contenuti per competere meglio."]])}</section>
<section>${sectionHeader("Metodo", "Un processo ordinato, senza dispersione")}
${cards([["Analisi", "Obiettivi, pubblico, competitor, contenuti e priorita."], ["Strategia e UX", "Architettura, wireframe, copy e percorsi di conversione."], ["Sviluppo", "Implementazione pulita, test mobile, SEO tecnica e lancio."]])}</section>
<section>${sectionHeader("Case study", "Portfolio come prova, non decorazione")}
${cards([["Siti web", "Progetti corporate e professionali con focus su chiarezza e contatto."], ["Software", "Strumenti custom per ridurre lavoro manuale e centralizzare processi."], ["Restyling", "Riposizionamento di siti lenti, confusi o poco credibili."]])}</section>
<section>${sectionHeader("FAQ", "Domande frequenti")}
${cards([["Quanto costa un sito?", "In genere tra 1200 e 6000 euro, in base a contenuti, funzionalita e livello di personalizzazione."], ["Lavori anche su Roma?", "Si, Roma e il primo focus commerciale locale del sito."], ["Il sito sara ottimizzato SEO?", "Si, la struttura nasce con SEO tecnica, performance e contenuti coerenti."]])}</section>
${ctaBlock()}`);

add("servizi/index.html", "Servizi Web, SEO e Software Custom | Mike Angelo Veres", "Scopri servizi per siti web, landing page, restyling, SEO & performance e software custom.", `${hero({ eyebrow: "Servizi", h1: "Soluzioni web focalizzate su risultati misurabili", text: "Ogni servizio ha un obiettivo preciso: rendere la tua presenza digitale piu chiara, veloce, credibile e capace di generare contatti.", visual: false })}
<section>${sectionHeader("Aree", "Cosa posso progettare per te")}
<div class="service-list">${Object.keys(serviceData).map((slug) => `<a class="service-row" href="/${slug}/"><span>${serviceData[slug].label}</span><p>${serviceData[slug].short}</p></a>`).join("")}</div></section>${ctaBlock()}`);

add("portfolio/index.html", "Portfolio Siti Web, Software e Restyling | Mike Angelo Veres", "Case study e progetti web organizzati per siti web, software custom e restyling.", `${hero({ eyebrow: "Portfolio", h1: "Progetti pensati per chiarire valore e generare azione", text: "Il portfolio e organizzato per contesto, problema, soluzione e risultato: non solo schermate, ma decisioni di progetto.", visual: false })}
<section>${sectionHeader("Categorie", "Esplora i case study")}
${cards([["Siti web", "Presenze digitali professionali per aziende e professionisti."], ["Software", "Strumenti custom per processi e automazioni."], ["Restyling", "Riprogettazioni di siti con problemi di design, SEO o conversione."]])}
<div class="actions"><a class="btn btn--ghost" href="/portfolio/siti-web/">Siti web</a><a class="btn btn--ghost" href="/portfolio/software/">Software</a><a class="btn btn--ghost" href="/portfolio/restyling/">Restyling</a></div></section>${ctaBlock("Hai un progetto simile?", "Partiamo dal problema, non dal template.")}`);

add("metodo/index.html", "Metodo di Lavoro | Strategia, UX, SEO e Sviluppo", "Un processo chiaro per progettare siti web e soluzioni digitali orientate a business, SEO e conversione.", `${hero({ eyebrow: "Metodo", h1: "Un processo ordinato per evitare siti belli ma inutili", text: "Dal primo audit al lancio, ogni fase serve a ridurre confusione e aumentare qualita delle decisioni.", visual: false })}
<section>${sectionHeader("Processo", "Dall'analisi al miglioramento")}
${cards([["Analisi", "Obiettivi, pubblico, mercato, contenuti e vincoli."], ["Strategia", "Priorita commerciali, sitemap, messaggi e CTA."], ["Design", "Interfaccia mobile-first, premium, leggibile e coerente."], ["Sviluppo", "Codice pulito, performance, SEO tecnica e tracciamenti."], ["Revisione", "Test reali su contenuti, mobile e percorsi utente."], ["Lancio", "Controlli finali, redirect, indexability e ottimizzazione."]])}</section>${ctaBlock()}`);

add("chi-sono/index.html", "Chi Sono | Mike Angelo Veres", "Approccio, visione e metodo di lavoro per siti web, SEO, performance e software custom.", `${hero({ eyebrow: "Chi sono", h1: "Progetto soluzioni web con ordine, precisione e focus sul business", text: "Lavoro con aziende, startup, professionisti e attivita locali che vogliono una presenza digitale piu chiara, veloce e credibile.", visual: false })}
<section>${sectionHeader("Approccio", "Non un tuttofare, ma un partner focalizzato")}
${cards([["Chiarezza", "Prima capiamo obiettivo, target e percorso di conversione."], ["Qualita", "Design, contenuti e sviluppo devono lavorare insieme."], ["Affidabilita", "Processo trasparente, scelte motivate e attenzione alla manutenzione."]])}</section>${ctaBlock()}`);

add("preventivo/index.html", "Richiedi un Preventivo | Siti Web, SEO e Software Custom", "Raccontami il tuo progetto e ricevi una valutazione chiara per sito web, landing page, restyling, SEO o software custom.", `<section class="split-hero"><div><p class="eyebrow">Preventivo</p><h1>Richiedi un preventivo chiaro per il tuo progetto web</h1><p class="lead">Compila i campi principali: mi aiutano a capire priorita, budget e livello di urgenza prima della call.</p>${cards([["1. Analisi", "Leggo la richiesta e individuo le informazioni mancanti."], ["2. Call", "Allineiamo obiettivi, vincoli e prossimi step."], ["3. Proposta", "Ricevi una proposta coerente con budget e priorita."]], "grid-3 compact")}</div>${formBlock()}</section>`);

add("contatti/index.html", "Contatti | Mike Angelo Veres", "Contatta Mike Angelo Veres per siti web, landing page, SEO, performance e software custom.", `${hero({ eyebrow: "Contatti", h1: "Parliamo del tuo progetto", text: "Puoi scrivermi per una prima valutazione o usare la pagina preventivo se hai gia un'idea chiara.", cta: "Richiedi un preventivo", secondary: "Invia una email", secondaryHref: "mailto:info@mikeangeloveres.com", visual: false })}
<section>${sectionHeader("Riferimenti", "Contatti diretti")}
${cards([["Email", "info@mikeangeloveres.com"], ["Telefono", "+39 351 533 0669"], ["Sede", "Via Tiburtina 1447, 00131 Roma"]])}</section>`);

add("blog/index.html", "Blog su Siti Web, SEO, Landing e Software Custom", "Guide pratiche per aziende e professionisti su siti web, SEO, landing page, restyling e software custom.", `${hero({ eyebrow: "Blog", h1: "Guide pratiche per prendere decisioni migliori sul web", text: "Articoli pensati per supportare le pagine SEO e aiutare aziende e professionisti a capire cosa serve davvero.", visual: false })}
<section>${sectionHeader("Articoli", "Cluster Roma e Italia")}
<div class="post-list">${blogPosts.map(([slug, title, desc]) => `<a class="post-row" href="/blog/${slug}/"><span>${esc(title)}</span><p>${esc(desc)}</p></a>`).join("")}</div></section>`, "Blog");

for (const [slug, data] of Object.entries(serviceData)) {
  add(`${slug}/index.html`, data.title, data.meta, servicePage(slug, data, false));
  add(`${slug}-roma/index.html`, data.localTitle, data.localMeta, servicePage(slug, data, true));
}

for (const [slug, title, desc, keyword, money] of blogPosts) {
  add(`blog/${slug}/index.html`, `${title} | Mike Angelo Veres`, desc, blogPage(title, desc, keyword, money), "BlogPosting");
}

for (const category of [["siti-web", "Portfolio Siti Web", "Siti web professionali con focus su chiarezza, SEO e conversione.", "/realizzazione-siti-web/"], ["software", "Portfolio Software Custom", "Soluzioni su misura per processi, automazioni e gestione operativa.", "/software-custom/"], ["restyling", "Portfolio Restyling", "Riprogettazioni di siti datati, lenti o poco efficaci.", "/restyling-siti-web/"]]) {
  add(`portfolio/${category[0]}/index.html`, `${category[1]} | Mike Angelo Veres`, category[2], portfolioPage(category));
}

for (const landing of landingPages) {
  const [slug, title, h1] = landing;
  add(`${slug}/index.html`, `${title} | Preventivo Rapido`, `${title}: richiedi una valutazione chiara e orientata alla conversione.`, landingPage(landing));
}

function servicePage(slug, data, local) {
  const title = local ? data.localH1 : data.h1;
  const keyword = local ? data.localKeyword : data.nationalKeyword;
  const related = local ? data.localBlogs : data.relatedBlogs;
  const counterpart = local ? `/${slug}/` : `/${slug}-roma/`;
  return `${hero({
    eyebrow: local ? "Servizio locale Roma" : "Servizio nazionale",
    h1: title,
    text: local ? `Una pagina e un percorso pensati per aziende, professionisti e attivita di Roma che cercano ${keyword} con un partner focalizzato.` : `Un servizio per aziende e professionisti che cercano ${keyword} con design moderno, SEO e conversione nello stesso progetto.`,
    cta: local ? "Richiedi un preventivo per Roma" : "Richiedi un preventivo",
    secondary: local ? "Vedi servizio nazionale" : "Vedi versione Roma",
    secondaryHref: counterpart,
  })}
<section>${sectionHeader("Problema", local ? "Le aziende locali non possono permettersi siti confusi" : "Un sito senza strategia diventa un costo")}
${cards([[local ? "Competizione locale" : "Messaggio poco chiaro", local ? "A Roma la scelta e ampia: il sito deve chiarire subito perche contattarti." : "Se l'utente non capisce cosa offri e perche fidarsi, esce."], ["Esperienza mobile", "La maggior parte delle visite arriva da smartphone: priorita a velocita e percorsi semplici."], ["SEO e conversione", "Essere trovati serve poco se la pagina non accompagna verso una richiesta."]])}</section>
<section>${sectionHeader("Soluzione", data.label)}
<div class="two-col"><div><h3>Cosa include</h3>${list(data.include)}</div><div><h3>Benefici</h3>${list(data.benefits)}</div></div></section>
<section>${sectionHeader("Processo", "Come lavoriamo")}
${cards([["Audit", "Analisi di obiettivi, pubblico, competitor e contenuti."], ["Progettazione", "Sitemap, wireframe, copy e gerarchia visuale."], ["Sviluppo e lancio", "Implementazione, test, SEO tecnica e messa online."]])}</section>
<section>${sectionHeader("Trust", "Portfolio e contenuti collegati")}
<div class="actions"><a class="btn btn--ghost" href="/portfolio/">Guarda il portfolio</a>${related.map((href) => `<a class="btn btn--ghost" href="${href}">Articolo correlato</a>`).join("")}</div></section>
<section>${sectionHeader("FAQ", local ? "Domande frequenti per Roma" : "Domande frequenti")}
${cards([["Quanto tempo serve?", "Dipende da contenuti e complessita. Un sito o una landing snella puo partire in poche settimane."], ["Si parte da un template?", "La struttura nasce dagli obiettivi. Si possono usare componenti efficienti, ma senza effetto generico."], ["Posso gestirlo dopo?", "Si, il progetto deve restare gestibile e chiaro anche dopo il lancio."]])}</section>
${ctaBlock(local ? "Vuoi capire se il progetto funziona su Roma?" : "Vuoi trasformare il sito in uno strumento commerciale?")}`;
}

function blogPage(title, desc, keyword, money) {
  return `<article class="article">
    <p class="eyebrow">Guida SEO</p>
    <h1>${esc(title)}</h1>
    <p class="lead">${esc(desc)}</p>
    <h2>Scenario</h2>
    <p>Chi cerca informazioni su ${esc(keyword)} spesso ha gia percepito un problema: il sito non comunica bene, non porta contatti o non supporta piu gli obiettivi commerciali.</p>
    <h2>Cosa valutare</h2>
    <p>La scelta corretta parte da obiettivo, pubblico, offerta, contenuti disponibili e livello di urgenza. Prezzo e grafica contano, ma non bastano a costruire una presenza utile.</p>
    <h2>Consigli pratici</h2>
    ${list(["Definisci una CTA principale prima di progettare le sezioni.", "Verifica mobile, velocita e leggibilita dei contenuti.", "Collega ogni pagina informativa a una money page coerente.", "Misura contatti, call e qualita delle richieste."])}
    <div class="article-cta"><h2>Pagina collegata</h2><p>Approfondisci il servizio piu vicino a questo tema.</p><a class="btn btn--primary" href="${money}">Vai alla pagina servizio</a></div>
  </article>${ctaBlock("Vuoi applicare questi criteri al tuo progetto?")}`;
}

function portfolioPage([slug, title, desc, serviceHref]) {
  return `${hero({ eyebrow: "Portfolio", h1: title, text: desc, visual: false })}
<section>${sectionHeader("Case studies", "Struttura dei progetti")}
${cards([["Contesto", "Azienda o professionista con necessita di rendere piu chiara la propria offerta."], ["Problema", "Messaggio dispersivo, sito lento, UX mobile debole o processo manuale."], ["Soluzione", "Nuova architettura, interfaccia pulita, SEO tecnica e percorso verso la richiesta."], ["Risultato", "Migliore chiarezza, maggiore fiducia e base piu solida per acquisire lead."]], "grid-4")}</section>
<section class="cta-band"><div><h2>Hai bisogno di un progetto simile?</h2><p>Partiamo dagli obiettivi e costruiamo la soluzione piu adatta.</p></div><a class="btn btn--light" href="${serviceHref}">Vedi servizio</a></section>`;
}

function landingPage([slug, title, h1, cta, service]) {
  return `<section class="landing-hero"><div><p class="eyebrow">Roma · ${esc(service)}</p><h1>${esc(h1)}</h1><p class="lead">Una pagina o un progetto web essenziale, veloce e focalizzato su contatti qualificati. Niente dispersione, solo cio che serve per capire, fidarsi e richiedere una proposta.</p><div class="actions"><a class="btn btn--primary" href="#form">${esc(cta)}</a><a class="btn btn--ghost" href="tel:+393515330669">Chiama</a></div></div>${formBlock()}</section>
<section>${sectionHeader("Benefici", "Perche funziona")}
${cards([["Messaggio diretto", "Headline e contenuti coerenti con cio che l'utente ha cercato."], ["Mobile rapido", "Layout pensato per smartphone, contatto e compilazione semplice."], ["Lead migliori", "Form qualificante per capire budget, urgenza e obiettivo."]])}</section>
<section>${sectionHeader("Include", "Cosa preparo")}
${cards([["Strategia", "Obiettivo, pubblico, offerta e priorita."], ["Design e copy", "Struttura chiara, testo commerciale e CTA."], ["Tracking", "Eventi conversione pronti per misurare i risultati."]])}</section>
<section>${sectionHeader("FAQ", "Risposte rapide")}
${cards([["Quanto costa?", "Dipende da contenuti e funzionalita. Per siti web si parte in genere da 1200 euro."], ["Serve una call?", "Si, una breve call aiuta a evitare preventivi generici."], ["Lavori solo a Roma?", "Il focus Ads e Roma, ma posso lavorare con aziende in tutta Italia."]])}</section>`;
}

async function writePage(page) {
  const full = path.join(root, page.file);
  await mkdir(path.dirname(full), { recursive: true });
  const isLanding = page.file.startsWith("lp-");
  await writeFile(full, layout(page, page.body, { landing: isLanding }), "utf8");
}

async function main() {
  for (const page of pages) await writePage(page);
  await mkdir(path.join(root, "assets/css"), { recursive: true });
  await mkdir(path.join(root, "assets/js"), { recursive: true });
  await writeFile(path.join(root, "assets/css/styles.css"), css(), "utf8");
  await writeFile(path.join(root, "assets/js/main.js"), js(), "utf8");
  const urls = pages.map((page) => `  <url><loc>${siteUrl}${cleanUrl(page.file)}</loc></url>`).join("\n");
  await writeFile(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, "utf8");
  await writeFile(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`, "utf8");
}

function css() {
  return `:root{--primary:#5c16ef;--primary-strong:#4b0fd0;--secondary:#100020;--accent:#b080f0;--bg:#f8f9fa;--surface:#fff;--surface-dark:#0b0614;--text:#111827;--muted:#4b5563;--border:#e5e7eb;--violet-soft:#f4f0ff;--shadow:0 20px 50px rgba(17,24,39,.08);color-scheme:light}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.55}a{color:inherit;text-decoration:none}img{max-width:100%;height:auto}.skip-link{position:absolute;left:-999px;top:1rem;background:var(--text);color:#fff;padding:.75rem 1rem;z-index:10}.skip-link:focus{left:1rem}.site-header{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:1rem;padding:1rem clamp(1rem,4vw,4rem);background:rgba(248,249,250,.92);backdrop-filter:blur(16px);border-bottom:1px solid var(--border)}.brand{display:flex;align-items:center;gap:.65rem;font-weight:800;letter-spacing:0}.brand img{border-radius:8px}.site-nav{margin-left:auto;display:none;gap:1.1rem;color:var(--muted);font-weight:650}.site-nav a:hover{color:var(--primary)}.header-action,.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;border-radius:8px;padding:.8rem 1rem;font-weight:800}.header-action{margin-left:auto;background:var(--primary);color:#fff}.menu-toggle{margin-left:auto;border:1px solid var(--border);border-radius:8px;background:#fff;padding:.7rem .9rem;font-weight:800}.site-header.nav-open .site-nav{position:absolute;display:grid;left:1rem;right:1rem;top:74px;padding:1rem;background:#fff;border:1px solid var(--border);border-radius:8px;box-shadow:var(--shadow)}main{overflow:hidden}.hero,.split-hero,.landing-hero{display:grid;gap:2rem;padding:clamp(3rem,8vw,7rem) clamp(1rem,4vw,4rem);max-width:1240px;margin:auto}.hero{grid-template-columns:1fr}.eyebrow{margin:0 0 .8rem;color:var(--primary);font-weight:850;text-transform:uppercase;font-size:.78rem;letter-spacing:.08em}h1,h2,h3{line-height:1.05;letter-spacing:0;margin:0}h1{font-size:clamp(2.45rem,7vw,5.8rem);max-width:970px}h2{font-size:clamp(1.75rem,4vw,3.2rem)}h3{font-size:1.12rem}.lead{font-size:clamp(1.06rem,2vw,1.25rem);color:var(--muted);max-width:720px}.actions{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:1.4rem}.btn--primary{background:var(--primary);color:#fff;box-shadow:0 14px 28px rgba(92,22,239,.22)}.btn--primary:hover{background:var(--primary-strong)}.btn--ghost{background:#fff;border:1px solid var(--border);color:var(--text)}.btn--light{background:#fff;color:var(--secondary)}.proof{display:flex;flex-wrap:wrap;gap:.55rem;padding:0;margin:1.5rem 0 0;list-style:none}.proof li{background:var(--violet-soft);color:var(--secondary);border:1px solid rgba(92,22,239,.14);border-radius:999px;padding:.45rem .7rem;font-weight:750;font-size:.9rem}.hero__panel{align-self:center;background:var(--surface-dark);color:#fff;border-radius:12px;padding:1.4rem;box-shadow:var(--shadow);display:grid;gap:1rem}.hero__panel strong{font-size:1.6rem;line-height:1.1}.status{width:max-content;color:#fff;background:var(--primary);border-radius:999px;padding:.35rem .65rem;font-size:.82rem;font-weight:800}.metric{display:flex;justify-content:space-between;gap:1rem;border-top:1px solid rgba(255,255,255,.14);padding-top:.8rem}.metric span{color:#d1d5db}section{padding:clamp(2.6rem,6vw,5rem) clamp(1rem,4vw,4rem);max-width:1240px;margin:auto}.section-head{max-width:760px;margin-bottom:1.6rem}.section-head p:not(.eyebrow){color:var(--muted);font-size:1.05rem}.grid-3,.grid-4{display:grid;gap:1rem}.card{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:1.2rem;box-shadow:0 12px 32px rgba(17,24,39,.04)}.card p{color:var(--muted);margin-bottom:0}.service-list,.post-list{display:grid;gap:.8rem}.service-row,.post-row{display:grid;gap:.25rem;padding:1.1rem;background:#fff;border:1px solid var(--border);border-radius:8px}.service-row span,.post-row span{font-size:1.2rem;font-weight:850}.service-row p,.post-row p{margin:0;color:var(--muted)}.two-col{display:grid;gap:1rem}.two-col>div{background:#fff;border:1px solid var(--border);border-radius:8px;padding:1.2rem}.check-list{display:grid;gap:.7rem;margin:1rem 0 0;padding:0;list-style:none}.check-list li{padding-left:1.7rem;position:relative;color:var(--muted)}.check-list li:before{content:"";position:absolute;left:0;top:.35rem;width:.75rem;height:.75rem;border-radius:3px;background:var(--primary)}.cta-band{max-width:none;margin:clamp(2rem,5vw,4rem) 0 0;padding:clamp(2rem,5vw,4rem);background:var(--secondary);color:#fff;display:grid;gap:1.3rem;align-items:center}.cta-band p{color:#e5e7eb;max-width:720px}.form{background:#fff;border:1px solid var(--border);border-radius:12px;padding:1.1rem;box-shadow:var(--shadow);display:grid;gap:.85rem}.form label{display:grid;gap:.35rem;font-weight:750;color:var(--text)}input,select,textarea{width:100%;border:1px solid var(--border);border-radius:8px;padding:.82rem .9rem;font:inherit;background:#fff;color:var(--text)}textarea{resize:vertical}.form-note{font-size:.88rem;color:var(--muted);margin:0}.article{max-width:820px;margin:auto;padding:clamp(3rem,8vw,7rem) 1rem}.article h1{font-size:clamp(2.2rem,6vw,4.6rem)}.article h2{margin-top:2rem;font-size:1.8rem}.article p{color:var(--muted);font-size:1.06rem}.article-cta{margin-top:2rem;background:var(--violet-soft);border:1px solid rgba(92,22,239,.15);border-radius:8px;padding:1.2rem}.landing-hero{max-width:1180px;grid-template-columns:1fr}.site-footer{display:grid;gap:1.5rem;padding:2.2rem clamp(1rem,4vw,4rem);background:#fff;border-top:1px solid var(--border);color:var(--muted)}.site-footer strong{display:block;color:var(--text);font-size:1.15rem}.site-footer h2{font-size:1rem;color:var(--text);margin-bottom:.6rem}.site-footer a,.site-footer span{display:block;margin:.25rem 0}.site-footer--landing{display:flex;flex-wrap:wrap;align-items:center}.compact .card{padding:1rem}@media (min-width:760px){.site-nav{display:flex}.menu-toggle{display:none}.header-action{margin-left:0}.hero{grid-template-columns:minmax(0,1.1fr) minmax(320px,.55fr)}.split-hero,.landing-hero{grid-template-columns:minmax(0,1fr) minmax(340px,.72fr);align-items:start}.grid-3{grid-template-columns:repeat(3,1fr)}.grid-4{grid-template-columns:repeat(4,1fr)}.two-col{grid-template-columns:1fr 1fr}.cta-band{grid-template-columns:1fr auto}.site-footer{grid-template-columns:1.3fr 1fr 1fr}}`;
}

function js() {
  return `const header=document.querySelector(".site-header");const toggle=document.querySelector(".menu-toggle");if(toggle&&header){toggle.addEventListener("click",()=>{const open=header.classList.toggle("nav-open");toggle.setAttribute("aria-expanded",String(open));});}`;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
