const REPO_LOGOS = {
  "xadra-chess-web": "https://raw.githubusercontent.com/Luis0s1/xadra-chess-web/main/assets/logo.svg",
  "pulsechat": "https://raw.githubusercontent.com/Luis0s1/pulsechat/main/logo.svg",
  "atelier-forge": "assets/logo.svg",
  "playhub": "https://raw.githubusercontent.com/Luis0s1/playhub/main/icons/logo.svg"
};

const FALLBACK_SVG = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 12h8M12 8v8"/></svg>`;

const PROJECTS_DATA = [
  { id: "playhub", name: "PlayHub", desc: "Central de jogos web leves com carregamento rápido para celular e PC.", siteUrl: "https://luis0s1.github.io/playhub/", repoUrl: "https://github.com/Luis0s1/playhub" },
  { id: "atelier-forge", name: "Atelier Forge", desc: "Orquestrador de Design Engineering com skills em partes e Virtual OS 3D.", siteUrl: "https://luis0s1.github.io/atelier-forge/", repoUrl: "https://github.com/Luis0s1/atelier-forge" },
  { id: "xadra-chess-web", name: "Xadra Chess Web", desc: "Plataforma web de xadrez responsiva com controles táteis no navegador.", siteUrl: "https://luis0s1.github.io/xadra-chess-web/", repoUrl: "https://github.com/Luis0s1/xadra-chess-web" },
  { id: "pulsechat", name: "PulseChat", desc: "Aplicação de mensageria web em tempo real leve e de baixa latência.", siteUrl: "https://luis0s1.github.io/pulsechat/", repoUrl: "https://github.com/Luis0s1/pulsechat" }
];

function createProjectCard(p) {
  const logoUrl = REPO_LOGOS[p.id] || "";
  return `
    <article class="proj-card">
      <div class="proj-top">
        <div class="proj-logo-box">
          <img src="${logoUrl}" alt="Logo ${p.name}" loading="lazy" onerror="this.outerHTML='${FALLBACK_SVG.replace(/"/g, "&quot;")}'" />
        </div>
        <span class="ver-badge">@luis0s1</span>
      </div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="proj-actions">
        <button type="button" class="btn btn-primary btn-sm js-test-proj" data-url="${p.siteUrl}" data-name="${p.name}">Testar</button>
        <a href="${p.siteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Site</a>
        <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub</a>
      </div>
    </article>
  `;
}

const topRail = document.getElementById("projects-rail-top");
const bottomRail = document.getElementById("projects-rail-bottom");
const modalGrid = document.getElementById("all-projects-modal-grid");
if (topRail) topRail.innerHTML = PROJECTS_DATA.slice(0, 2).map(createProjectCard).join("");
if (bottomRail) bottomRail.innerHTML = PROJECTS_DATA.slice(2).map(createProjectCard).join("");
if (modalGrid) modalGrid.innerHTML = PROJECTS_DATA.map(createProjectCard).join("");

const modalAll = document.getElementById("modal-all-projects");
async function openAllProjectsModal() {
  if (!modalAll) return;
  modalAll.hidden = false;
  const header = document.getElementById("gh-profile-header");
  if (header && navigator.onLine) {
    try {
      const res = await fetch("https://api.github.com/users/Luis0s1");
      if (res.ok) {
        const u = await res.json();
        header.innerHTML = `<img src="${u.avatar_url}" alt="@luis0s1" /><div><strong>${u.name || "Luis"} (@${u.login})</strong><div style="font-size:12px;color:var(--muted);">${u.bio || "Design Engineering & Web Architecture"} · ${u.public_repos} repositórios</div></div>`;
      }
    } catch {}
  }
}

["btn-all-projects-top", "btn-all-projects-bottom"].forEach((id) => document.getElementById(id)?.addEventListener("click", openAllProjectsModal));
document.getElementById("close-all-projects")?.addEventListener("click", () => { if (modalAll) modalAll.hidden = true; });

const modalTester = document.getElementById("modal-tester");
const frameWrap = document.getElementById("tester-frame-wrap");
const testerIframe = document.getElementById("tester-iframe");
let testerMode = window.innerWidth < 768 ? "mobile" : "pc";
let testerLandscape = false;

function updateTesterViewport() {
  if (!frameWrap) return;
  const zoom = parseFloat(document.getElementById("tester-zoom")?.value || "1");
  let w = testerMode === "mobile" ? 375 : 1024;
  let h = testerMode === "mobile" ? 640 : 620;
  if (testerLandscape) [w, h] = [h, w];
  frameWrap.style.width = `${Math.round(w * zoom)}px`;
  frameWrap.style.height = `${Math.round(h * zoom)}px`;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".js-test-proj");
  if (!btn || !modalTester || !testerIframe) return;
  document.getElementById("tester-title").textContent = `Testar: ${btn.dataset.name}`;
  testerIframe.src = btn.dataset.url;
  updateTesterViewport();
  modalTester.hidden = false;
});
document.getElementById("tester-mode-mobile")?.addEventListener("click", () => { testerMode = "mobile"; testerLandscape = false; updateTesterViewport(); });
document.getElementById("tester-mode-pc")?.addEventListener("click", () => { testerMode = "pc"; testerLandscape = true; updateTesterViewport(); });
document.getElementById("tester-rotate")?.addEventListener("click", () => { testerLandscape = !testerLandscape; updateTesterViewport(); });
document.getElementById("tester-zoom")?.addEventListener("change", updateTesterViewport);
document.getElementById("close-tester")?.addEventListener("click", () => { if (modalTester) modalTester.hidden = true; if (testerIframe) testerIframe.src = "about:blank"; });
