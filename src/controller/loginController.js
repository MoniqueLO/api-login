const loginService = require('../service/loginService');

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
