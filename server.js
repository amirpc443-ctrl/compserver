const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;
const ROOT_DIR = __dirname;
const ENTRY_HTML = path.join(ROOT_DIR, 'pc_laptop_1_2.html');

app.use(express.static(ROOT_DIR, { index: false }));

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get('*', (_req, res) => {
  if (fs.existsSync(ENTRY_HTML)) {
    return res.sendFile(ENTRY_HTML);
  }
  const fallback = path.join(ROOT_DIR, 'pc_laptop_1.html');
  if (fs.existsSync(fallback)) {
    return res.sendFile(fallback);
  }
  return res.status(404).send('HTML file not found');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
