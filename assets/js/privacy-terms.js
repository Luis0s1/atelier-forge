const CONSENT_KEY = "atelier_forge_privacy_v1";
const PREFS_KEY = "atelier_forge_prefs_v1";
const GALLERY_KEY = "atelier_forge_gallery_v1";

const toast = document.getElementById("consent-toast");
const modalTerms = document.getElementById("modal-terms");
const chkPos = document.getElementById("chk-cache-pos");
const chkGh = document.getElementById("chk-gh-cache");

function getConsent() {
  try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || "null"); } catch { return null; }
}

function getStoredPrefs() {
  try { return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}"); } catch { return {}; }
}

window.AtelierPrefsStore = {
  savePrefs(partial) {
    const consent = getConsent();
    if (!consent?.cachePos) return;
    const merged = { ...getStoredPrefs(), ...partial };
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(merged)); } catch {}
  },
  applySaved() {
    const consent = getConsent();
    if (!consent?.cachePos) return;
    const prefs = getStoredPrefs();
    if (prefs.lang && I18N[prefs.lang]) {
      applyLanguage(prefs.lang, false);
    }
    if (typeof prefs.animOff === "boolean" && typeof window.setAnimationsState === "function") {
      window.setAnimationsState(prefs.animOff);
    }
    window.AtelierGalleryStore?.load();
  }
};

function saveConsent(prefs) {
  if (!prefs.cachePos && !prefs.ghCache) {
    try { localStorage.clear(); } catch {}
    window.AtelierGalleryStore?.clearMemory();
    if (toast) toast.hidden = true;
    return;
  }
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...prefs, updatedAt: Date.now() }));
  } catch {}
  if (prefs.cachePos) {
    window.AtelierPrefsStore.savePrefs({
      lang: langs[langIdx],
      animOff: document.body.classList.contains("animations-off")
    });
    window.AtelierGalleryStore?.sync();
  } else {
    try {
      localStorage.removeItem(PREFS_KEY);
      localStorage.removeItem(GALLERY_KEY);
    } catch {}
    window.AtelierGalleryStore?.clearMemory();
  }
  if (toast) toast.hidden = true;
}

const existing = getConsent();
if (existing && toast) {
  toast.hidden = true;
  if (chkPos) chkPos.checked = Boolean(existing.cachePos);
  if (chkGh) chkGh.checked = Boolean(existing.ghCache);
}

// Física de mola ao arrastar o aviso
if (toast) {
  let startX = 0, currentX = 0, dragging = false, startTime = 0;
  toast.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    dragging = true;
    startX = e.clientX;
    startTime = performance.now();
    toast.style.transition = "none";
    toast.setPointerCapture(e.pointerId);
  });
  toast.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    currentX = e.clientX - startX;
    toast.style.transform = `translateX(calc(-50% + ${currentX}px))`;
  });
  toast.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    const velocity = Math.abs(currentX) / Math.max(1, performance.now() - startTime);
    if (velocity > 0.65 || Math.abs(currentX) > toast.offsetWidth * 0.45) {
      toast.style.transition = "transform 0.25s ease-out, opacity 0.2s ease";
      toast.style.transform = `translateX(calc(-50% + ${currentX > 0 ? 500 : -500}px))`;
      toast.style.opacity = "0";
      setTimeout(() => { toast.hidden = true; }, 240);
    } else {
      toast.style.transition = "transform 0.42s cubic-bezier(0.32, 0.72, 0, 1)";
      toast.style.transform = "translateX(-50%)";
    }
    currentX = 0;
  });
}

document.getElementById("toast-accept")?.addEventListener("click", () => saveConsent({ cachePos: true, ghCache: true }));
document.getElementById("toast-reject")?.addEventListener("click", () => saveConsent({ cachePos: false, ghCache: false }));
document.getElementById("toast-config")?.addEventListener("click", () => { if (modalTerms) modalTerms.hidden = false; });
document.getElementById("btn-open-terms-footer")?.addEventListener("click", () => { if (modalTerms) modalTerms.hidden = false; });
document.getElementById("close-terms")?.addEventListener("click", () => { if (modalTerms) modalTerms.hidden = true; });
document.getElementById("btn-save-terms")?.addEventListener("click", () => {
  saveConsent({ cachePos: Boolean(chkPos?.checked), ghCache: Boolean(chkGh?.checked) });
  if (modalTerms) modalTerms.hidden = true;
});
document.getElementById("btn-reject-all-terms")?.addEventListener("click", () => {
  if (chkPos) chkPos.checked = false;
  if (chkGh) chkGh.checked = false;
  saveConsent({ cachePos: false, ghCache: false });
  if (modalTerms) modalTerms.hidden = true;
});

// Idioma PT / EN / ES
const I18N = {
  pt: { heroBadge: "DESIGN ENGINEERING · VIRTUAL OS 3D · 60-30-10", heroTitle: "Engenharia de Interface, Virtual OS 3D & Skills Modulares.", heroLead: "Role a página para explorar o Notebook 3D e o Celular 3D frente e verso com sistema operacional interativo, trilhos de projetos @luis0s1, explorador real de pastas e auditoria local de SEO + Design." },
  en: { heroBadge: "DESIGN ENGINEERING · VIRTUAL OS 3D · 60-30-10", heroTitle: "Interface Engineering, Virtual OS 3D & Modular Skills.", heroLead: "Scroll to explore front-and-back 3D Laptop and Phone with an interactive OS, @luis0s1 project rails, real folder explorer, and local SEO + Design auditor." },
  es: { heroBadge: "DESIGN ENGINEERING · VIRTUAL OS 3D · 60-30-10", heroTitle: "Ingeniería de Interfaz, Virtual OS 3D y Skills Modulares.", heroLead: "Desplaza para explorar Laptop 3D y Móvil 3D frente y reverso con sistema operativo interactivo, proyectos @luis0s1 y auditor local SEO + Design." }
};
const langs = ["pt", "en", "es"];
let langIdx = 0;

function applyLanguage(code, persist = true) {
  const idx = langs.indexOf(code);
  if (idx === -1) return;
  langIdx = idx;
  const btn = document.getElementById("btn-lang");
  if (btn) btn.textContent = code.toUpperCase();
  const dict = I18N[code];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
  });
  if (persist) window.AtelierPrefsStore.savePrefs({ lang: code });
}

document.getElementById("btn-lang")?.addEventListener("click", () => {
  const nextCode = langs[(langIdx + 1) % langs.length];
  applyLanguage(nextCode, true);
});

window.AtelierPrefsStore.applySaved();
