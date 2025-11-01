const express = require('express');
const app = express();

const PORT = 8080;

app.get('/', (req, res) => {
  res.send('<h1>Hello DevOps!</h1><p>This app is running inside a Docker container triggered by Jenkins 🚀</p>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
