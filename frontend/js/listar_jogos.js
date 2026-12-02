// Catálogo de jogos (index.html)
// Listar, editar e excluir jogos

const tabela = document.getElementById("tabela-jogos");
const mensagem = document.getElementById("mensagem");

// Mostra um aviso na página. tipo: "info", "sucesso" ou "erro"
function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = "mensagem " + tipo;
}

// Pede os jogos à API e desenha uma linha na tabela para cada um
async function carregarJogos() {
    tabela.innerHTML = "";

    try {
        const resposta = await fetch(API_URL + "/jogos/");
        const jogos = await resposta.json();

        if (jogos.length === 0) {
            mostrarMensagem("Nenhum jogo cadastrado ainda.", "info");
            return;
        }

        for (const jogo of jogos) {
            const linha = document.createElement("tr");
            linha.innerHTML = `
                <td>${jogo.id}</td>
                <td>${jogo.titulo}</td>
                <td>${jogo.genero || "-"}</td>
                <td class="direita">R$ ${jogo.preco}</td>
                <td>${jogo.plataforma_id}</td>
                <td class="acoes">
                    <a class="btn btn-pequeno btn-secundario" href="cadastrar_jogo.html?id=${jogo.id}">Editar</a>
                    <button class="btn btn-pequeno btn-perigo">Excluir</button>
                </td>
            `;

            // O botão Excluir chama a função excluirJogo
            const botao = linha.querySelector("button");
            botao.addEventListener("click", function () {
                excluirJogo(jogo.id, jogo.titulo);
            });

            tabela.appendChild(linha);
        }
    } catch (erro) {
        mostrarMensagem("Não consegui falar com a API. Ela está ligada?", "erro");
    }
}

// Apaga um jogo (DELETE) e atualiza a tabela
async function excluirJogo(id, titulo) {
    if (!confirm("Excluir o jogo " + titulo + "?")) {
        return;
    }

    try {
        const resposta = await fetch(API_URL + "/jogos/" + id, { method: "DELETE" });

        if (resposta.ok) {
            mostrarMensagem("Jogo excluído.", "sucesso");
            carregarJogos();
        } else {
            mostrarMensagem("Não foi possível excluir (erro " + resposta.status + ").", "erro");
        }
    } catch (erro) {
        mostrarMensagem("Não consegui falar com a API. Ela está ligada?", "erro");
    }
}

carregarJogos();
