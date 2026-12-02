# Loja de Games — Treino de Conexão Front-Back

Atividades

Neste repositório está o front-end da Loja de Games, que já funciona, e três atividades para treinar a conexão com a API. Elas servem de preparação para o projeto final. Você também vai praticar Git: vai clonar, trabalhar e salvar o seu progresso com commits.

---

## O que você vai treinar

| Atividade | O que treina |
|---|---|
| 1. Caça ao fetch | Ler código e reconhecer GET, POST, PUT e DELETE |
| 2. Laboratório | Achar e consertar erros de conexão (depuração) |
| 3. Buscar por ID | Escrever uma conexão do zero em uma tela nova |
| Git | Clonar, `add`, `commit` e `push` |

---

## O que você precisa antes de começar

- **Git** instalado (`git --version` no terminal).
- **Python 3.10 ou mais novo** (`python --version`).
- **VS Code** com a extensão **Live Server**.

A API da Loja de Games já vem neste repositório, na pasta `loja-games-api`.

---

## Passo 1 — Clonar o repositório (treino de Git)

1. Faça um **fork** deste repositório para a sua conta do GitHub (botão **Fork**, no canto superior direito).
2. Clone o **seu fork** (troque `SEU-USUARIO` pelo seu nome de usuário):

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO
```

3. Abra a pasta no VS Code:

```bash
code .
```

## Passo 2 — Ligar a API

No terminal, dentro da pasta do repositório:

```bash
cd loja-games-api
python -m venv venv
```

Ative o ambiente virtual:

```bash
# Windows (PowerShell ou CMD)
venv\Scripts\activate

# Linux ou Mac
source venv/bin/activate
```

Instale as dependências e ligue a API:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

Abra `http://127.0.0.1:8000/docs` no navegador. Se a página do Swagger aparecer, a API está no ar. **Deixe este terminal aberto** durante todas as atividades.

## Passo 3 — Cadastrar os dados iniciais

O banco começa vazio, e as atividades precisam de dados. Faça pelo próprio front-end:

1. No VS Code, clique com o botão direito em `frontend/plataformas.html` e escolha **Open with Live Server**.
2. Cadastre uma plataforma (por exemplo, `PlayStation 5`). **Ela precisa ser a primeira**, porque assim recebe o **id 1**, que o laboratório usa.
3. Abra **Novo jogo** no menu, cadastre um jogo e escolha essa plataforma.
4. Abra o **Catálogo** (`index.html`): o jogo deve aparecer na tabela.

> O endereço da API fica em `frontend/js/config.js` (`http://127.0.0.1:8000`). Se a sua API usar outra porta, altere só ali.

> Se você apagar o arquivo do banco para recomeçar, repita este passo para ter de novo uma plataforma com id 1.

---

## Estrutura do projeto

```
.
├── README.md
├── respostas.md              ← Atividade 1 (você preenche)
├── loja-games-api/           API pronta (FastAPI), você não mexe
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── routers/
│   └── requirements.txt
└── frontend/
    ├── index.html            catálogo de jogos
    ├── cadastrar_jogo.html   cadastrar e editar jogo
    ├── plataformas.html      listar e cadastrar plataformas
    ├── lab.html              Atividade 2 (laboratório)
    ├── buscar.html           Atividade 3 (buscar por ID)
    ├── css/
    │   └── style.css
    └── js/
        ├── config.js
        ├── listar_jogos.js
        ├── cadastrar_jogo.js
        ├── plataformas.js
        ├── lab.js            ← Atividade 2: você CONSERTA
        └── buscar.js         ← Atividade 3: você ESCREVE (está vazio)
```

O HTML, o CSS e a API já estão prontos. Você só mexe nos arquivos indicados em cada atividade.

---

## Atividade 1 — Caça ao fetch

**Arquivo:** `respostas.md`

Leia os arquivos `listar_jogos.js`, `cadastrar_jogo.js` e `plataformas.js` e responda às 7 perguntas do `respostas.md`. Use a Folha de Consulta (no fim deste README) quando precisar.

Quando terminar, salve com Git (veja "Como salvar seu progresso").

---

## Atividade 2 — Laboratório: conserte os 5 passos

**Arquivos:** `frontend/lab.html` e `frontend/js/lab.js`

1. Abra `lab.html` com o Live Server.
2. Cada botão chama uma função do `lab.js`. **Cada função tem um defeito escondido.**
3. Clique no botão, observe a mensagem de erro, descubra o defeito no código, corrija, salve e clique de novo.
4. Faça **na ordem de 1 a 5**, porque cada passo depende do anterior.

**Regras**
- Mexa só dentro das funções `passo1` a `passo5`. A parte marcada "NÃO MEXA" fica como está.
- Cada passo tem **um único** defeito.
- Use o Console (F12), a aba Network e a Folha de Consulta.

**Você terminou quando:**

