// ATIVIDADE 1 - Pessoa, Aluno e Professor
class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    falar() {
        return `${this.nome} está falando.`;
    }

    apresentar() {
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}

class Aluno extends Pessoa {
    constructor(nome, idade, matricula, curso) {
        super(nome, idade);
        this.matricula = matricula;
        this.curso = curso;
    }

    estudar() {
        return `${this.nome} está estudando ${this.curso}.`;
    }

    apresentar() {
        return `${super.apresentar()} Sou aluno de ${this.curso} (Matrícula: ${this.matricula}).`;
    }
}

class Professor extends Pessoa {
    constructor(nome, idade, disciplina, salario) {
        super(nome, idade);
        this.disciplina = disciplina;
        this.salario = salario;
    }

    ensinar() {
        return `${this.nome} está ensinando ${this.disciplina}.`;
    }

    apresentar() {
        return `${super.apresentar()} Sou professor de ${this.disciplina}.`;
    }
}

// ATIVIDADE 2 - Funcionario e Gerente
class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }

    descricao() {
        return `Funcionário: ${this.nome} | Salário: R$ ${this.salario.toFixed(2)}`;
    }
}

class Gerente extends Funcionario {
    constructor(nome, salario, departamento) {
        super(nome, salario);
        this.departamento = departamento;
    }

    descricao() {
        return `${super.descricao()} | Departamento: ${this.departamento} | Cargo: Gerente`;
    }

    gerenciar() {
        return `${this.nome} está gerenciando o departamento de ${this.departamento}.`;
    }
}

// Executando todos os testes
console.log("========== ATIVIDADE 1 ==========");
console.log("\n--- Pessoa ---");
const pessoa = new Pessoa("Carlos", 30);
console.log(pessoa.apresentar());
console.log(pessoa.falar());

console.log("\n--- Aluno ---");
const aluno = new Aluno("Ana", 20, "2023001", "Engenharia");
console.log(aluno.apresentar());
console.log(aluno.estudar());

console.log("\n--- Professor ---");
const professor = new Professor("Dr. Silva", 45, "Matemática", 5000);
console.log(professor.apresentar());
console.log(professor.ensinar());

console.log("\n========== ATIVIDADE 2 ==========");
console.log("\n--- Funcionário ---");
const funcionario = new Funcionario("João", 2500);
console.log(funcionario.descricao());

console.log("\n--- Gerente ---");
const gerente = new Gerente("Maria", 5000, "Vendas");
console.log(gerente.descricao());
console.log(gerente.gerenciar());

console.log("\n--- Comparação ---");
console.log(funcionario.descricao());
console.log(gerente.descricao());