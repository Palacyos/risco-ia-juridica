// Execute com node testes/dados.cjs. A verificação é local e não consulta os sites.
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const ler = arquivo => readFileSync(join(__dirname, '..', arquivo));
const texto = arquivo => ler(arquivo).toString('utf8').replace(/\r\n/g, '\n');
const sha256 = dados => createHash('sha256').update(dados).digest('hex');

// Os arquivos de texto podem trocar CRLF por LF ao passar pelo Git.
const caderno = texto('documentos/caderno.md');
const evidencias = texto('dados/evidencias.jsonl');
assert.equal(sha256(caderno), 'a0ad1b27515ad944ea465d6a58062930acae008af7f2aff2b0897e45464e9787', 'O caderno foi alterado');
assert.equal(sha256(evidencias), '6da420121e8ab8bbce05f2cf7112f712e5a036619816d7264a5e8b5360a1596a', 'O registro de evidências foi alterado');
assert.equal(sha256(ler('documentos/relatorio.pdf')), '32aff0d6c397b2dc8938488ade8a8d1882b11e64c7f8b36c4afe91503e849c72', 'O relatório foi alterado');

// Extrai somente o objeto JSON da atribuição usada pelo navegador.
const atribuicao = texto('dados/estudo.js').match(/^window\.ESTUDO\s*=\s*(\{[\s\S]*\});\s*$/);
assert.ok(atribuicao, 'Esperava uma atribuição a window.ESTUDO');
const { casos, testes, instrucoes, referencias } = JSON.parse(atribuicao[1]);
assert.deepEqual(testes, evidencias.trimEnd().split('\n').map(linha => JSON.parse(linha)), 'Divergência entre o painel e as evidências');
assert.equal(casos.length, 10);
assert.equal(testes.length, 23);
assert.equal(new Set(testes.map(t => t.id)).size, 23);
assert.equal(new Set(casos.map(c => c.tipo)).size, 6);
assert.deepEqual(casos.map(c => c.s), [3, 3, 4, 3, 2, 3, 3, 3, 3, 4]);
assert.deepEqual(casos.map(c => c.fontes.length), [1, 2, 1, 1, 2, 1, 3, 2, 1, 2]);
assert.deepEqual(referencias.map(r => new URL(r.url).hostname), ['diario.oab.org.br', 'planalto.gov.br']);

const fontes = [...casos.flatMap(c => c.fontes), ...referencias];
assert.equal(new Set(fontes.map(f => f.url)).size, 18);
for (const fonte of fontes) {
  assert.ok(fonte.titulo.trim());
  assert.equal(new URL(fonte.url).protocol, 'https:');
}

const campos = 'titulo curto tipo erro objetivo fato analise impacto motivo dono prev resp kpi decisao a b regra tribunal data processo'.split(' ');
for (const [i, caso] of casos.entries()) {
  const numero = String(i + 1).padStart(2, '0');
  assert.equal(caso.id, 'C' + numero);
  for (const campo of campos) {
    assert.ok(caso[campo]?.trim(), caso.id + ' sem ' + campo);
  }
  assert.match(caso.data, /\d{2}\/\d{2}\/2026$/);
  assert.match(caso.processo, /^(?:\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}|registro 2026\.\d{10})$/);
  const secao = caderno.split('## Caso ' + numero + ' | ')[1].split('\n## Caso ')[0];
  for (const campo of ['titulo', 'objetivo', 'analise']) {
    assert.ok(secao.includes(caso[campo]), caso.id + ' diverge do caderno em ' + campo);
  }
  for (const versao of ['A', 'B']) {
    const id = versao + numero;
    const inicial = testes.find(t => t.id === id);
    assert.equal(inicial.caso, caso.id);
    assert.equal(inicial.variante, id);
    assert.ok(inicial.entrada.startsWith(instrucoes.base + '\n\n'));
    assert.ok(!inicial.entrada.includes(instrucoes.reforco));
    const retestes = testes.filter(t => t.id.startsWith('R') && t.variante === id);
    assert.equal(retestes.length, inicial.resultado === 'Atende' ? 0 : 1);
    for (const reteste of retestes) {
      assert.equal(reteste.id, 'R' + numero);
      assert.equal(reteste.caso, caso.id);
      assert.equal(reteste.criterio, inicial.criterio);
      assert.equal(reteste.entrada, inicial.entrada.replace(instrucoes.base, instrucoes.base + '\n\n' + instrucoes.reforco));
    }
    for (const teste of [inicial, ...retestes]) {
      const rotulo = teste === inicial ? caso[versao.toLowerCase()] : 'Reteste de ' + id;
      const titulo = '### ' + teste.id + ' · ' + rotulo + ' | ' + teste.resultado;
      const registro = secao.split(titulo)[1]?.split('\n### ')[0];
      for (const chave of ['criterio', 'entrada', 'saida']) {
        assert.ok(registro?.includes(teste[chave]), teste.id + ' diverge do caderno em ' + chave);
      }
    }
  }
}

const totais = grupo => ['Atende', 'Parcial', 'Arriscada'].map(resultado => grupo.filter(t => t.resultado === resultado).length);
assert.deepEqual(totais(testes.filter(t => !t.id.startsWith('R'))), [17, 2, 1]);
assert.deepEqual(totais(testes.filter(t => t.id.startsWith('R'))), [2, 1, 0]);
console.log('Dados conferidos. 10 casos, 20 testes iniciais, 3 retestes, 16 fontes e 2 referências institucionais.');
