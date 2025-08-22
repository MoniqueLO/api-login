let usuarios = [
  { usuario: 'joao', senha: '123456' },
  { usuario: 'maria', senha: 'abcdef' }
];

exports.buscarPorUsuario = async (usuario) => {
  return usuarios.find(u => u.usuario === usuario);
};

exports.adicionarUsuario = async (usuario, senha) => {
  usuarios.push({ usuario, senha });
};

exports.listarUsuarios = async () => {
  return usuarios;
};
