/* =========================================================
   CONFIGURATION — c'est ici que tu colles tes liens
   ========================================================= */
const CONFIG = {
  // Ton numéro WhatsApp au format international, sans "+" ni espaces. Ex : "2250700000000"
  whatsapp: "242050586719",

  // Tes liens de paiement (Chariow, Moneroo, PayDunya, CinetPay, FedaPay, Stripe...)
  paymentLinks: {
    standard: "https://jpxvvhiv.mychariow.market/prd_1xvg9ea9/checkout",
    premium: "https://jpxvvhiv.mychariow.market/prd_6ug8xf53/checkout",
  },

  // Date et heure du webinaire gratuit (heure GMT, adapte si besoin)
  webinarDate: "2026-12-18T20:30:00Z",
};

const PLANS = {
  standard: { name: "Formule Standard", price: "30 000", sub: "5 formations · 3 lives / semaine · 1 mois" },
  premium: { name: "Formule Premium", price: "50 000", sub: "9 formations · 4 lives / semaine · 2 mois" },
};

/* =========================================================
   CATALOGUE — pour ajouter une formation, ajoute un bloc ici.
   standard: true  -> incluse dans Standard ET Premium
   standard: false -> exclusive Premium
   Couleurs de tag : tag--red, tag--teal, tag--slate, tag--orange, tag--violet, tag--green, tag--blue
   ========================================================= */
const COURSES = [
  {
    id: "ugc-ia", short: "Vidéos UGC avec l'IA", img: "img/ugc.webp", standard: true,
    tag: ["UGC IA", "tag--red"],
    title: "Créer des vidéos UGC ultra-réalistes avec l'IA",
    hook: "Donne vie à tes produits avec des vidéos publicitaires authentiques, sans caméra ni tournage.",
    desc: "Crée des vidéos UGC réalistes avec l'IA pour présenter des produits, les vendre à des marques ou les utiliser dans tes propres publicités.",
    meta: ["100% en ligne", "Accès illimité"],
  },
  {
    id: "createur-ia", short: "Créateur IA (vidéos IA)", img: "img/ia.webp", standard: true,
    tag: ["Vidéos IA", "tag--violet"],
    title: "Créateur IA : maîtrise la création de vidéos IA",
    hook: "Crée des vidéos publicitaires IA, close, vends.",
    desc: "Crée des vidéos publicitaires avec l'IA, propose-les à des clients, close et vends tes services.",
    meta: ["2 heures", "9 leçons"],
  },
  {
    id: "capcut", short: "Montage CapCut PC", img: "img/capcut.webp", standard: true,
    tag: ["Montage", "tag--slate"],
    title: "Deviens un pro du montage vidéo avec CapCut PC",
    hook: "Rends tes vidéos plus dynamiques et captivantes.",
    desc: "Maîtrise CapCut sur ordinateur : coupes, sous-titres, effets, transitions et export pour des vidéos qui retiennent l'attention.",
    meta: ["CapCut PC", "Tous niveaux"],
  },
  {
    id: "tunnel", short: "Landing pages et tunnels de vente", img: "img/tunnel.webp", standard: true,
    tag: ["Vente", "tag--orange"],
    title: "Création de landing pages et tunnels de vente",
    hook: "Apprends à construire des tunnels qui vendent, étape par étape.",
    desc: "Construis tes landing pages et tes tunnels de vente : page de capture, page de vente, paiement et relances.",
    meta: ["10 heures", "45 leçons"],
  },
  {
    id: "produits", short: "Produits digitaux", img: "img/produits.webp", standard: true,
    tag: ["Business", "tag--red"],
    title: "Créer et lancer des produits digitaux rentables",
    hook: "Apprends à créer, vendre et générer des revenus 100% en ligne.",
    desc: "Crée tes propres e-books, formations ou templates, fixe ton prix et lance-les en ligne.",
    meta: ["4 heures", "15 leçons"],
  },
  {
    id: "youtube", short: "Automatisation YouTube", img: "img/youtube.webp", standard: false,
    tag: ["YouTube", "tag--red"],
    title: "Gagner de l'argent avec l'automatisation YouTube",
    hook: "Génère des revenus avec YouTube sans montrer ton visage.",
    desc: "Crée une chaîne YouTube sans montrer ton visage : niche, scripts, voix off, montage et monétisation.",
    meta: ["Faceless", "Débutant"],
  },
  {
    id: "tiktok", short: "TikTok faceless", img: "img/tiktok.webp", standard: false,
    tag: ["TikTok", "tag--teal"],
    title: "TikTok faceless : gagne de l'argent depuis l'Afrique",
    hook: "Génère des revenus sans montrer ton visage.",
    desc: "Lance un compte TikTok sans visage, publie du contenu qui accroche et découvre comment monétiser ton audience.",
    meta: ["Faceless", "Débutant"],
  },
  {
    id: "whatsapp", short: "WhatsApp Business", img: "img/whatsapp.webp", standard: false,
    tag: ["WhatsApp", "tag--green"],
    title: "WhatsApp Business : transforme tes conversations en ventes",
    hook: "Attire des clients, automatise tes échanges et développe tes ventes en ligne.",
    desc: "Configure WhatsApp Business, crée ton catalogue, automatise tes réponses et transforme tes discussions en commandes.",
    meta: ["4 semaines", "25 leçons"],
  },
  {
    id: "meta-ads", short: "Meta Ads", img: "img/metaads.webp", standard: false,
    tag: ["Meta Ads", "tag--blue"],
    title: "Meta Ads : crée des campagnes publicitaires qui convertissent",
    hook: "Apprends à cibler les bons clients, optimiser tes publicités et développer ton activité grâce à Facebook et Instagram.",
    desc: "Lance tes campagnes Facebook et Instagram : ciblage, création des publicités, budget, suivi des résultats et optimisation.",
    meta: ["12 heures", "45 leçons"],
  },
];

