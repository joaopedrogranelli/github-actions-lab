const test = require('node:test');
const assert = require('node:assert/strict');

test('Deve somar dois números corretamente', () => {
    const resultado = 2 + 3;

    assert.equal(resultado, 10);
});

test('Deve validar o nome da aplicação', () => {
    const appName = 'TaskFlow Web';

    assert.equal(appName, 'TaskFlow Web');
});