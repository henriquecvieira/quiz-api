import Ajv from 'ajv'
import ajvErrors from 'ajv-errors'
import ajvFormats from 'ajv-formats'
import InvalidParameterException from '../middlewares/exceptions/InvalidParameterException.js'

const ajv = new Ajv({ allErrors: true })
ajvErrors(ajv)
ajvFormats(ajv)

// Schema para registro de usuário
const registerSchema = {
    type: 'object',
    properties: {
                name: { 
            type: 'string', 
            minLength: 2, 
            maxLength: 100
        },
        email: {
            type: 'string',
            format: 'email',
            maxLength: 100
        },
        password: {
            type: 'string',
            minLength: 8,
            maxLength: 128,
            pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=\\[\\]{};\':"\\\\|,.<>\\/?])[A-Za-z\\d!@#$%^&*()_+\\-=\\[\\]{};\':"\\\\|,.<>\\/?]{8,}$'
        }
    },
    required: ['name', 'email', 'password'],
    additionalProperties: false,
    errorMessage: {
        properties: {
            name: 'Nome deve ter entre 2 e 100 caracteres e conter apenas letras e espaços',
            email: 'Email deve ser válido',
            password: 'Senha deve ter no mínimo 8 caracteres, incluindo maiúscula, minúscula, número e caractere especial'
        }
    }
}

// Schema para login
const loginSchema = {
    type: 'object',
    properties: {
        email: {
            type: 'string',
            format: 'email'
        },
        password: {
            type: 'string',
            minLength: 1
        }
    },
    required: ['email', 'password'],
    additionalProperties: false,
    errorMessage: {
        properties: {
            email: 'Email deve ser válido',
            password: 'Senha é obrigatória'
        }
    }
}

// Schema para solicitar recuperação de senha
const requestPasswordResetSchema = {
    type: 'object',
    properties: {
        email: {
            type: 'string',
            format: 'email'
        }
    },
    required: ['email'],
    additionalProperties: false,
    errorMessage: {
        properties: {
            email: 'Email deve ser válido'
        }
    }
}

// Schema para verificar código de recuperação
const verifyResetCodeSchema = {
    type: 'object',
    properties: {
        email: {
            type: 'string',
            format: 'email'
        },
        code: {
            type: 'string',
            pattern: '^[0-9]{6}$'
        }
    },
    required: ['email', 'code'],
    additionalProperties: false,
    errorMessage: {
        properties: {
            email: 'Email deve ser válido',
            code: 'Código deve ter exatamente 6 dígitos'
        }
    }
}

// Schema para redefinir senha
const resetPasswordSchema = {
    type: 'object',
    properties: {
        email: {
            type: 'string',
            format: 'email'
        },
        code: {
            type: 'string',
            pattern: '^[0-9]{6}$'
        },
        newPassword: {
            type: 'string',
            minLength: 8,
            maxLength: 128,
            pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=\\[\\]{};\':"\\\\|,.<>\\/?])[A-Za-z\\d!@#$%^&*()_+\\-=\\[\\]{};\':"\\\\|,.<>\\/?]{8,}$'
        }
    },
    required: ['email', 'code', 'newPassword'],
    additionalProperties: false,
    errorMessage: {
        properties: {
            email: 'Email deve ser válido',
            code: 'Código deve ter exatamente 6 dígitos',
            newPassword: 'Nova senha deve ter no mínimo 8 caracteres, incluindo maiúscula, minúscula, número e caractere especial'
        }
    }
}

async function validate(data, schema) {
    const validator = ajv.compile(schema)
    const isValid = validator(data)

    if (isValid) {
        return true
    }

    // Formatar erros de validação de forma mais amigável
    const errors = validator.errors.map(error => {
        const field = error.instancePath.replace('/', '') || error.params.missingProperty || 'dados'
        return `${field}: ${error.message}`
    }).join(', ')

    throw new InvalidParameterException(errors)
}

export const validateRegister = async (req, res, next) => {
    try {
        await validate(req.body, registerSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export const validateLogin = async (req, res, next) => {
    try {
        await validate(req.body, loginSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export const validateRequestPasswordReset = async (req, res, next) => {
    try {
        await validate(req.body, requestPasswordResetSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export const validateVerifyResetCode = async (req, res, next) => {
    try {
        await validate(req.body, verifyResetCodeSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export const validateResetPassword = async (req, res, next) => {
    try {
        await validate(req.body, resetPasswordSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export default {
    validateRegister,
    validateLogin,
    validateRequestPasswordReset,
    validateVerifyResetCode,
    validateResetPassword
}
