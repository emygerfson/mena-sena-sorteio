// Função para gerar números sorteados
function gerarNumerosMegaSena() {
    let numeros = [];
    
    while (numeros.length < 6) {
        let numero = Math.floor(Math.random() * 60) + 1; // Gera um número aleatório entre 1 e 60
        if (!numeros.includes(numero)) {
            numeros.push(numero);
        }
    }
    
    return numeros.sort((a, b) => a - b); // Ordena os números de forma crescente
}

// Função para exibir os números sorteados na tela
function exibirNumerosSorteados() {
    const numerosSorteados = gerarNumerosMegaSena();
    const resultadoDiv = document.getElementById("numerosSorteados");
    
    // Exibe os números sorteados como uma string separada por espaços
    resultadoDiv.textContent = numerosSorteados.join(" ");
}

// Evento de clique no botão de sorteio
document.getElementById("sortearBtn").addEventListener("click", exibirNumerosSorteados);
