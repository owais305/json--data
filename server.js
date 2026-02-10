const express = require('express');
const app = express();
const port = 3000;

// Tumhara JS file se movies import karo
const movies = require('./script'); // agar tumhara JS file script.js hai

app.get('/api/movies', (req, res) => {
  res.json(movies);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
