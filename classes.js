// Variáveis
let nome = "Conan";
let idade = 30;
let tipo = "Guerreiro";
let ataque = "";

// Classe (modelo para criar heróis)
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;   // 🔹 Propriedades do objeto
        this.idade = idade;
        this.tipo = tipo;
    }

    // Função/método dentro da classe
    atacar() {
        let ataque = "";
        // Estruturas de decisão (if/else)
        if (this.tipo === "Guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "Mago") {
            ataque = "magia";
        } else if (this.tipo === "Ninja") {
            ataque = "shuriken";
        } else if (this.tipo === "Monge") {
            ataque = "artes marciais";
        }

        // Operadores + template string
        console.log(`${this.nome} (${this.tipo}, ${this.idade} anos) atacou usando ${ataque}.`);
    }
}

// Objetos 
let heroi1 = new Heroi("Kakashi", 35, "Ninja");
let heroi2 = new Heroi("Gandalf", 89, "Mago");
let heroi3 = new Heroi("Lee", 32, "Monge");
let heroi4 = new Heroi("Conan", 30, "Guerreiro");

// Array (estrutura para agrupar objetos)
let herois = [heroi1, heroi2, heroi3, heroi4];

// Laço de repetição
for (let h of herois) {
    h.atacar(); // Chamada de método (função da classe)
}
