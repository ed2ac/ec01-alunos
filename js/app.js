// Dados em memória: array de objetos Aluno
let alunos = [];
let indiceEditando = null;   // null = cadastrando; número = posição do aluno sendo editado

const form = document.getElementById("formAluno");
const tabela = document.getElementById("tabelaAlunos");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");
const tituloForm = document.getElementById("tituloForm");

// ---------- operações sobre os dados (arrow functions) ----------
const adicionarAluno = (aluno) => alunos.push(aluno);
const atualizarAluno = (indice, aluno) => { alunos[indice] = aluno; };
const removerAluno = (indice) => { alunos = alunos.filter((_, i) => i !== indice); };

const lerFormulario = () => new Aluno(
  document.getElementById("nome").value.trim(),
  Number(document.getElementById("idade").value),
  document.getElementById("curso").value,
  Number(document.getElementById("nota").value)
);

const preencherFormulario = (aluno) => {
  document.getElementById("nome").value = aluno.nome;
  document.getElementById("idade").value = aluno.idade;
  document.getElementById("curso").value = aluno.curso;
  document.getElementById("nota").value = aluno.notaFinal;
};

const voltarParaCadastro = () => {
  indiceEditando = null;
  form.reset();
  btnSalvar.textContent = "Cadastrar";
  tituloForm.textContent = "Cadastrar aluno";
  btnCancelar.classList.add("d-none");
};

// ---------- tabela ----------
const renderizarTabela = () => {
  tabela.innerHTML = "";
  alunos.forEach((aluno, indice) => {
    const situacao = aluno.isAprovado()
      ? '<span class="badge bg-success">Aprovado</span>'
      : '<span class="badge bg-danger">Reprovado</span>';
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${aluno.nome}</td><td>${aluno.idade}</td><td>${aluno.curso}</td>
      <td>${aluno.notaFinal}</td><td>${situacao}</td>
      <td>
        <button class="btn btn-sm btn-warning btn-editar">Editar</button>
        <button class="btn btn-sm btn-danger btn-excluir">Excluir</button>
      </td>`;

    // Exercício 3: eventos com função anônima
    linha.querySelector(".btn-editar").addEventListener("click", function () {
      indiceEditando = indice;
      preencherFormulario(aluno);
      btnSalvar.textContent = "Salvar alterações";
      tituloForm.textContent = "Editar aluno";
      btnCancelar.classList.remove("d-none");
    });
    linha.querySelector(".btn-excluir").addEventListener("click", function () {
      if (confirm(`Excluir o aluno ${aluno.nome}?`)) {
        removerAluno(indice);
        console.log("Aluno excluído:", aluno.toString());
        alert("Aluno excluído com sucesso!");
        voltarParaCadastro();
        renderizarTabela();
      }
    });
    tabela.appendChild(linha);
  });
};

// ---------- eventos do formulário ----------
form.addEventListener("submit", function (evento) {
  evento.preventDefault();               // não recarrega a página
  const aluno = lerFormulario();
  if (indiceEditando === null) {
    adicionarAluno(aluno);
    console.log("Aluno cadastrado:", aluno.toString());
    alert("Aluno cadastrado com sucesso!");
  } else {
    atualizarAluno(indiceEditando, aluno);
    console.log("Aluno editado:", aluno.toString());
    alert("Aluno atualizado com sucesso!");
  }
  voltarParaCadastro();
  renderizarTabela();
});

btnCancelar.addEventListener("click", function () {
  voltarParaCadastro();
});

renderizarTabela();