const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Liens WhatsApp ---------- */
function waLink(text) {
  const msg = encodeURIComponent(text || "Bonjour EduNova Academy, j'ai une question sur le programme d'accompagnement.");
  return CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${msg}` : `https://wa.me/?text=${msg}`;
}
$$(".js-whatsapp").forEach((a) => {
  if (a.id === "doneWa") return;
  a.href = waLink();
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- En-tête : ombre au scroll + barre mobile ---------- */
const header = $("#header");
const mobileCta = $("#mobileCta");
const hero = $(".hero");
const tarifs = $("#tarifs");
let tarifsVisible = false;

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
  const pastHero = hero.getBoundingClientRect().bottom < 0;
  const show = pastHero && !tarifsVisible;
  mobileCta.classList.toggle("is-visible", show);
  mobileCta.setAttribute("aria-hidden", String(!show));
  $("a", mobileCta).tabIndex = show ? 0 : -1;
  document.body.classList.toggle("has-mobile-cta", show);
}
new IntersectionObserver(([e]) => { tarifsVisible = e.isIntersecting; onScroll(); }, { threshold: 0.15 }).observe(tarifs);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Menu mobile ---------- */
const burger = $("#burger");
const nav = $("#nav");
function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  nav.classList.toggle("is-open", open);}
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); } });

/* ---------- Lien actif dans la navigation ---------- */
const navLinks = $$('.nav a[href^="#"]:not(.btn)');
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((l) => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });

/* ---------- Compte à rebours webinaire ---------- */
const countdown = $("#countdown");
const target = new Date(CONFIG.webinarDate).getTime();
function tick() {
  const diff = target - Date.now();
  if (Number.isNaN(target)) { countdown.textContent = ""; return; }
  if (diff <= 0) {
    countdown.textContent = "Inscriptions ouvertes";
    $(".topbar__text strong").textContent = "Merci d'avoir suivi le webinaire !";
    return;
  }
  const d = Math.floor(diff / 864e5);
  const h = Math.floor((diff % 864e5) / 36e5);
  const m = Math.floor((diff % 36e5) / 6e4);
  const s = Math.floor((diff % 6e4) / 1e3);
  const pad = (n) => String(n).padStart(2, "0");
  countdown.textContent = `${d ? d + "j " : ""}${pad(h)}h ${pad(m)}m ${pad(s)}s`;
  setTimeout(tick, 1000);
}
tick();

/* ---------- Catalogue : rendu des cartes ---------- */
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const badge = (c, id) => c.standard
  ? `<span class="fbadge fbadge--both"${id ? ` id="${id}"` : ""}>Standard + Premium</span>`
  : `<span class="fbadge fbadge--prem"${id ? ` id="${id}"` : ""}>Premium</span>`;

$("#courses").innerHTML = COURSES.map((c) => `
  <article class="course" data-formula="${c.standard ? "standard" : "premium"}">
    <div class="course__side">
      <div class="course__img"><img src="${c.img}" alt="Affiche de la formation ${esc(c.short)}" loading="lazy" width="640" height="640"></div>
      <button class="course__more" type="button" data-course="${c.id}" aria-label="Voir les détails : ${esc(c.title)}">Détails<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </div>
    <div class="course__body">
      <div class="course__top"><span class="tag ${c.tag[1]}">${esc(c.tag[0])}</span>${badge(c)}</div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.desc)}</p>
      <ul class="course__meta">${c.meta.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
    </div>
  </article>`).join("");

