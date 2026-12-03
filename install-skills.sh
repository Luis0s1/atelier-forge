#!/usr/bin/env bash
set -e

echo "=== Instalando Skills & Ferramentas do Ecossistema Atelier Forge ==="

npx --yes skills@latest add emilkowalski/skills
npx --yes skills@latest add mattpocock/skills
npx --yes skills@latest add upstash/context7
npx --yes skills@latest add 21st-dev/magic-mcp
npx --yes skills@latest add cloudflare/security-audit-skill

echo "=== Concluído! Todas as skills foram registradas no ambiente. ==="
