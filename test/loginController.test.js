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

  it('deve retornar 200 para login bem-sucedido', async () => {
    servicoStub.resolves(true);
    const res = await supertest(app)
      .post('/login')
      .send({ usuario: 'joao', senha: '123456' });
    expect(res.status).to.equal(200);
    expect(res.body.mensagem).to.equal('Login realizado com sucesso');
  });

  it('deve retornar 401 para credenciais inválidas', async () => {
    servicoStub.resolves(false);
    const res = await supertest(app)
      .post('/login')
      .send({ usuario: 'joao', senha: 'errada' });
    expect(res.status).to.equal(401);
    expect(res.body.mensagem).to.equal('Credenciais inválidas');
  });

  it('deve retornar 500 para erro no serviço', async () => {
    servicoStub.rejects(new Error('Erro no serviço'));
    const res = await supertest(app)
      .post('/login')
      .send({ usuario: 'joao', senha: '123456' });
    expect(res.status).to.equal(500);
    expect(res.body.mensagem).to.equal('Erro interno do servidor');
  });

  it('deve chamar o serviço com os parâmetros corretos', async () => {
    servicoStub.resolves(true);
    await supertest(app)
      .post('/login')
      .send({ usuario: 'joao', senha: '123456' });
    expect(servicoStub.calledWith('joao', '123456')).to.be.true;
  });

  it('não deve expor detalhes do erro', async () => {
    servicoStub.rejects(new Error('Erro sensível'));
    const res = await supertest(app)
      .post('/login')
      .send({ usuario: 'joao', senha: '123456' });
    expect(res.body.mensagem).to.equal('Erro interno do servidor');
  });
});