const nStd = COURSES.filter((c) => c.standard).length;
$("#nAll").textContent = COURSES.length;
$("#nStd").textContent = nStd;
$("#nPrem").textContent = COURSES.length - nStd;

/* Lignes du tableau comparatif */
{
  const yes = '<svg class="ck" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg><span class="sr-only">Inclus</span>';
  const no = '<span class="dash" aria-hidden="true">—</span><span class="sr-only">Non inclus</span>';
  const rows = COURSES.map((c) => `<tr><th scope="row">${esc(c.short)}</th><td>${c.standard ? yes : no}</td><td class="is-premium">${yes}</td></tr>`).join("");
  const tail = `<tr><th scope="row">Groupe privé des membres</th><td>${yes}</td><td class="is-premium">${yes}</td></tr>
    <tr><th scope="row">Plan d'action et ressources</th><td>${yes}</td><td class="is-premium">${yes}</td></tr>
    <tr class="compare__cta"><th scope="row"><span class="sr-only">Choisir</span></th><td><button class="btn btn--outline btn--sm" data-plan="standard">Standard</button></td><td class="is-premium"><button class="btn btn--primary btn--sm" data-plan="premium">Premium</button></td></tr>`;
  $("#compareBody").insertAdjacentHTML("beforeend", `<tr class="compare__group"><th scope="colgroup" colspan="3">Formations</th></tr>` + rows + tail);
}

/* ---------- Filtres des formations ---------- */
const filters = $$(".filter");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
    const f = btn.dataset.filter;
    $$(".course").forEach((c) => c.classList.toggle("is-hidden", f !== "all" && c.dataset.formula !== f));
  });
});

/* ---------- Apparition au scroll ---------- */
if (!reduceMotion && "IntersectionObserver" in window) {
  const items = $$(".fit__col, .course, .step, .plan, .faq details, .section__head, .mentor__photo, .mentor__copy, .included, .compare");
  items.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const siblings = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
      e.target.style.transitionDelay = Math.min(siblings.indexOf(e.target), 5) * 60 + "ms";
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
}

