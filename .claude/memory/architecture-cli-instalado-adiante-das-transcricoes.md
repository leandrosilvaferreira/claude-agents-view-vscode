---
name: architecture-cli-instalado-adiante-das-transcricoes
description: O `claude` do PATH pode estar à frente de toda transcrição gravada (a extensão do editor embute build próprio) — sem linha da versão nova no corpus, valide com uma sessão headless antes de mover o pin.
metadata:
  type: architecture
---

O CLI do PATH pode ser mais novo que qualquer transcrição em `~/.claude/projects`: em 2026-12-18 o `claude --version` dava 2.1.353 e a maior versão gravada era 2.1.352, porque a extensão do editor embute o próprio build e roda atrás do CLI. **Why:** `schema-drift-verification.md` manda mover o pin para a versão do CLI, mas o `schema:generate` só enxerga o que já foi gravado; mover o pin sem linha dessa versão faz README e doc de validação afirmarem o que ninguém checou. **How to apply:** ache a maior `"version"` do corpus (cuidado: um `"version":"4.4.3"` solto em saída de tool engana o regex); se a do CLI não existir, rode uma sessão headless mínima com o binário novo a partir de um diretório vazio (`env -u CLAUDECODE -u CLAUDE_CODE_ENTRYPOINT claude -p "<Agent + Bash>" --model haiku --allowedTools "Agent" "Bash(echo:*)"`), compare tipos e caminhos com `schema-observations.json`, reexporte o schema com ela no corpus e depois apague o que ela criou (`~/.claude/projects/<dir>`, `file-history/<id>`, `session-env/<id>`). Essa sessão só exercita o caminho síncrono: agente em segundo plano, retomada e skill forkada continuam sem prova até existir sessão real.
