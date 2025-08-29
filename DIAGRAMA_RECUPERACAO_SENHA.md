# 🔐 Diagrama de Recuperação de Senha

## 📋 Visão Geral
Este documento descreve o fluxo completo de recuperação de senha implementado na Quiz API, incluindo todas as etapas, validações e medidas de segurança.

## 🔄 Fluxo Principal

```mermaid
sequenceDiagram
    participant U as Usuário
    participant A as API
    participant D as Database
    participant E as Email Service
    participant G as Gmail

    Note over U,G: 1. SOLICITAÇÃO DE RECUPERAÇÃO
    U->>A: POST /auth/request-password-reset
    Note right of U: {email: "user@example.com"}
    
    A->>D: Buscar usuário por email
    D-->>A: Usuário encontrado (ou não)
    
    alt Usuário existe e está ativo
        A->>D: Gerar código de 6 dígitos
        A->>D: Salvar código + expiração (15 min)
        A->>E: Enviar email com código
        E->>G: SMTP para Gmail
        G-->>E: Confirmação de envio
        E-->>A: Email enviado com sucesso
        A-->>U: {success: true, message: "Código enviado"}
    else Usuário não existe ou inativo
        A-->>U: {success: true, message: "Se o email existir..."}
    end

    Note over U,G: 2. VERIFICAÇÃO DO CÓDIGO
    U->>A: POST /auth/verify-reset-code
    Note right of U: {email: "user@example.com", code: "123456"}
    
    A->>D: Buscar usuário + código
    D-->>A: Dados do usuário
    
    alt Código válido e não expirado
        A-->>U: {success: true, message: "Código verificado"}
    else Código inválido ou expirado
        A-->>U: {error: "Código inválido ou expirado"}
    end

    Note over U,G: 3. REDEFINIÇÃO DE SENHA
    U->>A: POST /auth/reset-password
    Note right of U: {email: "user@example.com", code: "123456", newPassword: "NovaSenha123!"}
    
    A->>D: Validar código + usuário
    D-->>A: Confirmação
    
    alt Validação bem-sucedida
        A->>D: Hash nova senha + limpar código
        A-->>U: {success: true, message: "Senha alterada"}
    else Validação falhou
        A-->>U: {error: "Dados inválidos"}
    end
```

## 🏗️ Arquitetura do Sistema

```mermaid
graph TB
    subgraph "Frontend/Client"
        U[Usuário]
    end
    
    subgraph "Quiz API"
        A[Auth Controller]
        V[Validator AJV]
        S[Auth Service]
        M[Email Service]
    end
    
    subgraph "Banco de Dados"
        D[(MongoDB)]
        US[Collection: users]
    end
    
    subgraph "Serviços Externos"
        G[Gmail SMTP]
    end
    
    U -->|HTTP Request| A
    A -->|Validação| V
    A -->|Lógica de Negócio| S
    S -->|CRUD| D
    S -->|Envio de Email| M
    M -->|SMTP| G
    D -->|Dados| S
    S -->|Resposta| A
    A -->|HTTP Response| U
```

## 🔒 Medidas de Segurança

### 1. **Proteção de Informações**
- **Não revela existência de email**: Mesmo que o email não exista, retorna sucesso
- **Rate limiting**: Previne spam de solicitações
- **Validação robusta**: AJV com schemas específicos

### 2. **Código de Recuperação**
- **6 dígitos**: Balanceia segurança e usabilidade
- **Expiração**: 15 minutos para reduzir janela de ataque
- **Único uso**: Código é invalidado após uso
- **Geração segura**: Math.random() para desenvolvimento, crypto.randomInt() para produção

### 3. **Validação de Senha**
```regex
^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$
```
- Mínimo 8 caracteres
- Pelo menos 1 minúscula
- Pelo menos 1 maiúscula
- Pelo menos 1 número
- Pelo menos 1 caractere especial

## 📧 Sistema de Email

### 1. **Configuração Gmail**
```javascript
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_APP_PASSWORD
    }
})
```

### 2. **Template HTML**
- **Responsivo**: Funciona em desktop e mobile
- **Profissional**: Design limpo e moderno
- **Informações claras**: Instruções passo a passo
- **Segurança**: Avisos sobre não compartilhar código

### 3. **Conteúdo do Email**
```
Assunto: Recuperação de Senha - Quiz API
- Saudação personalizada
- Código destacado (6 dígitos)
- Instruções de segurança
- Tempo de expiração
- Aviso de não resposta
```

## 🗄️ Estrutura do Banco

