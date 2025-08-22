const Usuario = require('../model/usuario');

exports.cadastrar = async (usuario, senha) => {
  const existente = await Usuario.buscarPorUsuario(usuario);
  if (existente) {
    return 'existente';
  }
  await Usuario.adicionarUsuario(usuario, senha);
  return 'cadastrado';
};

exports.listar = async () => {
  return await Usuario.listarUsuarios();
};
