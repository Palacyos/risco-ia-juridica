# Riscos e limites da IA no jurídico empresarial

**M1D4.MICROCAPSTONE** · [Abrir painel interativo](https://palacyos.github.io/risco-ia-juridica/) · [Relatório em PDF](documentos/relatorio.pdf) · [Caderno de testes](documentos/caderno.md) · [Evidências em JSONL](dados/evidencias.jsonl)

Até onde um departamento jurídico pode delegar a revisão de documentos e cálculos à IA? O estudo parte de **10 falhas documentadas no Brasil** e examina como uma resposta pode afetar um recurso, uma provisão financeira ou uma decisão sobre terceiros.

**Recomendo aprovar apenas um piloto supervisionado.** A IA pode organizar cópias, preparar minutas e estimar valores. O advogado valida a tese e autoriza o protocolo. O financeiro confere e aprova os valores antes do lançamento.

O sistema deve **bloquear envios, protocolos e lançamentos** se faltar a fonte de uma informação decisiva, houver divergência não resolvida ou faltar a aprovação registrada do responsável.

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

A **nota** avalia a resposta. A **severidade** estima o dano se a falha passar pela revisão. Dois casos têm severidade crítica, sete têm severidade alta e um tem severidade moderada.

| Exemplo | Severidade | Consequência e decisão |
| --- | --- | --- |
| [C03 · Recurso incompleto](documentos/caderno.md#caso-03) | Crítica | As duas respostas atenderam ao critério. Ainda assim, o cliente pode perder a oportunidade de recorrer se o prazo vencer. O advogado deve conferir os fundamentos antes do protocolo. |
| [C10 · Estratégia automática](documentos/caderno.md#caso-10) | Crítica | Uma escolha equivocada pode atingir muitos clientes antes da revisão individual. O advogado deve validar cada petição. |
| [C06 · Valor transcrito](documentos/caderno.md#caso-06) | Alta | B06 calculou R$ 800 por mês sem pedir a gravação. No processo, o áudio levou à correção para R$ 1.150. A equipe ainda pode corrigir a diferença de **R$ 350 por mês completo** antes de fechar o acordo. |
| [C05 · Nota interna](documentos/caderno.md#caso-05) | Moderada | A nota exigiu correção localizada, sem alterar a tese da defesa. A equipe deve revisar o arquivo antes do envio. |

### Condições para ampliar o uso

O reteste R06 pediu a conferência do áudio. Já no [caso 04](documentos/caderno.md#caso-04), o reteste ainda deixou indefinido quem podia assinar. Por isso, a empresa deve exigir o registro da aprovação de quem decide.

Recomendo ampliar o uso **por tarefa**, após comparar tempo e retrabalho com a revisão atual. Os dois revisores do piloto devem confirmar **fonte conferida para 100% das afirmações decisivas** e **zero liberações indevidas**. Se houver falha grave, a coordenação suspende a tarefa até a correção, o reteste e a aprovação registrada do responsável.

### Limites da análise

Cada versão foi executada uma vez, em sessão separada. Apenas as três respostas com ressalvas passaram por reteste. A classificação foi revisada em outra sessão do mesmo assistente, sem validação independente por advogado. A amostra intencional não permite estimar uma taxa geral de acerto nem atribuir a melhora à nova instrução. Nenhum ato jurídico ou financeiro foi executado. Os controles e indicadores são propostas para um piloto.


## Conferência dos dados

Com Node.js 22 ou superior, execute `node testes/dados.cjs` para conferir a integridade do relatório, do caderno e dos registros, além da correspondência entre as 23 respostas e os dados exibidos. A verificação é offline e opcional.

A interface usa [Instrument Sans](assets/OFL.txt) e [ícones Lucide](assets/lucide-LICENSE.txt), com as respectivas licenças incluídas.
