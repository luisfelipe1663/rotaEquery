
const http = require('http');
const url = require('url');
// O módulo url ajuda a separa
// pathname -> a rota
// query -> os dados enviados na URL

//Criação do servidor 
const server = http.createServer((req, res) =>{

    //Estamos aqui quebrando/separando a URL que chega para o servidor, assim teremos ela como texto.
    const  urlCompleta = url.parse(req.url, true);

    //Mostra no console tudo que o Node conseguiu entender da URL
    console.log(urlCompleta);

    //Mensagem exibida no navegador
    res.end('Veja o console');
});
//Porta de acesso ao servidor 
server.listen(3000, () =>{
    console.log('Servidor rodando em http://localhost:3000');
});

// RESUMO
// pathname => rota
// query => dados
// search => busca

// url antes da busca: https://www.sp.senac.br/
// usar o campo de busca de site e observar a URL

//url após a busca: https://www.sp.senac.br/busca?q=curso
// onde:
// /busca é a rota(pathname)
// '?' se inicia a busca
// 'q' é a chave
//'curso' é o valor
// query: ?q=curso