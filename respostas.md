# Atividade 1 — Caça ao fetch

**Nome:** Ana Laissa 

Abra os arquivos `frontend/js/listar_jogos.js`, `frontend/js/cadastrar_jogo.js` e `frontend/js/plataformas.js`, que já funcionam, e responda abaixo (escreva depois de cada seta).

1. Em qual arquivo e função o jogo é **excluído**? Qual é o `method`?
   → Arquivo listar_jogo.js,função excluirJogo,métodoDELETE



2. Em qual arquivo está o `fetch` que busca a lista de jogos do catálogo? Qual é a rota?
   → Arquivo listar_jogo.js,rota/jogos/,método GET



3. No `cadastrar_jogo.js`, qual linha decide se o fetch será POST ou PUT?
   → se tiver ID,utiliza PUT.se não tiver ID,utiliza POST



4. Qual trecho envia os dados do formulário para a API? Quais são os três itens obrigatórios?
   → o trecho fetch() envia os dados do formulário para a API,utlizando JSON.stringfy() para transformar os dados em JSON.Os três campos obrigatórios são titulo,preçoe plataforma



5. Onde está definido o endereço base da API (`127.0.0.1:8000`)?
   → O endereço da API é definido pela constante API_URL.



6. O que aparece na tela quando a API está desligada? Em qual trecho isso é decidido?
   → Quando a API está desligada,aparece uma mensagem de erro de conexão.



7. No `plataformas.js`, qual é a diferença entre o `fetch` que lista e o que cadastra?
   → GET lista as plataformas e POST cadatra novas plataforma
