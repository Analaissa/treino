// ATIVIDADE 3 — Buscar jogo por ID
//pegar os elementos da página
const CampoId = document.getElementById("campo-id");
const botaoBuscar = document.getElementById("btn-buscra");
const mensagem = document.getElementById("mensagem");
const resultadoDiv = document.getElementById("resultado");

// Função para mostrar mensagem na tela
function mostrarMensagem(texto, tipo){
    mensagem.textContent = texto;
    mensagem.className =`mensagem ${tipo}`;
}
// Função principal de busca
async function buscarJogosporId() {
    //Limpar mensagem e resultado anteriores
    mostrarMensagem("","");
    resultadoDiv.innerHTML ="";
    //Ler o que foi digitado
    const idDigitado = CampoId.value.trim();
    //Verificar se está vazio
    if (idDigitado === ""){
        mostrarMensagem("Digite um ID.","erro");
        return;
    }
    try {
        // Fazer a requisição GET para a API
        const resposta = await fetch(`/jogos/${idDigitado}`);
        if (!resposta.ok) {
            // se a API retornar 404
            mostrarMensagem("jogo não encontrado.", "erro");
            return;
        }
        // pegar os dados do jogo
        const jogo = await resposta.json();
        //Mostrar os dados na tela
        resultadoDiv.innerHTML = `<p><strong>Título:</strong>${jogo.titulo}</p>
        <p><strong>Gênero:</strong> ${jogo.genero}</p>
        <p><strong>preco:</strong> R${jogo.preco.toFixed(2)}</p>
        <p><strong>Plataforma:</strong> ${jogo.plataforma}</p>`;
    } catch (erro) {
        // se não conseguir conectar á API
        mostrarMensagem("Não consegui falar com a API.", "erro");
    }
}
// Adicionar evento ao botão
botaoBuscar.addEventListener("click", botaoBuscarporID);