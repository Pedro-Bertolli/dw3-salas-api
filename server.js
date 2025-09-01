const http = require('http');
const salasRoutes = require('./routes/salasRoutes');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // cabeçalhos padrão
  res.setHeader('Content-Type', 'application/json');
  
  if (req.url.startsWith('/salas')) {
    return salasRoutes(req, res);
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Endpoint não encontrado' }));
});

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