/* ---------- Fenêtres (fiche formation + inscription) ---------- */
let lastFocus = null;
let openDialog = null;
function showDialog(m, focusEl) {
  if (!openDialog) lastFocus = document.activeElement;
  if (openDialog && openDialog !== m) openDialog.hidden = true;
  openDialog = m;
  m.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => (focusEl || $(".modal__close", m)).focus(), 50);
}
function hideDialog() {
  if (!openDialog) return;
  openDialog.hidden = true;
  openDialog = null;
  document.body.style.overflow = "";
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}
$$(".modal").forEach((m) => {
  $$("[data-close]", m).forEach((b) => b.addEventListener("click", hideDialog));
  m.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideDialog();
    if (e.key !== "Tab") return;
    const f = $$("button, a[href], input, select", m).filter((el) => el.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
});

/* Fiche d'une formation */
const courseModal = $("#courseModal");
function openCourse(id) {
  const c = COURSES.find((x) => x.id === id);
  if (!c) return;
  $("#cmImg").src = c.img;
  $("#cmImg").alt = "Affiche de la formation " + c.short;
  $("#cmTag").className = "tag " + c.tag[1];
  $("#cmTag").textContent = c.tag[0];
  $("#cmBadge").outerHTML = badge(c, "cmBadge");
  $("#cmTitle").textContent = c.title;
  $("#cmHook").textContent = c.hook;
  $("#cmDesc").textContent = c.desc;
  $("#cmMeta").innerHTML = c.meta.map((m) => `<li>${esc(m)}</li>`).join("");
  $("#cmAvail").innerHTML = c.standard
    ? "Incluse dans les formules <strong>Standard</strong> et <strong>Premium</strong>."
    : "Exclusive à la formule <strong>Premium</strong>.";
  $("#cmActions").innerHTML = c.standard
    ? '<button class="btn btn--outline" data-plan="standard">Standard · 30 000 FCFA</button><button class="btn btn--primary" data-plan="premium">Premium · 50 000 FCFA</button>'
    : '<button class="btn btn--primary btn--block" data-plan="premium">Choisir Premium · 50 000 FCFA</button>';
  showDialog(courseModal);
}

/* Inscription */
const modal = $("#checkout");
const form = $("#signupForm");
let currentPlan = "premium";

function openModal(plan) {
  if (!PLANS[plan]) return;
  currentPlan = plan;
  $("#sumPlan").textContent = PLANS[plan].name;
  $("#sumSub").textContent = PLANS[plan].sub;
  $("#sumPrice").textContent = PLANS[plan].price;
  $("#checkoutForm").hidden = false;
  $("#checkoutDone").hidden = true;
  showDialog(modal, $("#fName"));
}

// Délégation : marche aussi pour les boutons créés dynamiquement
document.addEventListener("click", (e) => {
  const p = e.target.closest("[data-plan]");
  if (p) { e.preventDefault(); openModal(p.dataset.plan); return; }
  const c = e.target.closest("[data-course]");
  if (c) openCourse(c.dataset.course);
});

/* Validation */
const rules = {
  fName: (v) => (v.trim().length >= 2 ? "" : "Indique ton nom complet."),
  fPhone: (v) => (v.replace(/[^\d]/g, "").length >= 8 ? "" : "Indique un numéro WhatsApp valide, avec l'indicatif du pays."),
  fEmail: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Cette adresse e-mail ne semble pas valide."),
};
function validate(id) {
  const input = $("#" + id);
  const msg = rules[id](input.value);
  $("#" + id + "Err").textContent = msg;
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}
Object.keys(rules).forEach((id) => {
  const input = $("#" + id);
  input.addEventListener("blur", () => { if (input.value) validate(id); });
  // Efface l'erreur pendant la saisie (évite que le bouton bouge au moment du clic)
  input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") validate(id); });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = Object.keys(rules).map(validate);
  if (results.includes(false)) {
    const firstBad = Object.keys(rules)[results.indexOf(false)];
    $("#" + firstBad).focus();
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  data.plan = PLANS[currentPlan].name;
  data.price = PLANS[currentPlan].price + " FCFA";
  data.date = new Date().toISOString();

  // Sauvegarde locale du prospect (utile pour tes tests)
  try {
    const leads = JSON.parse(localStorage.getItem("edunova_leads") || "[]");
    leads.push(data);
    localStorage.setItem("edunova_leads", JSON.stringify(leads));
  } catch (_) {}

  const btn = $("#payBtn");
  btn.classList.add("is-loading");
  btn.textContent = "Redirection…";

  const link = CONFIG.paymentLinks[currentPlan];
  setTimeout(() => {
    btn.classList.remove("is-loading");
    btn.textContent = "Continuer vers le paiement";
    if (link) {
      window.location.href = link;
      return;
    }
    // Pas encore de lien de paiement : on propose de finaliser sur WhatsApp
    const msg = `Bonjour EduNova Academy, je souhaite rejoindre le programme.\nFormule : ${data.plan} (${data.price})\nNom : ${data.name}\nWhatsApp : ${data.phone}\nPays : ${data.country}${data.email ? "\nE-mail : " + data.email : ""}`;
    const wa = $("#doneWa");
    wa.href = waLink(msg);
    wa.target = "_blank";
    wa.rel = "noopener";
    $("#doneText").textContent = `Merci ${data.name.split(" ")[0]} ! Le paiement en ligne sera activé très bientôt. Envoie-nous ton inscription sur WhatsApp pour finaliser ta formule ${data.plan} (${data.price}).`;
    $("#checkoutForm").hidden = true;
    $("#checkoutDone").hidden = false;
    $("#doneTitle").focus();
  }, 500);
});

$("#year").textContent = new Date().getFullYear();

/* ============ Composants inspirés de 21st.dev ============ */

/* Mot rotatif du titre */
{
  const words = ["l'UGC IA", "YouTube", "TikTok", "WhatsApp", "Meta Ads", "CapCut", "tes produits"];
  const el = $("#rotWord");
  let i = 0;
  if (el && !reduceMotion) {
    setInterval(() => {
      if (document.hidden) return;
      el.classList.add("is-out");
      setTimeout(() => {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove("is-out");
        el.classList.add("is-in");
        el.getBoundingClientRect(); // force le recalcul avant l'entrée
        el.classList.remove("is-in");
      }, 450);
    }, 2400);
  }
}

/* Chiffres qui comptent jusqu'à leur valeur */
{
  const nums = $$("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const countIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
        const t0 = performance.now(), dur = 1200;
        const step = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        countIO.unobserve(el);
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => countIO.observe(n));
  }
}

/* Halo qui suit la souris sur les cartes de formation */
$$(".course").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });
});
