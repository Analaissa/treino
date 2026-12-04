// LABORATÓRIO — conserte os 5 passos.
// Cada botão da página chama uma função daqui. Há UM defeito escondido em cada passo.

// ---- NÃO MEXA NESTA PARTE ----
let idLab = null;   // id do jogo de teste criado no passo 2

function mostrar(n, texto, deuCerto) {
    const saida = document.getElementById("saida-" + n);
    saida.textContent = texto;
    saida.className = "mensagem " + (deuCerto ? "sucesso" : "erro");
}
// ------------------------------

// PASSO 1 — listar os jogos (GET)
async function passo1() {
    const resposta = await fetch(API_URL + "/jogos/");
    const jogos = await resposta.json();
    mostrar(1, "A API tem " + jogos.length + " jogos.", true);
}

// PASSO 2 — criar um jogo de teste (POST)
async function passo2() {
    const dados = { titulo: "Jogo Laboratório", genero: "Teste", preco: 50, plataforma_id: 1 };

    const resposta = await fetch(API_URL + "/jogos/", {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(dados),
    });

    if (resposta.ok) {
        const jogo = await resposta.json();
        idLab = jogo.id;
        mostrar(2, "Criado! id = " + idLab, true);
    } else {
        mostrar(2, "Erro " + resposta.status, false);
    }
}

// PASSO 3 — buscar o jogo criado (GET por id)
async function passo3() {
    if (idLab === null) {
        mostrar(3, "Faça o passo 2 antes.", false);
        return;
    }

    fetch(API_URL + "/jogos" + idLab);

    if (resposta.ok) {
        const jogo = await resposta.json();
        mostrar(3, "Achei: " + jogo.titulo, true);
    } else {
        mostrar(3, "Erro " + resposta.status, false);
    }
}

// PASSO 4 — mudar o preço do jogo (PUT)
async function passo4() {
    if (idLab === null) {
        mostrar(4, "Faça o passo 2 antes.", false);
        return;
    }

    const dados = { titulo: "Jogo Laboratório", genero: "Teste", preco: 99.9, plataforma_id: 1 };

    const resposta = await fetch(API_URL + "/jogos/" + idLab, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
    });

    if (resposta.ok) {
        const jogo = await resposta.json();
        mostrar(4, "Preço novo: R$ " + jogo.preco, true);
    } else {
        mostrar(4, "Erro " + resposta.status, false);
    }
}

// PASSO 5 — excluir o jogo (DELETE)
async function passo5() {
    if (idLab === null) {
        mostrar(5, "Faça o passo 2 antes.", false);
        return;
    }

    const resposta = await fetch(API_URL + "/jogos/" + idLab, {
        method: "DELETE",
    });

    if (resposta.ok) {
        mostrar(5, "Jogo " + idLab + " excluído.", true);
        idLab = null;
    } else {
        mostrar(5, "Erro " + resposta.status, false);
    }
}
