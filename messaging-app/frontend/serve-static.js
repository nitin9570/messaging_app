const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
const outDir = path.join(__dirname, 'out');

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.static(outDir));

app.get('*', (req, res) => {
  const routeFile = path.join(outDir, `${req.path}.html`);
  res.sendFile(routeFile, (error) => {
    if (error) {
      res.sendFile(path.join(outDir, 'index.html'));
    }
  });
});

app.listen(port, () => {
  console.log(`Frontend running at http://localhost:${port}`);
});