- [ ] Passo 1 mostra "A API tem N jogos." com um número
- [ ] Passo 2 mostra "Criado! id = ..."
- [ ] Passo 3 mostra "Achei: Jogo Laboratório"
- [ ] Passo 4 mostra "Preço novo: R$ 99.9"
- [ ] Passo 5 mostra "Jogo ... excluído."

**Se travar:** (1) abra a aba Network e veja o status da requisição; (2) compare o seu código com o modelo da Folha de Consulta; (3) procure a diferença linha por linha.

---

## Atividade 3 — Nova tela: Buscar jogo por ID

**Arquivos:** `frontend/buscar.html` (pronto) e `frontend/js/buscar.js` (vazio, é você quem escreve)

A tela tem um campo para digitar o ID e um botão **Buscar**. Ao clicar, o jogo deve aparecer na tela.

**O código precisa:**

- [ ] Pegar os elementos: `campo-id`, `btn-buscar`, `mensagem` e `resultado`
- [ ] Ao clicar no botão, ler o que foi digitado em `campo-id`
- [ ] Se estiver vazio, mostrar "Digite um ID." na mensagem (tipo `"erro"`)
- [ ] Fazer um GET em `/jogos/` seguido do id digitado
- [ ] Se a API responder 404, mostrar "Jogo não encontrado."
- [ ] Se achou, mostrar no `resultado`: título, gênero, preço e plataforma
- [ ] Se a API estiver desligada, mostrar "Não consegui falar com a API."

**Dica:** o Modelo GET da Folha de Consulta resolve o fetch. A função de mostrar mensagem é igual à do `listar_jogos.js`, e o `addEventListener` é igual ao do formulário em `cadastrar_jogo.js`.

**Testes (marque quando passar):**

- [ ] Buscar um id que existe → os dados do jogo aparecem
- [ ] Buscar o id 9999 → "Jogo não encontrado."
- [ ] Clicar com o campo vazio → "Digite um ID."
- [ ] Desligar a API e buscar → mensagem de erro de conexão
- [ ] Console (F12) sem nenhum erro em vermelho

---

## Como salvar seu progresso (Git)

Faça um commit **ao terminar cada atividade**:

```bash
git status                          # veja o que mudou
git add respostas.md                # Atividade 1
git commit -m "Atividade 1: caça ao fetch"
```

```bash
git add frontend/js/lab.js          # Atividade 2
git commit -m "Atividade 2: laboratório corrigido"
```

```bash
git add frontend/js/buscar.js       # Atividade 3
git commit -m "Atividade 3: buscar jogo por id"
```

No final, envie tudo para o GitHub:

```bash
git push
```

Confira no navegador se os seus arquivos aparecem no seu fork.

---

## Folha de Consulta — Conexão Front-Back

Receita: **pedir** (`fetch`), **esperar** (`await` e `.json()`), **usar** (mostrar na tela). O `await` só funciona dentro de uma função `async`.

**Buscar (GET)**
```js
const resposta = await fetch(API_URL + "/jogos/");
const jogos = await resposta.json();
```

**Criar (POST)**
```js
const resposta = await fetch(API_URL + "/jogos/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
});
```

**Editar (PUT)**
```js
const resposta = await fetch(API_URL + "/jogos/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
});
```

**Apagar (DELETE)**
```js
const resposta = await fetch(API_URL + "/jogos/" + id, {
    method: "DELETE",
});
```

**Conferir o resultado**
```js
if (resposta.ok) {
    // deu certo
} else {
    const erro = await resposta.json();   // erro.detail explica o motivo
}
```

**Ler o formulário**
```js
form.addEventListener("submit", async function (evento) {
    evento.preventDefault();
    const dados = {
        titulo: campoTitulo.value,
        preco: Number(campoPreco.value),
    };
});
```

**Mostrar na tela**
```js
const linha = document.createElement("tr");
linha.innerHTML = `<td>${jogo.id}</td><td>${jogo.titulo}</td>`;
tabela.appendChild(linha);
```

### Quebrou? Abra o F12 (Console e Network)

| O que aparece | Causa mais provável | O que fazer |
|---|---|---|
| `Failed to fetch` | API desligada ou porta errada | Ligar o uvicorn (Passo 2); conferir `config.js` |
| `blocked by CORS policy` | CORS não liberado | Adicionar `CORSMiddleware` no `main.py` |
| `Promise` ou `undefined` na tela | Faltou `await` | Colocar `await` no `fetch` e no `.json()` |
| Erro 404 | Rota errada ou id que não existe | Comparar com o Swagger; ver a barra `/` |
| Erro 405 | Método errado para a rota | Conferir o `method` no Swagger |
| Erro 422 | Dados no formato errado | Conferir `headers`, `JSON.stringify` e nomes dos campos |
| `Cannot read properties of null` | id do HTML diferente do JavaScript | Comparar `getElementById` com o HTML |

**Dica:** o método que o Swagger mostra é o `method` do `fetch`.
