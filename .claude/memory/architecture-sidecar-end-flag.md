---
name: architecture-sidecar-end-flag
description: A flag `finished`/`stoppedByUser` do sidecar confirma que o subagente parou, nunca que está rodando; some no resume/auto-wake e agente killed quase nunca a ganha.
metadata:
  type: architecture
---

Desde a CLI 2.1.301, `agent-<id>.meta.json` é regravado com `finished: true` (ou `stoppedByUser`) quando o agente para (≈7 ms após a última linha) e regravado SEM a flag no resume por `SendMessage` ou quando o agente acorda sozinho; `killed`/`stopped` quase nunca ganham flag. **Why:** só aparece observando os arquivos ao vivo; o nome não muda, então o cache por nome de arquivo do `sidecarReader.ts` não percebe a regravação. **How to apply:** use só como confirmação de parada, lida sem cache (`isSidecarMarkedStopped`); ausência = desconhecido. Uma CLI que mantenha a flag no resume faria um neto em execução aparecer parado. Ver [[architecture-cli-shutdown-marker-cost-state]].
