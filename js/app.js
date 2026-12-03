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

// Converte a nota digitada ("8,5" ou "8.5") em número; NaN se não for um número.
const lerNota = (texto) => {
  const t = texto.trim();
  return /^\d+([.,]\d{1,2})?$/.test(t) ? Number(t.replace(",", ".")) : NaN;
};

const lerFormulario = () => new Aluno(
  document.getElementById("nome").value.trim(),
  Number(document.getElementById("idade").value),
  document.getElementById("curso").value,
  lerNota(document.getElementById("nota").value)
);

// Confere os dados e devolve um objeto { campo: mensagem } com os problemas encontrados
const validar = (aluno) => {
  const erros = {};
  if (!aluno.nome) erros.nome = "Informe o nome.";
  if (!document.getElementById("idade").value) erros.idade = "Informe a idade.";
  else if (!Number.isInteger(aluno.idade) || aluno.idade < 1) erros.idade = "A idade deve ser um número inteiro maior que zero.";
  if (!aluno.curso) erros.curso = "Selecione o curso.";
  if (Number.isNaN(aluno.notaFinal) || aluno.notaFinal > 10) erros.nota = "Informe uma nota de 0 a 10, por exemplo 8,5.";
  return erros;
};

// Marca em vermelho os campos com erro e mostra a mensagem embaixo de cada um
const mostrarErros = (erros) => {
  ["nome", "idade", "curso", "nota"].forEach((campo) => {
    document.getElementById(campo).classList.toggle("is-invalid", Boolean(erros[campo]));
    document.getElementById(`erro-${campo}`).textContent = erros[campo] || "";
  });
};

const preencherFormulario = (aluno) => {
  document.getElementById("nome").value = aluno.nome;
  document.getElementById("idade").value = aluno.idade;
  document.getElementById("curso").value = aluno.curso;
  document.getElementById("nota").value = String(aluno.notaFinal).replace(".", ",");
};

const voltarParaCadastro = () => {
  indiceEditando = null;
  form.reset();
  mostrarErros({});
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
      <td>${String(aluno.notaFinal).replace(".", ",")}</td><td>${situacao}</td>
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
  const erros = validar(aluno);
  mostrarErros(erros);
  if (Object.keys(erros).length > 0) {
    alert("Corrija os campos destacados em vermelho.");
    return;
  }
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
