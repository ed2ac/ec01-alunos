// Exercício 4: relatórios com métodos de array
const resultado = document.getElementById("resultadoRelatorio");

const mostrar = (titulo, conteudo) => {
  resultado.innerHTML = `<h6>${titulo}</h6>${conteudo}`;
};

const listaHtml = (itens) =>
  itens.length ? `<ul class="mb-0">${itens.map((item) => `<li>${item}</li>`).join("")}</ul>`
               : "<p class='mb-0'>Nenhum aluno cadastrado.</p>";

const media = (valores) => valores.length ? valores.reduce((soma, v) => soma + v, 0) / valores.length : 0;

document.getElementById("relAprovados").addEventListener("click", function () {
  const aprovados = alunos.filter((a) => a.isAprovado()).map((a) => a.toString());
  mostrar("Alunos aprovados (nota ≥ 7)", listaHtml(aprovados));
});

document.getElementById("relMediaNotas").addEventListener("click", function () {
  const m = media(alunos.map((a) => a.notaFinal));
  mostrar("Média das notas finais", `<p class="mb-0">${m.toFixed(2)}</p>`);
});

document.getElementById("relMediaIdades").addEventListener("click", function () {
  const m = media(alunos.map((a) => a.idade));
  mostrar("Média das idades", `<p class="mb-0">${m.toFixed(1)} anos</p>`);
});

document.getElementById("relAlfabetica").addEventListener("click", function () {
  // map cria um novo array, então o sort não altera a ordem da tabela
  const nomes = alunos.map((a) => a.nome).sort((x, y) => x.localeCompare(y));
  mostrar("Nomes em ordem alfabética", listaHtml(nomes));
});

document.getElementById("relPorCurso").addEventListener("click", function () {
  const contagem = alunos.reduce((acc, a) => {
    acc[a.curso] = (acc[a.curso] || 0) + 1;
    return acc;
  }, {});
  const linhas = [];
  Object.entries(contagem).forEach(([curso, qtd]) => linhas.push(`${curso}: ${qtd}`));
  mostrar("Quantidade de alunos por curso", listaHtml(linhas));
});
