const salasController = require('../controllers/salasController');

function salasRoutes(req, res) {
  const urlParts = req.url.split('/');
  const id = urlParts[2];

  if (req.url === '/salas' && req.method === 'GET') {
    return salasController.getAll(req, res);
  }

  if (req.url.startsWith('/salas/') && req.method === 'GET') {
    return salasController.getById(req, res, id);
  }

  if (req.url === '/salas' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => salasController.create(req, res, body));
    return;
  }

  if (req.url.startsWith('/salas/') && req.method === 'PUT') {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => salasController.update(req, res, id, body));
    return;
  }

  if (req.url.startsWith('/salas/') && req.method === 'DELETE') {
    return salasController.remove(req, res, id);
  }

  // rota não encontrada
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Rota não encontrada' }));
}

module.exports = salasRoutes;

