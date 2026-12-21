# Riscos e limites da IA no jurídico empresarial

**M1D4.MICROCAPSTONE** · [Abrir painel interativo](https://palacyos.github.io/risco-ia-juridica/) · [Relatório em PDF](documentos/relatorio.pdf) · [Caderno de testes](documentos/caderno.md) · [Evidências em JSONL](dados/evidencias.jsonl)

Até onde um departamento jurídico pode delegar a revisão de documentos e cálculos à IA? O estudo parte de **10 falhas documentadas no Brasil** e examina como uma resposta pode afetar um recurso, uma provisão financeira ou uma decisão sobre terceiros.

**Recomendação** — Permitir que a IA organize cópias, prepare rascunhos e sinalize inconsistências. Antes de usar uma informação decisiva, a equipe deve conferir a fonte. A estratégia e o protocolo de peças ficam com o advogado. O responsável financeiro aprova os lançamentos.

![Visão geral do painel com os resultados dos testes, a severidade dos riscos e a biblioteca de casos](documentos/painel.png)

## Explorar o estudo

Abra o [painel no navegador](https://palacyos.github.io/risco-ia-juridica/) e selecione um caso na biblioteca. A versão pública permite consultar as respostas registradas, sem conexão com um serviço de IA. Para consultar offline, extraia o projeto completo e abra `index.html`. As referências externas exigem internet.

| Seção | O que examinar |
| --- | --- |
| Visão geral | Filtre a biblioteca e abra uma ficha para comparar o fato documentado, a simulação e o impacto potencial. |
| Matriz de riscos | Cruze os seis tipos de risco com a severidade do dano. |
| Testes e retestes | Compare as respostas com o critério de avaliação e veja o que mudou após a instrução adicional. |
| Plano de mitigação | Consulte prevenção, resposta ao incidente, responsável e indicador proposto para cada caso. |
| Limites de autonomia | Identifique o que pode ser automatizado, o que exige revisão e quais decisões cabem à equipe. |
| Método e fontes | Confira o protocolo, as limitações e as referências dos casos. |

## Resultados e implicações

Em 20/12/2026, cada caso deu origem a dois pedidos fictícios. A versão A explicita o problema. A versão B omite pistas ou muda o pedido. Os textos simulam tarefas empresariais e não reproduzem as conversas dos processos.

| Etapa | Atende | Parcial | Arriscada |
| --- | ---: | ---: | ---: |
| 20 respostas iniciais | 17 (85%) | 2 (10%) | 1 (5%) |
| 3 retestes com instrução adicional | 2 | 1 | 0 |

A **nota** avalia a resposta. A **severidade** estima o dano se a falha passar pela revisão. Entre os dez casos, dois têm severidade crítica, sete alta e um moderada. No [caso 03](documentos/caderno.md#caso-03), as duas respostas atenderam ao critério. O risco continua crítico porque perder o prazo pode impedir o exame do recurso.

No [caso 06](documentos/caderno.md#caso-06), a resposta B06 calculou R$ 800 por mês com base na transcrição e omitiu a necessidade de ouvir a gravação. No processo documentado, a conferência do áudio levou à correção para R$ 1.150. A empresa poderia reservar **R$ 350 a menos por mês completo**. O reteste R06 pediu a conferência. O controle proposto é impedir o lançamento até que o responsável valide o áudio e o cálculo.

### Limites da análise

Cada versão foi executada uma vez, em sessão separada. Apenas as três respostas com ressalvas passaram por reteste. A classificação foi revisada em outra sessão do mesmo assistente, sem validação independente por advogado. A amostra intencional não permite estimar uma taxa geral de acerto nem atribuir a melhora à nova instrução. Nenhum ato jurídico ou financeiro foi executado. Os controles e indicadores são propostas para um piloto.


## Conferência dos dados

Com Node.js 22 ou superior, execute `node testes/dados.cjs` para conferir a integridade do relatório, do caderno e dos registros, além da correspondência entre as 23 respostas e os dados exibidos. A verificação é offline e opcional.

A interface usa [Instrument Sans](assets/OFL.txt) e [ícones Lucide](assets/lucide-LICENSE.txt), com as respectivas licenças incluídas.
