const express = require('express');
const app = express();

const PORT = process.env.PORT ? Number(process.env.PORT) : 10000;

app.get('/healthz', (_req, res) => res.json({ status: 'ok' }));
app.get('/readyz',  (_req, res) => res.json({ ready: true }));
app.get('/metrics', (_req, res) => {
  res.type('text/plain').send('guardian_up 1\n');
});

// Root route: simple JSON (no file system dependency)
app.get('/', (_req, res) => {
  res.json({ app: 'VOLEMI Guardian Core', ok: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`VOLEMI Guardian Core listening on ${PORT}`);
});