### Schema do Usuário
```javascript
{
    _id: "ULID",
    name: "Nome do Usuário",
    email: "email@exemplo.com",
    password: "hash_bcrypt",
    passwordResetCode: {
        code: "123456",
        expiresAt: "2024-01-01T12:15:00Z"
    },
    lastLogin: "2024-01-01T10:00:00Z",
    isActive: true,
    createdAt: "2024-01-01T09:00:00Z",
    updatedAt: "2024-01-01T09:00:00Z"
}
```

### Índices
```javascript
// Índice único para email
userSchema.index({ email: 1 }, { unique: true })

// Índice para consultas por data
userSchema.index({ createdAt: -1 })
```

## ⚡ Performance e Escalabilidade

### 1. **Otimizações de Banco**
- **Índices estratégicos**: Email único, data de criação
- **Queries eficientes**: Busca por email (índice único)
- **TTL Index**: Para limpeza automática de códigos expirados

### 2. **Cache (Futuro)**
```javascript
// Implementação futura com Redis
const cacheKey = `reset_code:${email}`
await redis.setex(cacheKey, 900, resetCode) // 15 minutos
```

### 3. **Rate Limiting**
```javascript
// Implementação futura
const rateLimit = require('express-rate-limit')

const resetPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 5, // máximo 5 tentativas
    message: 'Muitas tentativas. Tente novamente em 15 minutos.'
})
```

## 🚨 Tratamento de Erros

### 1. **Códigos HTTP**
- **200**: Operação bem-sucedida
- **400**: Dados inválidos (validação AJV)
- **401**: Não autorizado (código inválido/expirado)
- **404**: Usuário não encontrado
- **500**: Erro interno do servidor

### 2. **Mensagens de Erro**
```javascript
// Exemplos de respostas
{
    "success": false,
    "error": "Código de recuperação expirado"
}

{
    "success": false,
    "error": "Senha deve ter no mínimo 8 caracteres..."
}
```

### 3. **Logs de Segurança**
```javascript
// Logs para auditoria
console.log(`Password reset requested for: ${email}`)
console.log(`Password reset completed for: ${email}`)
console.log(`Failed password reset attempt for: ${email}`)
```

## 🔄 Estados do Sistema

### 1. **Estados do Usuário**
```mermaid
stateDiagram-v2
    [*] --> Ativo
    Ativo --> RecuperandoSenha: Solicita reset
    RecuperandoSenha --> SenhaAlterada: Código válido
    RecuperandoSenha --> Ativo: Código expira
    SenhaAlterada --> Ativo: Reset completo
    Ativo --> Inativo: Admin desativa
```

### 2. **Estados do Código**
```mermaid
stateDiagram-v2
    [*] --> NãoSolicitado
    NãoSolicitado --> Ativo: Solicitação
    Ativo --> Expirado: 15 minutos
    Ativo --> Usado: Reset de senha
    Expirado --> NãoSolicitado: Limpeza automática
    Usado --> NãoSolicitado: Limpeza imediata
```

## 🧪 Casos de Teste

### 1. **Cenários de Sucesso**
- ✅ Email válido, usuário existe
- ✅ Código inserido corretamente
- ✅ Nova senha válida
- ✅ Código usado antes da expiração

### 2. **Cenários de Falha**
- ❌ Email inválido
- ❌ Código incorreto
- ❌ Código expirado
- ❌ Nova senha inválida
- ❌ Múltiplas tentativas

### 3. **Cenários de Segurança**
- 🛡️ Email inexistente (não revela)
- 🛡️ Usuário inativo (não revela)
- 🛡️ Código usado múltiplas vezes
- 🛡️ Tentativas de força bruta

## 📊 Métricas e Monitoramento

### 1. **Métricas de Negócio**
- Taxa de sucesso de recuperação
- Tempo médio para reset
- Usuários que abandonam o processo

### 2. **Métricas de Segurança**
- Tentativas de código inválido
- Emails não entregues
- Códigos expirados não utilizados

### 3. **Alertas**
```javascript
// Exemplo de alerta
if (failedAttempts > 10) {
    sendSecurityAlert({
        type: 'PASSWORD_RESET_ABUSE',
        email: email,
        attempts: failedAttempts
    })
}
```

## 🔮 Melhorias Futuras

### 1. **Segurança Avançada**
- **2FA**: Verificação em duas etapas
- **Biometria**: Integração com sistemas biométricos
- **Auditoria**: Logs detalhados de todas as operações

### 2. **Experiência do Usuário**
- **Notificações push**: Alertas em tempo real
- **Múltiplos canais**: SMS + Email
- **Recuperação social**: Contatos de confiança

### 3. **Infraestrutura**
- **Microserviços**: Separação de responsabilidades
- **Load balancing**: Distribuição de carga
- **CDN**: Entrega rápida de emails

---

**Este diagrama representa a implementação atual da recuperação de senha na Quiz API. Para dúvidas ou sugestões de melhoria, consulte a documentação ou abra uma issue no repositório.**
