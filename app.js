// criar função para sortear números
function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let deNumero = parseInt(document.getElementById('de').value);
    let ateNumero = parseInt(document.getElementById('ate').value);

if (!quantidade || !deNumero || !ateNumero) {
        alert('Por favor, preencha todos os campos corretamente antes de sortear os números.');
        return;
    }

// validar se os campos foram preenchidos corretamente
    if (deNumero >= ateNumero) {
        alert('O valor "Do Número" deve ser menor que o valor de "Até o Número". Por favor, corrija os valores.');
        return;
    }
// validar se a quantidade de números a serem sorteados é maior que o intervalo disponível
    if (quantidade > (ateNumero - deNumero + 1)) {
        alert('A quantidade de números a serem sorteados é maior do que o intervalo disponível. Por favor, ajuste os valores.');
        return;
    }

// criar array para armazenar os números sorteados
    let sorteados = [];
    let numero;

// limitar a quantidade de números sorteados para evitar lentidão no processamento
    if(quantidade >= 100 + 1){
        alert('Por favor, escolha uma quantidade menor que 100 para evitar lentidão no processamento.');
        return;
    } 
    
// criar laço para sortear os números
    for (let i = 0; i < quantidade; i++) {
        numero = obterValoresAleatorios(deNumero, ateNumero);

// evitar números repetidos
        while (sorteados.includes(numero)) {
            numero = obterValoresAleatorios(deNumero, ateNumero);
            console.log('Número repetido encontrado. Gerando um novo número...');
        }

        sorteados.push(numero);
    }
// exibir os números sorteados na tela                                                
   let resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = `<p class="texto__paragrafo">Números sorteados: ${sorteados.join(', ')}</p>`;
// organizar os numeros:resultadoDiv.innerHTML = `<p class="texto__paragrafo">Números sorteados: ${sorteados.sort((a, b) => a > b? 1 : -1).join(', ')}</p>`;

// alterar o status do botão reiniciar
   alterarstatusBotao();
}

// criar função para obter valores aleatórios
function obterValoresAleatorios(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;

}

// criar função para alterar o status do botão
function alterarstatusBotao(){
    let botao = document.getElementById('btn-reiniciar');
    if (botao.classList.contains('container__botao-desabilitado') ){
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
        botao.disabled = false;

    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
        botao.disabled = true;
    }
}

// criar função para reiniciar o sorteio
function reiniciar(){
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = ' <p class="texto__paragrafo">Números sorteados:  nenhum até agora</p>';
    alterarstatusBotao();
    
}