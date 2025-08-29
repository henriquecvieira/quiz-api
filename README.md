# 🎯 Quiz API

API completa para sistema de quiz com autenticação JWT, recuperação de senha e envio de emails via Gmail.

## 🚀 Funcionalidades

- **Autenticação JWT** com token de aplicação
- **Registro e Login** de usuários
- **Recuperação de senha** com código de 6 dígitos
- **Validação robusta** usando AJV
- **Envio de emails** via Gmail SMTP
- **Documentação Swagger** completa
- **Arquitetura modular** e escalável

## 🛠️ Tecnologias

- **Node.js** com ES6 modules
- **Express.js** para roteamento
- **MongoDB** com Mongoose
- **JWT** para autenticação
- **bcryptjs** para hash de senhas
- **Nodemailer** para envio de emails
- **AJV** para validação de dados
- **Swagger** para documentação

## 📋 Pré-requisitos

- Node.js 18+ 
- MongoDB rodando localmente ou em nuvem
- Conta Gmail com senha de aplicação

## ⚙️ Instalação

1. **Clone o repositório:**
```bash
git clone <url-do-repositorio>
cd api-Quiz
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure as variáveis de ambiente:**
```bash
cp env.example .env
```

4. **Edite o arquivo `.env` com suas configurações:**
```env
# Configurações do Servidor
PORT=8080
HOST=localhost

# Configurações do Banco de Dados
DB_CONNECTION_STRING=mongodb://localhost:27017

# Configurações JWT
KEY_TOKEN_JWT=sua_chave_secreta_jwt_aqui
JWT_EXPIRES_IN=86400

# Configurações de Email (Gmail)
GMAIL_EMAIL=seu_email@gmail.com
GMAIL_APP_PASSWORD=sua_senha_de_app_gmail
GMAIL_FROM_NAME=Quiz API

# Configurações de Recuperação de Senha
PASSWORD_RESET_CODE_EXPIRES_IN=900
PASSWORD_RESET_CODE_LENGTH=6

# Token de Aplicação
APPLICATION_TOKEN=sua_chave_token_aplicacao_aqui
```

5. **Configure o Gmail:**
   - Ative a verificação em duas etapas
   - Gere uma senha de aplicação
   - Use essa senha no campo `GMAIL_APP_PASSWORD`

6. **Inicie a aplicação:**
```bash
# Desenvolvimento
npm run start:dev

# Produção
npm start
```

## 🔐 Configuração do Gmail

### 1. Ativar verificação em duas etapas:
- Acesse [myaccount.google.com](https://myaccount.google.com)
- Vá em "Segurança" → "Verificação em duas etapas"
- Ative a verificação

### 2. Gerar senha de aplicação:
- Ainda em "Segurança"
- Clique em "Senhas de app"
- Selecione "Email" e "Outro (nome personalizado)"
- Digite "Quiz API" e clique em "Gerar"
- Use a senha gerada no arquivo `.env`

## 📚 Endpoints da API

### Base URL: `http://localhost:8080/flow/api`

### 🔑 Autenticação (Token de Aplicação)

| Método | Endpoint | Descrição | Headers |
|--------|----------|-----------|---------|
| POST | `/auth/register` | Registrar usuário | `x-app-token` |
| POST | `/auth/login` | Fazer login | `x-app-token` |
| POST | `/auth/request-password-reset` | Solicitar recuperação | `x-app-token` |
| POST | `/auth/verify-reset-code` | Verificar código | `x-app-token` |
| POST | `/auth/reset-password` | Redefinir senha | `x-app-token` |

### 👤 Usuário (JWT Token)

| Método | Endpoint | Descrição | Headers |
|--------|----------|-----------|---------|
| GET | `/auth/home` | Página inicial | `Authorization: Bearer <token>` |
| GET | `/auth/profile` | Perfil do usuário | `Authorization: Bearer <token>` |
| POST | `/auth/logout` | Fazer logout | `Authorization: Bearer <token>` |

## 🔒 Validações

### Senha
- Mínimo 8 caracteres
- Pelo menos 1 letra maiúscula
- Pelo menos 1 letra minúscula  
- Pelo menos 1 número
- Pelo menos 1 caractere especial (@$!%*?&)

