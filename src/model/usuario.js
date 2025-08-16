const usuarios = [
  { usuario: 'joao', senha: '123456' },
  { usuario: 'maria', senha: 'abcdef' }
];

exports.buscarPorUsuario = async (usuario) => {
  return usuarios.find(u => u.usuario === usuario);
};
