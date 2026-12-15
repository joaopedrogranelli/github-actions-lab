const test = require('node:test');
const assert = require('node:assert/strict');

const { createTask } = require('../site/js/tasks');

// Teste 1: Criar uma tarefa válida
test('Deve criar uma tarefa corretamente', () => {
    const task = createTask('Estudar CI/CD');

    assert.equal(task.title, 'Estudar CI/CD');
    assert.equal(task.completed, false);
    assert.equal(typeof task.id, 'number');
});

// Teste 2: Impedir título vazio
test('Não deve permitir tarefas com título vazio', () => {
    assert.throws(
        () => createTask(''),
        /O título da tarefa é obrigatório/
    );
});

// Teste 3: Remover espaços extras
test('Deve remover espaços extras do título', () => {
    const task = createTask('  Estudar GitHub Actions  ');

    assert.equal(task.title, 'Estudar GitHub Actions');
});