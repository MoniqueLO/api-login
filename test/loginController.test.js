const chai = require('chai');
const sinon = require('sinon');
const supertest = require('supertest');
const app = require('../src/app');
const loginService = require('../src/service/loginService');
const expect = chai.expect;

describe('Controller de Login', () => {
  let servicoStub;

  beforeEach(() => {
    servicoStub = sinon.stub(loginService, 'login');
  });

  afterEach(() => {
    servicoStub.restore();
  });


  it('deve cadastrar um novo usuário com sucesso', async () => {
    const res = await supertest(app)
      .post('/usuarios')
      .send({ usuario: 'ana', senha: 'senha123' });
    expect(res.status).to.equal(201);
    expect(res.body.mensagem).to.equal('Usuário cadastrado com sucesso');
  });

  it('deve listar os usuários cadastrados', async () => {
    const res = await supertest(app)
      .get('/usuarios')
      .send();
    expect(res.status).to.equal(200);
    expect(res.body.usuarios).to.be.an('array');
    expect(res.body.usuarios.length).to.be.greaterThan(0);
  });

  it('deve realizar login com sucesso', async () => {
    servicoStub.resolves(true);
    const res = await supertest(app)
      .post('/login')
      .send({ usuario: 'joao', senha: '123456' });
    expect(res.status).to.equal(200);
    expect(res.body.mensagem).to.equal('Login realizado com sucesso');
  });

  it('deve retornar erro para credenciais inválidas', async () => {
    servicoStub.resolves(false);
    const res = await supertest(app)
      .post('/login')
      .send({ usuario: 'joao', senha: 'errada' });
    expect(res.status).to.equal(401);
    expect(res.body.mensagem).to.equal('Credenciais inválidas');
  });

  it('deve retornar erro ao tentar cadastrar usuário já existente', async () => {
    const res = await supertest(app)
      .post('/usuarios')
      .send({ usuario: 'joao', senha: '123456' });
    expect(res.status).to.equal(400);
    expect(res.body.mensagem).to.equal('Usuário já cadastrado');
  });
});
