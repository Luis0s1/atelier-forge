Write-Host "=== Instalando Skills & Ferramentas do Ecossistema Atelier Forge ===" -ForegroundColor Green

npx --yes skills@latest add emilkowalski/skills
npx --yes skills@latest add mattpocock/skills
npx --yes skills@latest add upstash/context7
npx --yes skills@latest add 21st-dev/magic-mcp
npx --yes skills@latest add cloudflare/security-audit-skill

Write-Host "=== Concluido! Todas as skills foram registradas no ambiente. ===" -ForegroundColor Green
