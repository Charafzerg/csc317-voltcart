// simple express server to view the site at http://localhost:3000
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log('VoltCart running at http://localhost:' + PORT);
});
