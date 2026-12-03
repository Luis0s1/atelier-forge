const modalSeo = document.getElementById("modal-seo-auditor");
const inputSeo = document.getElementById("seo-input-code");
const resultsSeo = document.getElementById("seo-audit-results");

["btn-open-seo-auditor", "btn-open-seo-footer"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", () => { if (modalSeo) modalSeo.hidden = false; });
});
document.getElementById("close-seo-auditor")?.addEventListener("click", () => { if (modalSeo) modalSeo.hidden = true; });

function runLocalAudit(htmlSource) {
  const src = (htmlSource || "").trim();
  const checks = [
    { id: "title", label: "Tag <title> presente e descritiva", ok: /<title>[^<]{10,}<\/title>/i.test(src), fix: "Adicione um <title> único e descritivo no <head>." },
    { id: "desc", label: "Meta Description configurada", ok: /name=["']description["']/i.test(src), fix: "Inclua <meta name='description'> com resumo claro da página." },
    { id: "canonical", label: "Link Canonical apontando para URL oficial", ok: /rel=["']canonical["']/i.test(src), fix: "Configure <link rel='canonical'> para evitar conteúdo duplicado." },
    { id: "no-purple", label: "Livre de roxo clichê de IA (#7C3AED / #8B5CF6 / #A855F7)", ok: !/(#7c3aed|#8b5cf6|#a855f7|purple)/i.test(src), fix: "Remova tons roxos genéricos de IA e aplique a proporção 60-30-10." },
    { id: "page-404", label: "Referência a página dedicada 404.html", ok: /404\.html/i.test(src), fix: "Crie uma página 404.html dedicada para rotas inexistentes no GitHub Pages." },
    { id: "privacy", label: "Controle de privacidade / termos granulares", ok: /(consent|termos|privacy)/i.test(src), fix: "Adicione aviso de privacidade desativado por fábrica com configuração granular." }
  ];

  const missing = checks.filter((c) => !c.ok);
  const itemsHtml = checks.map((c) => `
    <div class="audit-item">
      <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
        <input type="checkbox" class="js-fix-chk" value="${c.fix}" ${!c.ok ? "checked" : ""} />
        <span>${c.ok ? "✅" : "⚠️"} ${c.label}</span>
      </label>
      <span style="font-size:11px;color:${c.ok ? "var(--emerald)" : "#FCA5A5"};">${c.ok ? "OK" : "Faltando"}</span>
    </div>
  `).join("");

  resultsSeo.innerHTML = `
    ${itemsHtml}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
      <button type="button" class="btn btn-primary btn-sm" id="btn-gen-fix-prompt">Gerar Prompt dos Itens Marcados (${missing.length} pendentes)</button>
    </div>
    <textarea id="generated-fix-prompt" rows="4" readonly placeholder="Clique em Gerar Prompt acima..."></textarea>
  `;

  document.getElementById("btn-gen-fix-prompt")?.addEventListener("click", () => {
    const selected = Array.from(resultsSeo.querySelectorAll(".js-fix-chk:checked")).map((el, i) => `${i + 1}. ${el.value}`);
    const out = document.getElementById("generated-fix-prompt");
    if (out) {
      out.value = selected.length
        ? `Aplique estas melhorias técnicas e de design 60-30-10 no repositório:

${selected.join("
")}`
        : "Todos os itens verificados já estão em conformidade!";
    }
  });
}

document.getElementById("btn-run-seo-audit")?.addEventListener("click", () => runLocalAudit(inputSeo?.value));
document.getElementById("btn-audit-current-page")?.addEventListener("click", () => {
  if (inputSeo) inputSeo.value = document.documentElement.outerHTML.slice(0, 14000);
  runLocalAudit(document.documentElement.outerHTML);
});
