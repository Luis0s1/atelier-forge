# Skill: Interface Minimalista, Lei de Jakob & Validação In-Line

1. **Anti-Boxy UI & Proporções Reais:** Evite encaixotar cada elemento em cards com bordas pesadas. Use respiro, hierarquia tipográfica, espessura de ícones alinhada ao peso da fonte e `100dvh` no lugar de `100vh` para compatibilidade mobile.
2. **Lei de Jakob & Autenticação Limpa:**
   - Mantenha ícones universais nos locais esperados (casa, lupa, engrenagem) sempre acompanhados de rótulo claro.
   - Em telas de login/acesso, priorize provedores sociais principais, recolha e-mail em botão secundário, exiba selo do último método usado e deixe termos/privacidade discretos na base.
3. **Validação In-Line Inteligente:** Valide campos somente após o usuário terminar de digitar (`:user-invalid`), mostrando exatamente como corrigir e confirmando acertos em verde (validação em tempo real apenas para força de senha).
4. **Rotas GitHub Pages:** Navegação via âncoras na mesma janela e `404.html` dedicado para rotas inexistentes.
