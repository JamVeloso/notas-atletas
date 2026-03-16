let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

function calcularNotasAtletas(atletas) {
    for (let i = 0; i < atletas.length; i++) {
        // 1. Obtemos as notas e as ordenamos em ordem crescente
        // Usamos uma função de comparação no sort para ordenar números corretamente
        let notasOrdenadas = atletas[i].notas.sort((a, b) => a - b);

        // 2. Eliminamos a maior e a menor nota usando slice
        // O slice(1, 4) pega os itens dos índices 1, 2 e 3 (as notas do meio)
        let notasComputadas = notasOrdenadas.slice(1, 4);

        // 3. Calculamos a soma das notas computadas
        let soma = 0;
        notasComputadas.forEach(function(nota) {
            soma = soma + nota;
        });

        // 4. Calculamos a média
        let media = soma / notasComputadas.length;

        // 5. Apresentamos os resultados no formato solicitado
        console.log(`Atleta: ${atletas[i].nome}`);
        console.log(`Notas Obtidas: ${atletas[i].notas}`);
        console.log(`Média Válida: ${media}`);
        console.log(""); // Linha em branco para separar os atletas
    }
}

// Chamada da função para executar o cálculo
calcularNotasAtletas(atletas);
