# API de Login

API simples de login em Node.js com separação entre Controller, Service e Model. 

## Estrutura
- **src/model**: Model de usuário
- **src/service**: Serviço de autenticação
- **src/controller**: Controller de login
- **src/app.js**: App principal Express
- **test**: Testes automatizados

## Como executar
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Execute os testes:
   ```bash
   npm test
   ```

## Testes
Os testes automatizados usam Mocha, Chai, Sinon e SuperTest. Eles isolam o Controller do Service e validam os principais cenários de login.

## Pipeline
Os testes rodam automaticamente na pipeline do GitHub Actions, conforme definido em `.github/workflows/ci.yml`.

## Endpoints
- `POST /login` - Realiza o login do usuário.

## Exemplo de requisição
```json
{
  "usuario": "joao",
  "senha": "123456"
}
```

## Licença
Projeto para fins educacionais.
