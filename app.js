const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('<h1>Hello DevSecOps</h1>');
});

// Faille volontaire : XSS (on renvoie l'entrée utilisateur sans l'échapper)
app.get('/search', (req, res) => {
  res.send('Résultat pour : ' + req.query.q);
});

app.listen(8080, () => console.log('Serveur sur le port 8080'));
