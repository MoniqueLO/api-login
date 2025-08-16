const Usuario = require('../model/usuario');

exports.login = async (usuario, senha) => {
  const usuarioEncontrado = await Usuario.buscarPorUsuario(usuario);
  if (usuarioEncontrado && usuarioEncontrado.senha === senha) {
    return true;
  }
  return false;
};
