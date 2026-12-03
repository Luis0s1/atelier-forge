# Skill: Rolagem Vinculada, 3D Volumétrico, Auto-Otimização & Virtual OS

1. **Auto-Otimização de Hardware (Auto-Throttle) + Controle Manual:**
   - Avalia automaticamente núcleos de CPU (`hardwareConcurrency`), memória (`deviceMemory`), `prefers-reduced-motion` e FPS em tempo real.
   - Se o dispositivo for fraco ou apresentar queda de FPS, desativa automaticamente o palco 3D pesado e exibe um **botão visível de aviso/ação** (`⚡ Modo Leve Ativo · Forçar Ativar 3D`) para o usuário reativar o 3D manualmente se desejar.
   - Além disso, mantém o botão manual de **Modo 3D (`Ativo / Otimizado`)** e o controle de **Animações (`Ligadas / Desligadas`)** dentro de `⚙ Configurações`.
2. **Física de Motion & Micro-interações:**
   - Entradas de modais/popovers partem de `scale(0.97)` + `opacity: 0`; botões reduzem para `scale(0.97)` no toque.
   - Animar apenas `transform` e `opacity`; desativar transições momentaneamente na troca de tema/modo.
   - Física de mola (*spring*) em arrastes e efeito elástico (*rubber band*) nos limites de trilhos.
3. **Coreografia Orbital 3D & Virtual OS:**
   - Notebook 3D e Celular 3D volumétricos (`preserve-3d` frente/verso): Notebook posiciona -> Celular cruza à frente em arco inferior e sobe -> Notebook cai e sobe por trás do celular -> libera interação.
   - Tela principal unificada (substituída 100% pelo site/app aberto mantendo só a barra de servidor/URL), botão direto Google (`G`), alça inferior para esticar somente para baixo, botão interno de expandir (`⤢`), modo Offline/Standby automático por inatividade e botão para apagar a área 3D.
