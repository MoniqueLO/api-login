const express = require('express');
const loginController = require('./controller/loginController');

const app = express();
app.use(express.json());

app.post('/login', loginController.login);
app.post('/usuarios', loginController.cadastrarUsuario);
app.get('/usuarios', loginController.listarUsuarios);

module.exports = app;
