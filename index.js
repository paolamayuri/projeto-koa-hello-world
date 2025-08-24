// 1. Importa o framework
const Koa = require('koa');

// 2. Cria a aplicação
const app = new Koa();

// 3. Define a resposta para qualquer requisição
app.use(async (ctx) => {
  ctx.body = 'Hello, World!';
});

// 4. Inicia o servidor na porta 3000
app.listen(3000, () => {
  console.log('Servidor pronto em http://localhost:3000');
});