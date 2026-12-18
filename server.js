// Minimal static server for Cloud Platform hosting (npm run serve).
const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
const prototypeDir = path.join(__dirname, 'prototype');

// The directory page is the landing page; the prototypes are the same
// single-page app, with the variant chosen by URL (see IS_EXPERIMENT in app.js).
app.get('/', (req, res) => {
  res.sendFile(path.join(prototypeDir, 'directory.html'));
});

app.use(express.static(prototypeDir, { index: false }));

// Hash-router SPA: any unmatched path (e.g. /main, /experiment) loads index.html.
app.get('*', (req, res) => {
  res.sendFile(path.join(prototypeDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`Prototype listening on port ${port}`);
});
