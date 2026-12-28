/* LUCCAS.DEV - lógica principal (JavaScript puro) */

/* ===== CONFIGURAÇÃO: edite aqui ===== */
// Links de contato. Deixe "" enquanto não tiver o link real (o item aparece desativado).
const CONTACT = {
  github:   "https://github.com/lhvianadev",
  linkedin: "https://www.linkedin.com/in/luccas-viana-1a9244447/",
  email:    "luccashvianadev@gmail.com"
};

// Projetos. Para adicionar um novo, copie um objeto e preencha.
// status: "wip" | "planned" | "done" | "placeholder"   github: "" enquanto não houver link real
const PROJECTS = [
  {
    name: "ResolveAI",
    description: { pt: "Descrição em breve.", en: "Description coming soon." },
    tech: [],       // ex.: ["Python", "SQL"]
    image: "",      // ex.: "assets/img/resolveai.png"
    github: "https://github.com/uYsee/ResolveAI",
    status: ""      // "wip" | "planned" | "done"
  },
  {
    name: "FarmaLink",
    description: { pt: "Descrição em breve.", en: "Description coming soon." },
    tech: [],
    image: "",
    github: "https://github.com/uYsee/FarmaLink",
    status: ""
  }
  // { name:"", description:{pt:"",en:""}, tech:[], image:"", github:"", status:"planned" },
];
/* ==================================== */

let currentLang = localStorage.getItem("lang") || (navigator.language.startsWith("en") ? "en" : "pt");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const t = key => TRANSLATIONS[currentLang][key];

/* ---- Idioma ---- */
function applyLanguage() {
  document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $("#lang-toggle").textContent = currentLang === "pt" ? "EN" : "PT";
  $("#to-top").setAttribute("aria-label", currentLang === "pt" ? "Voltar ao topo" : "Back to top");
  renderProjects();
  renderContacts();
  runTerminal();
}

/* ---- Projetos ---- */
function renderProjects() {
  const statusLabel = { wip: t("st_wip"), planned: t("st_planned"), done: t("st_done"), placeholder: t("st_placeholder") };
  $("#project-grid").innerHTML = PROJECTS.map(p => `
    <article class="project-card">
      <div class="project-thumb">${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : t("no_image")}</div>
      <div class="project-body">
        <h3>${p.name}</h3>
        <p>${p.description[currentLang]}</p>
        <div class="tags">${p.tech.map(x => `<span>${x}</span>`).join("")}</div>
        <div class="project-foot">
          <span class="badge">${statusLabel[p.status] || ""}</span>
          ${p.github ? `<a class="link-github" href="${p.github}" target="_blank" rel="noopener noreferrer">${t("github")}</a>`
                     : `<span class="is-disabled">${t("github_missing")}</span>`}
        </div>
      </div>
    </article>`).join("");
}

/* ---- Contatos: apenas o logo da plataforma (o link fica escondido no href) ---- */
const ICONS = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/></svg>'
};

function renderContacts() {
  const items = [
    { name: "GitHub",   icon: ICONS.github,   href: CONTACT.github },
    { name: "LinkedIn", icon: ICONS.linkedin, href: CONTACT.linkedin },
    { name: t("email_label"), icon: ICONS.email, href: CONTACT.email && `mailto:${CONTACT.email}` }
  ];
  $("#contact-list").innerHTML = items.map(i => i.href
    ? `<a class="contact-icon" href="${i.href}" target="_blank" rel="noopener noreferrer" aria-label="${i.name}" title="${i.name}">${i.icon}</a>`
    : `<span class="contact-icon is-disabled" role="img" aria-label="${i.name}" title="${t("contact_missing")}">${i.icon}</span>`).join("");
}

/* ---- Terminal animado ---- */
let terminalRun = 0;
async function runTerminal() {
  const box = $("#terminal"), id = ++terminalRun, lines = t("term");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  box.textContent = "";
  for (let i = 0; i < lines.length; i++) {
    const isCmd = i % 2 === 0;
    // linha em branco entre os blocos (exceto após a última saída)
    const gap = !isCmd && i < lines.length - 1 ? "\n" : "";
    const text = (isCmd ? "┌──(luccas@Kali)-[~]\n└─$ " : "") + lines[i] + "\n" + gap;
    if (reduced) { box.textContent += text; continue; }
    for (const ch of text) {
      if (id !== terminalRun) return;          // idioma trocado: cancela esta execução
      box.textContent += ch;
      await new Promise(r => setTimeout(r, isCmd ? 45 : 12));
    }
    await new Promise(r => setTimeout(r, isCmd ? 250 : 400));
  }
}

/* ---- Menu responsivo ---- */
const toggle = $(".menu-toggle"), nav = $("#nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }));
$("#lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "pt" ? "en" : "pt";
  localStorage.setItem("lang", currentLang);
  applyLanguage();
});

/* ---- Link ativo + animação de entrada da linha do tempo ---- */
const sectionObserver = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) $$("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => sectionObserver.observe(s));

const revealObserver = new IntersectionObserver((entries, obs) => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
}), { threshold: .2 });
$$(".reveal").forEach(el => revealObserver.observe(el));

/* ---- Voltar ao topo ---- */
const toTop = $("#to-top");
addEventListener("scroll", () => { toTop.hidden = scrollY < 600; }, { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

$("#year").textContent = new Date().getFullYear();
applyLanguage();

/* ---- Fundo: código caindo, bem discreto ---- */
(function codeRain() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.className = "code-bg";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const GLYPHS = "01{}<>/;$#=[]&|~", STEP = 38, TRAIL = 8, LINE = 18;
  let columns = [];

  function setup() {
    canvas.width = innerWidth; canvas.height = innerHeight;
    columns = Array.from({ length: Math.floor(innerWidth / STEP) }, (_, i) => ({
      x: i * STEP + 10,
      y: Math.random() * innerHeight,
      speed: 4 + Math.random() * 6,
      on: Math.random() < 0.35,                       // só ~1/3 das colunas ficam ativas
      chars: Array.from({ length: TRAIL }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
    }));
  }
  function tick() {
    if (document.hidden) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "14px 'JetBrains Mono', monospace";
    for (const c of columns) {
      if (!c.on) continue;
      c.chars[Math.floor(Math.random() * TRAIL)] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      for (let k = 0; k < TRAIL; k++) {
        ctx.fillStyle = `rgba(51,181,255,${0.2 * (1 - k / TRAIL)})`;
        ctx.fillText(c.chars[k], c.x, c.y - k * LINE);
      }
      c.y += c.speed;
      if (c.y - TRAIL * LINE > canvas.height) { c.y = 0; c.on = Math.random() < 0.5; }
      if (!c.on && Math.random() < 0.02) c.on = true;
    }
  }
  setup();
  addEventListener("resize", setup);
  setInterval(tick, 80);                              // ~12 quadros/s: leve para a CPU
})();
