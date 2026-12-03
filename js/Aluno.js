// Exercício 2: cada aluno é uma instância da classe Aluno
class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
    this.notaFinal = notaFinal;
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `${this.nome} (${this.idade} anos) - ${this.curso} - nota ${String(this.notaFinal).replace(".", ",")}`;
  }
}
