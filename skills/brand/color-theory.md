# Skill: Teoria das Cores, OKLCH, Regra 60-30-10 & Anti-Clichês

1. **Descoberta de Cores & Anti-AI Tells:** Inspecione `:root` em projetos existentes ou pergunte o estilo visual em projetos novos. Elimine clichês de IA (roxo neon saturado, fundos creme genéricos, brilhos borrados aleatórios, ícones de brilho/sparkles, estatísticas inventadas e excesso de caixas/bordas).
2. **Proporção 60-30-10 & Espaço Negativo (60% vazio respirável):**
   - **60% Dominante:** `#09090B` (off-black, nunca `#000000` puro) e `#111115`.
   - **30% Secundária:** `#17171D`, bordas translúcidas `rgba(255,255,255,0.09)` e textos `#FAFAFA` / `#A1A1AA`.
   - **10% Destaque:** `#10B981` (Esmeralda exclusivo para ações primárias), `#38BDF8` (Azul Técnico), `#F59E0B` (Âmbar) e `#EF4444` (Vermelho).
3. **Precisão Óptica:**
   - Interpole gradientes em `OKLCH` para evitar zonas cinzentas deslavadas no meio.
   - Calcule raios internos concêntricos (`raio_interno = raio_externo - padding`).
   - Em fotos com fundo branco sobre tema escuro, aplique `mix-blend-mode: multiply`.
   - Em landing pages, garanta **Promessa Clara -> Dor -> Solução** e destaque números principais em fonte gigante com legenda curta.
