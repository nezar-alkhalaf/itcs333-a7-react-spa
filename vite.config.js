import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function fakeApi() {
  let items = [
    { id: 1, name: 'Notebook', price: 3.5 },
    { id: 2, name: 'Pen', price: 1.25 },
    { id: 3, name: 'Backpack', price: 25 }
  ];
  let nextId = 4;

  return {
    name: 'fake-api',
    configureServer(server) {
      server.middlewares.use('/api/items', (req, res, next) => {
        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(items));
          return;
        }
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => (body += chunk));
          req.on('end', () => {
            let data = {};
            try {
              data = JSON.parse(body || '{}');
            } catch (e) {}
            if (!data.name || String(data.name).trim() === '') {
              res.statusCode = 422;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'name is required' }));
              return;
            }
            const item = { id: nextId++, name: String(data.name).trim(), price: Number(data.price) || 0 };
            items.push(item);
            res.statusCode = 201;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(item));
          });
          return;
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), fakeApi()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.js',
    css: false
  }
});
