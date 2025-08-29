export default {
    '/auth/register': {
        post: {
            tags: ['Authentication'],
            summary: 'Registrar novo usuário',
            description: 'Cria uma nova conta de usuário com validação de senha',
            security: [{ appToken: [] }],
            parameters: [
                {
                    name: 'body',
                    in: 'body',
                    required: true,
                    schema: {
                        type: 'object',
                        required: ['name', 'email', 'password'],
                        properties: {
                            name: {
                                type: 'string',
                                minLength: 2,
                                maxLength: 100,
                                description: 'Nome completo do usuário'
                            },
                            email: {
                                type: 'string',
                                format: 'email',
                                description: 'Email único do usuário'
                            },
                            password: {
                                type: 'string',
                                minLength: 8,
                                description: 'Senha com pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e caractere especial'
                            }
                        }
                    }
                }
            ],
            responses: {
                201: {
                    description: 'Usuário criado com sucesso',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' },
                                            user: {
                                                type: 'object',
                                                properties: {
                                                    id: { type: 'string' },
                                                    name: { type: 'string' },
                                                    email: { type: 'string' }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                400: { description: 'Dados inválidos' },
                409: { description: 'Usuário já existe' }
            }
        }
    },
    '/auth/login': {
        post: {
            tags: ['Authentication'],
            summary: 'Fazer login',
            description: 'Autentica usuário e retorna JWT token',
            security: [{ appToken: [] }],
            parameters: [
                {
                    name: 'body',
                    in: 'body',
                    required: true,
                    schema: {
                        type: 'object',
                        required: ['email', 'password'],
                        properties: {
                            email: {
                                type: 'string',
                                format: 'email',
                                description: 'Email do usuário'
                            },
                            password: {
                                type: 'string',
                                description: 'Senha do usuário'
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Login realizado com sucesso',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' },
                                            token: { type: 'string' },
                                            user: {
                                                type: 'object',
                                                properties: {
                                                    id: { type: 'string' },
                                                    name: { type: 'string' },
                                                    email: { type: 'string' },
                                                    lastLogin: { type: 'string', format: 'date-time' }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                400: { description: 'Dados inválidos' },
                401: { description: 'Credenciais inválidas' }
            }
        }
    },
    '/auth/request-password-reset': {
        post: {
            tags: ['Authentication'],
            summary: 'Solicitar recuperação de senha',
            description: 'Envia código de recuperação para o email do usuário',
            security: [{ appToken: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['email'],
                            properties: {
                                email: {
                                    type: 'string',
                                    format: 'email',
                                    description: 'Email do usuário'
                                }
                            }
                        }
                    }
                }
            },
            responses: {
                200: {
                    description: 'Código enviado com sucesso',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                400: { description: 'Email inválido' }
            }
        }
    },
    '/auth/verify-reset-code': {
        post: {
            tags: ['Authentication'],
            summary: 'Verificar código de recuperação',
            description: 'Valida o código de recuperação enviado por email',
            security: [{ appToken: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['email', 'code'],
                            properties: {
                                email: {
                                    type: 'string',
                                    format: 'email',
                                    description: 'Email do usuário'
                                },
                                code: {
                                    type: 'string',
                                    pattern: '^[0-9]{6}$',
                                    description: 'Código de 6 dígitos'
                                }
                            }
                        }
                    }
                }
            },
            responses: {
                200: {
                    description: 'Código verificado com sucesso',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' },
                                            email: { type: 'string' },
                                            code: { type: 'string' }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                400: { description: 'Dados inválidos' },
                401: { description: 'Código inválido ou expirado' },
                404: { description: 'Usuário não encontrado' }
            }
        }
    },
    '/auth/reset-password': {
        post: {
            tags: ['Authentication'],
            summary: 'Redefinir senha',
            description: 'Define nova senha após verificação do código',
            security: [{ appToken: [] }],
            requestBody: {
                required: true,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            required: ['email', 'code', 'newPassword'],
                            properties: {
                                email: {
                                    type: 'string',
                                    format: 'email',
                                    description: 'Email do usuário'
                                },
                                code: {
                                    type: 'string',
                                    pattern: '^[0-9]{6}$',
                                    description: 'Código de 6 dígitos verificado'
                                },
                                newPassword: {
                                    type: 'string',
                                    minLength: 8,
                                    description: 'Nova senha com pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e caractere especial'
                                }
                            }
                        }
                    }
                }
            },
            responses: {
                200: {
                    description: 'Senha alterada com sucesso',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                400: { description: 'Dados inválidos' },
                401: { description: 'Código inválido ou expirado' },
                404: { description: 'Usuário não encontrado' }
            }
        }
    },
    '/auth/home': {
        get: {
            tags: ['User Management'],
            summary: 'Página inicial do usuário',
            description: 'Retorna informações da página inicial para usuário autenticado',
            security: [{ bearerAuth: [] }],
            responses: {
                200: {
                    description: 'Dados da página inicial',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' },
                                            user: {
                                                type: 'object',
                                                properties: {
                                                    id: { type: 'string' },
                                                    name: { type: 'string' },
                                                    email: { type: 'string' }
                                                }
                                            },
                                            timestamp: { type: 'string', format: 'date-time' }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                401: { description: 'Não autorizado' }
            }
        }
    },
    '/auth/profile': {
        get: {
            tags: ['User Management'],
            summary: 'Obter perfil do usuário',
            description: 'Retorna informações do perfil do usuário logado',
            security: [{ bearerAuth: [] }],
            responses: {
                200: {
                    description: 'Perfil do usuário',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            user: {
                                                type: 'object',
                                                properties: {
                                                    id: { type: 'string' },
                                                    name: { type: 'string' },
                                                    email: { type: 'string' },
                                                    lastLogin: { type: 'string', format: 'date-time' },
                                                    createdAt: { type: 'string', format: 'date-time' }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                401: { description: 'Não autorizado' },
                404: { description: 'Usuário não encontrado' }
            }
        }
    },
    '/auth/logout': {
        post: {
            tags: ['User Management'],
            summary: 'Fazer logout',
            description: 'Realiza logout do usuário (invalida token)',
            security: [{ bearerAuth: [] }],
            responses: {
                200: {
                    description: 'Logout realizado com sucesso',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    success: { type: 'boolean' },
                                    data: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' }
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                401: { description: 'Não autorizado' }
            }
        }
    }
}
