# Atelier Forge — Instrução Mestra de Design Engineering, Virtual OS 3D & Arquitetura

**REGRA DE LEITURA OBRIGATÓRIA:** Todo agente de IA (`Claude Code`, `Codex`, `Cursor`, `Antigravity`, `Gemini`) deve ler este arquivo (`design-instruction.md`), `.skills/INDEX.md` e `.skills/core/memory-map.md` antes de planejar, criar ou editar qualquer arquivo. Abra apenas o domínio de `.skills/` necessário para a tarefa atual e aplique o **Modo de Edição Cirúrgica** sem reescrever o projeto inteiro.

---

## 1. Descoberta Obrigatória no Início de Projetos Novos ("Chef vs. Garçom")
Antes de escrever código em um projeto novo, pergunte ao usuário:
1. **Nome & Identidade:** Qual o nome do projeto (ou sugira 3 opções)?
2. **Cores & Psicologia Visual:** Inspecione `:root` se o projeto já existir, ou pergunte o estilo visual. Se pedir clichês saturados (roxo neon padrão de IA, fundos creme genéricos, brilhos borrados aleatórios), sugira alternativas equilibradas aplicando a regra **60-30-10** com espaço perceptual `OKLCH`.
3. **Hospedagem & Infraestrutura:** Pergunte onde será hospedado (**GitHub Pages**, **Cloudflare Pages**, **Vercel**, **Netlify** ou VPS) e adapte roteamento (`404.html` vs `_redirects`), cache e versão automática via API do GitHub (priorizando a versão local caso seja maior).
4. **3D & Auto-Otimização (`Auto-Throttle`):** Pergunte se deseja modelos 3D procedurais leves e garanta **detecção automática de desempenho do dispositivo** com botão visível de recuperação (`Forçar Ativar 3D`) caso o modo leve seja ativado.
5. **Modo Offline-First (PWA):** Pergunte se deseja suporte offline carregando `offline.html` e recursos críticos por hierarquia.

---

## 2. Detecção Automática de Hardware (`Auto-Throttle`) & Virtual OS 3D
- **Detecção de Capacidade:** Avaliar automaticamente `navigator.hardwareConcurrency`, `navigator.deviceMemory`, `prefers-reduced-motion` e estabilidade de FPS em tempo real (`requestAnimationFrame` nos primeiros `1.5s`).
- **Dispositivo Fraco / Queda de FPS (< 28 FPS):** Desativar automaticamente o palco 3D pesado, sombras volumétricas e animações contínuas, exibindo imediatamente o aviso com botão de ação (**`⚡ Modo Leve Ativo · Forçar Ativar 3D`**) para o usuário reativar manualmente se quiser.
- **Dispositivo Médio / Forte:** Ativar coreografia orbital 3D (Notebook posiciona -> Celular cruza à frente em arco inferior e sobe -> Notebook cai e sobe por trás -> libera toque), tela unificada (site/app aberto ocupa 100% da tela mantendo só a barra de URL), botão direto Google (`G`), alça inferior para esticar somente para baixo, botão interno expandir (`⤢`), modo Standby/Offline automático (45s) e botão de apagar área 3D.

---

## 3. Precisão Óptica, Liquid Glass SDF & Anti-Clichês de IA ("AI Tells")
- **Liquid Glass Óptico (Zero Ruído):** Nunca usar `<feTurbulence>` (gera granulação pixelada). Gerar mapa de deslocamento **SDF suave** via `<canvas>` com `92%` central neutro `rgb(128,128,128)` e refração convexa (`smootherstep`) apenas nas bordas (`8px–14px`), `color-interpolation-filters="sRGB"` e borda especular direcional `135deg` (`1px`).
- **Matemática de Superfície & Cores (60-30-10):**
  - **60% Dominante:** `#09090B` / `#111115` (nunca `#000` ou `#FFF` puros).
  - **30% Secundária:** `#17171D`, bordas translúcidas `rgba(255,255,255,0.09)` e textos `#FAFAFA` / `#A1A1AA`.
  - **10% Destaque:** `#10B981` (ação primária única), `#38BDF8`, `#F59E0B`, `#EF4444`.
  - **Raios Concêntricos:** `raio_interno = raio_externo - padding`.
  - **Gradientes Vivos:** Interpolar em `OKLCH` para eliminar zonas cinzentas no meio.
  - **Proporções & Mobile:** Espessura do traço de ícones alinhada ao peso da fonte; usar `100dvh` em vez de `100vh`; `mix-blend-mode: multiply` em fotos com fundo branco; elevação no modo escuro por luminosidade de superfície (sem caixas pesadas / *anti-boxy UI*).
- **Bloqueio de Clichês de IA:** Zero roxo neon clichê, zero ícones de brilho (*sparkles*), zero estatísticas inventadas, zero citações genéricas e zero bordas laterais coloridas. Em landing pages, seguir **Promessa Clara -> Dor -> Solução** antes de efeitos visuais.

---

## 4. Física de Motion & Micro-interações (Impeccable & Ponytail)
- Modais/popovers entram a partir de `scale(0.97)` + `opacity: 0` (nunca de `0`); botões pressionados reduzem para `scale(0.97)`.
- Animar exclusivamente `transform` e `opacity` (zero `top`/`left`).
- Desativar transições momentaneamente (`mode-switching`) na troca de tema/modo para impedir *glitch* visual.
- Física de mola (*spring*) em arrastes e resistência elástica (*rubber band*) nos limites de trilhos; *tooltips* com atraso apenas no primeiro hover; *fade mask* nas pontas de carrosséis e *blur* leve na transição de ícones.

---

## 5. UX, Lei de Jakob, Formulários, Segurança & APIs
- **Lei de Jakob & Auth:** Ícones universais nos locais esperados com rótulo curto; telas de login com provedores sociais principais, e-mail recolhido em botão secundário, selo de último método usado e termos/privacidade discretos na base.
- **Validação In-Line:** Validar campo a campo (`:user-invalid`) somente após conclusão do preenchimento (exceto força de senha em tempo real), explicando como corrigir e confirmando acertos em verde.
- **Segurança & APIs:** Zero rotas `/admin` sem autenticação real no servidor e zero chaves no frontend. Exigir `Idempotency-Key` (UUID) em operações `POST` críticas contra duplicação por falha de rede. Proteção contra bots em camadas na borda (TLS/JA3 fingerprint + rate-limit progressivo) sem bloquear contas legítimas.
- **Privacidade por Fábrica:** Nenhum dado/cache salvo antes do aceite nos termos (aviso flutuante arrastável com física de mola); Câmera/Galeria e Mapas solicitam permissão granular somente ao abrir cada app.

---

## 6. Evolução Modular & Ecossistema de Skills
- Iniciar projetos novos em arquivo único (`index.html`) e propor modularização (`CSS`/`JS`) após **~4 testes** ou **~100 KB**.
- Usar os instaladores e skills modulares listados em `.skills/ecosystem/github-skills.md` e `install-skills.sh` / `install-skills.ps1`.
