# Skill: Hospedagem, Privacidade por Fábrica, Idempotência & Defesa contra Bots

- **Privacidade por Fábrica:** Nenhum dado de navegação ou cache é salvo antes do aceite nos termos (aviso flutuante arrastável com física de mola e quebra de padrão visual para leitura consciente).
- **Permissões Granulares por App:** Câmera/Galeria e Mapas (localização aproximada) solicitam consentimento específico somente ao abrir cada app dentro do Virtual OS.
- **Segurança & Arquitetura de Backend/APIs:**
  - Nunca expor rotas `/admin` sem autenticação real no servidor nem chaves de API no código frontend.
  - Garantir **Idempotência (`Idempotency-Key` / UUID)** em ações transacionais para impedir cobranças ou registros duplicados em falhas de rede.
  - Bloquear ataques distribuídos de bots na borda (TLS/JA3 fingerprint, reputação de dispositivo e rate-limit progressivo) sem travar contas legítimas.
