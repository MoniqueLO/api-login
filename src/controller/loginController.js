const loginService = require('../service/loginService');
const usuarioService = require('../service/usuarioService');

exports.login = async (req, res) => {
  const { usuario, senha } = req.body;
  try {
    const resultado = await loginService.login(usuario, senha);
    if (resultado) {
      res.status(200).json({ mensagem: 'Login realizado com sucesso' });
    } else {
      res.status(401).json({ mensagem: 'Credenciais inválidas' });
    }
  } catch (err) {
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
};

exports.cadastrarUsuario = async (req, res) => {
  const { usuario, senha } = req.body;
  try {
    const resultado = await usuarioService.cadastrar(usuario, senha);
    if (resultado === 'existente') {
      return res.status(400).json({ mensagem: 'Usuário já cadastrado' });
    }
    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso' });
  } catch (err) {
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
};

exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = await usuarioService.listar();
    res.status(200).json({ usuarios });
  } catch (err) {
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
  }
};
