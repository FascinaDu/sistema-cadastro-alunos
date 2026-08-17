const STORAGE_KEY = "alunosCadastrados";

function criarAluno(nome, email) {
  const nomeLimpo = String(nome ?? "").trim();
  const emailLimpo = String(email ?? "").trim().toLowerCase();

  return {
    nome: nomeLimpo,
    email: emailLimpo,
  };
}

function adicionarAluno(alunos, nome, email) {
  const aluno = criarAluno(nome, email);

  if (!aluno.nome || !aluno.email) {
    throw new Error("Nome e e-mail são obrigatórios.");
  }

  const jaExiste = alunos.some((item) => item.email === aluno.email);

  if (jaExiste) {
    throw new Error("Este e-mail já está cadastrado.");
  }

  alunos.push(aluno);
  return aluno;
}

function carregarAlunos() {
  if (typeof localStorage === "undefined") {
    return [];
  }

  try {
    const alunosSalvos = localStorage.getItem(STORAGE_KEY);
    return alunosSalvos ? JSON.parse(alunosSalvos) : [];
  } catch (error) {
    return [];
  }
}

function salvarAlunos(alunos) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alunos));
  }
}

function renderizarLista(alunos, listaElemento) {
  if (!listaElemento) {
    return;
  }

  listaElemento.innerHTML = "";

  alunos.forEach((aluno) => {
    const item = document.createElement("li");
    item.textContent = `${aluno.nome} - ${aluno.email}`;
    listaElemento.appendChild(item);
  });
}

if (typeof document !== "undefined") {
  const formulario = document.getElementById("formAluno");
  const campoNome = document.getElementById("nome");
  const campoEmail = document.getElementById("email");
  const listaAlunos = document.getElementById("listaAlunos");

  if (formulario && listaAlunos) {
    const alunos = carregarAlunos();

    renderizarLista(alunos, listaAlunos);

    formulario.addEventListener("submit", (event) => {
      event.preventDefault();

      try {
        const aluno = adicionarAluno(alunos, campoNome.value, campoEmail.value);
        salvarAlunos(alunos);
        renderizarLista(alunos, listaAlunos);
        formulario.reset();
        campoNome.focus();
        alert(`Aluno "${aluno.nome}" cadastrado com sucesso!`);
      } catch (erro) {
        alert(erro.message);
      }
    });
  }
}

if (typeof module !== "undefined") {
  module.exports = {
    criarAluno,
    adicionarAluno,
    carregarAlunos,
    salvarAlunos,
    renderizarLista,
  };
}