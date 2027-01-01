import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const obras = JSON.parse(readFileSync(new URL('../acervo.json', import.meta.url)));
const LIMITES = { obra: 50, sala: 30, artista: 70, pedido: 160, mancada: 260, licao: 160, veiculo: 40 };

test('toda obra está completa e cabe na placa', () => {
  for (const o of obras) for (const [campo, max] of Object.entries(LIMITES)) assert.ok(typeof o[campo] === 'string' && o[campo].trim() && o[campo].length <= max, `${o.id}: ${campo}`);
});
test('toda obra tem ano e fonte com endereço seguro', () => {
  for (const o of obras) { assert.ok(Number.isInteger(o.ano) && o.ano >= 2015, o.id); assert.equal(new URL(o.fonte).protocol, 'https:', o.id); }
});
test('não há obra repetida', () => assert.equal(new Set(obras.map((o) => o.id)).size, obras.length));
test('nomes de endereço são simples', () => { for (const o of obras) assert.match(o.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/); });
