import paths from './paths.js'

export default
    {
        swagger: '2.0',
        info: {
            title: 'Quiz API',
            description: 'API para sistema de quiz com autenticação JWT e recuperação de senha',
            version: '1.0.0',
            contact: {
                name: 'Quiz API Support',
                email: 'support@quizapi.com'
            }
        },
        host: process.env.API_URL || 'localhost:8080',
        basePath: '/flow/api',
        schemes: ['http', 'https'],
        paths,
        securityDefinitions: {
            bearerAuth: {
                name: 'Authorization',
                in: 'header',
                type: 'apiKey',
                description: 'JWT Authorization header (Bearer token)'
            },
            appToken: {
                name: 'x-app-token',
                in: 'header',
                type: 'apiKey',
                description: 'Token de aplicação para rotas públicas'
            }
        },
        security: [
            { bearerAuth: [] },
            { appToken: [] }
        ],
        tags: [
            {
                name: 'Authentication',
                description: 'Endpoints de autenticação e gerenciamento de usuários'
            },
            {
                name: 'User Management',
                description: 'Operações relacionadas ao usuário logado'
            }
        ]
    }
