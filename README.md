# EC01 - Gerenciamento de Alunos (DevTech Academy)

**Aluno:** Eduardo Alves Carvalho

Sistema simples, feito em HTML, JavaScript e Bootstrap, para cadastrar, listar, editar e excluir alunos de uma escola de programação, com relatórios gerados a partir dos dados cadastrados.

## Funcionalidades

- **Cadastro (CRUD):** formulário com nome, idade, curso e nota final; tabela com botões de editar e excluir. Os dados ficam em memória, em um array de objetos.
- **Classe `Aluno`:** atributos, construtor e os métodos `isAprovado()` (nota ≥ 7) e `toString()`.
- **Eventos:** `addEventListener` com funções anônimas nos botões, arrow functions nas operações sobre os dados e mensagens (`alert` e `console.log`) ao cadastrar, editar e excluir.
- **Relatórios:** alunos aprovados, média das notas, média das idades, nomes em ordem alfabética e quantidade de alunos por curso (`filter`, `map`, `reduce`, `sort`, `forEach`).

## Estrutura

```
index.html          página: formulário, tabela e relatórios
js/Aluno.js         classe Aluno
js/app.js           cadastro, edição, exclusão e tabela
js/relatorios.js    relatórios
Dockerfile          imagem nginx com o projeto
docker-compose.yml  ambiente de desenvolvimento
```

## Como executar

Com Docker (ambiente de desenvolvimento):

```
docker compose up
```

Depois, abrir http://localhost:8080 no navegador. A pasta do projeto fica montada no container: ao alterar um arquivo, basta recarregar a página.

Sem Docker, também é possível abrir o `index.html` direto no navegador.
