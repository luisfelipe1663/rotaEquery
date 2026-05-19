const http = require('http');
const url = require('url');
// O módulo url ajuda a separa
// pathname -> a rota
// query -> os dados enviados na URL

//Criação do servidor
const server = http.createServer((req, res)=>{

    //converte a url (texto) em um objeto com informações organizadas
    const urlCompleta = url.parse(req.url, true);

    //Separação dos principais dados da requisição
    const rota =urlCompleta.pathname;
    const query = urlCompleta.query;

    //Teste simples de rota + metodo
    if(rota === "/teste" && req.method == "GET"){

        //Retorna os dados da query recebidas na URL
        res.end(JSON.stringify({
            mensagem: "deu certo",
            dadosRecebidos: query
        }));
        return;
    };
    //Caso a rota não seja localizada
    res.end('Rota não encontrada');
});
server.listen(3000,() =>{
    console.log('Servidor rodando em http://localhost:3000');
})