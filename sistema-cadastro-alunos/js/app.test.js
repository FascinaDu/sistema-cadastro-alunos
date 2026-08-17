const test = require('node:test');
const assert = require('node:assert/strict');

const { criarAluno, adicionarAluno } = require('./app.js');

test('criarAluno sanitiza os dados do aluno', () => {
  const aluno = criarAluno('  Maria Souza  ', '  maria@email.com  ');

  assert.deepEqual(aluno, {
    nome: 'Maria Souza',
    email: 'maria@email.com'
  });
});

test('adicionarAluno rejeita e-mails duplicados', () => {
  const alunos = [{ nome: 'Ana', email: 'ana@email.com' }];

  assert.throws(() => adicionarAluno(alunos, 'Ana', 'ana@email.com'), {
    message: 'Este e-mail já está cadastrado.'
  });
});