### Nome
- 2 a 100 caracteres
- Apenas letras e espaços

### Email
- Formato válido de email
- Máximo 100 caracteres

## 📧 Recuperação de Senha

### Fluxo:
1. **Solicitar recuperação** → `/auth/request-password-reset`
2. **Receber código** → Email com código de 6 dígitos
3. **Verificar código** → `/auth/verify-reset-code`
4. **Redefinir senha** → `/auth/reset-password`

### Características:
- Código de 6 dígitos
- Expira em 15 minutos
- Email com template HTML responsivo
- Segurança: não revela se email existe

## 🗄️ Estrutura do Banco

### Coleção: `users`
```json
{
  "_id": "ULID",
  "name": "Nome do Usuário",
  "email": "email@exemplo.com",
  "password": "hash_bcrypt",
  "passwordResetCode": {
    "code": "123456",
    "expiresAt": "2024-01-01T12:00:00Z"
  },
  "lastLogin": "2024-01-01T10:00:00Z",
  "isActive": true,
  "createdAt": "2024-01-01T09:00:00Z",
  "updatedAt": "2024-01-01T09:00:00Z"
}
```

## 🧪 Testando a API

### 1. **Registrar usuário:**
```bash
curl -X POST http://localhost:8080/flow/api/auth/register \
  -H "Content-Type: application/json" \
  -H "x-app-token: sua_chave_token_aplicacao_aqui" \
  -d '{
    "name": "João Silva",
    "email": "joao@exemplo.com",
    "password": "Senha123!"
  }'
```

### 2. **Fazer login:**
```bash
curl -X POST http://localhost:8080/flow/api/auth/login \
  -H "Content-Type: application/json" \
  -H "x-app-token: sua_chave_token_aplicacao_aqui" \
  -d '{
    "email": "joao@exemplo.com",
    "password": "Senha123!"
  }'
```

### 3. **Acessar página inicial:**
```bash
curl -X GET http://localhost:8080/flow/api/auth/home \
  -H "Authorization: Bearer SEU_JWT_TOKEN_AQUI"
```

## 📖 Documentação Swagger

Acesse a documentação interativa em:
```
http://localhost:8080/flow/api/swagger
```

## 🏗️ Arquitetura

```
src/
├── controller/          # Controladores da API
├── infra/              # Infraestrutura (DB, etc.)
├── middlewares/        # Middlewares (auth, validação, etc.)
├── routes/             # Definição das rotas
├── services/           # Lógica de negócio
├── validator/          # Validações com AJV
└── index.js            # Ponto de entrada
```

## 🔧 Scripts Disponíveis

```bash
npm start          # Inicia em produção
npm run start:dev  # Inicia em desenvolvimento com nodemon
```

## 🚨 Tratamento de Erros

A API utiliza um sistema robusto de tratamento de erros com:
- **HTTP Status Codes** apropriados
- **Mensagens de erro** descritivas
- **Logs estruturados** com Winston
- **Validação de entrada** com AJV

## 📝 Logs

- **Console**: Logs de inicialização e erros críticos
- **Email**: Logs de operações de segurança
- **Estrutura**: Logs formatados com timestamp e contexto

## 🔐 Segurança

- **Senhas**: Hash com bcrypt (salt rounds: 12)
- **JWT**: Tokens com expiração configurável
- **Validação**: Sanitização de entrada com AJV
- **Rate Limiting**: Implementado via middlewares
- **CORS**: Configurável para produção

## 🚀 Deploy

### Docker
```bash
docker build -t quiz-api .
docker run -p 8080:8080 --env-file .env quiz-api
```

### Variáveis de Produção
- `NODE_ENV=production`
- `DB_CONNECTION_STRING` (MongoDB Atlas ou similar)
- `KEY_TOKEN_JWT` (chave forte e única)
- `GMAIL_APP_PASSWORD` (senha de aplicação Gmail)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC.

## 🆘 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Consulte a documentação Swagger
- Verifique os logs da aplicação

---

**Desenvolvido com ❤️ para sistemas de quiz seguros e escaláveis**