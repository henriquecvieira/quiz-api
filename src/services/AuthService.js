import jwt from 'jsonwebtoken'
import { User } from './models/User.js'
import DataAlreadyExistsException from '../middlewares/exceptions/DataAlreadyExistsException.js'
import DataNotFoundException from '../middlewares/exceptions/DataNotFoundException.js'
import Unauthorized from '../middlewares/exceptions/Unauthorized.mjs'
import EmailService from './EmailService.js'

class AuthService {
    async register(userData) {
        try {
            // Verificar se o usuário já existe
            const existingUser = await User.findOne({ email: userData.email })
            if (existingUser) {
                throw new DataAlreadyExistsException('Usuário com este email já existe')
            }

            // Criar novo usuário
            const user = new User(userData)
            await user.save()

            // Enviar email de boas-vindas (não bloqueia a criação)
            EmailService.sendWelcomeEmail(user.email, user.name)

            return { 
                success: true, 
                data: {
                    message: 'Usuário criado com sucesso',
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                }
            }
        } catch (error) {
            throw error
        }
    }

    async login(credentials) {
        try {
            // Buscar usuário por email
            const user = await User.findOne({ email: credentials.email })
            if (!user) {
                throw new Unauthorized('Credenciais inválidas')
            }

            // Verificar se o usuário está ativo
            if (!user.isActive) {
                throw new Unauthorized('Conta desativada')
            }

            // Verificar senha
            const isPasswordValid = await user.comparePassword(credentials.password)
            if (!isPasswordValid) {
                throw new Unauthorized('Credenciais inválidas')
            }

            // Atualizar último login
            user.lastLogin = new Date()
            await user.save()

            // Gerar JWT token
            const token = jwt.sign(
                {
                    _id: user.id,
                    name: user.name,
                    email: user.email
                },
                process.env.KEY_TOKEN_JWT,
                { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
            )

            return {
                success: true,
                data: {
                    message: 'Login realizado com sucesso',
                    token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        lastLogin: user.lastLogin
                    }
                }
            }
        } catch (error) {
            throw error
        }
    }

    async requestPasswordReset(email) {
        try {
            // Buscar usuário por email
            const user = await User.findOne({ email })
            if (!user) {
                // Por segurança, não revelamos se o email existe ou não
                return {
                    success: true,
                    data: {
                        message: 'Se o email existir em nossa base, você receberá um código de recuperação'
                    }
                }
            }

            // Verificar se o usuário está ativo
            if (!user.isActive) {
                return {
                    success: true,
                    data: {
                        message: 'Se o email existir em nossa base, você receberá um código de recuperação'
                    }
                }
            }

            // Gerar código de recuperação
            const resetCode = user.generatePasswordResetCode()
            await user.save()

            // Enviar email com código
            await EmailService.sendPasswordResetEmail(user.email, user.name, resetCode)

            return {
                success: true,
                data: {
                    message: 'Código de recuperação enviado para seu email'
                }
            }
        } catch (error) {
            throw error
        }
    }

    async verifyResetCode(email, code) {
        try {
            // Buscar usuário por email
            const user = await User.findOne({ email })
            if (!user) {
                throw new DataNotFoundException('Usuário não encontrado')
            }

            // Verificar se o código existe e não expirou
            if (!user.passwordResetCode || !user.passwordResetCode.code) {
                throw new Unauthorized('Código de recuperação não solicitado')
            }

            if (user.isPasswordResetCodeExpired()) {
                throw new Unauthorized('Código de recuperação expirado')
            }

            // Verificar se o código está correto
            if (user.passwordResetCode.code !== code) {
                throw new Unauthorized('Código de recuperação inválido')
            }

            return {
                success: true,
                data: {
                    message: 'Código verificado com sucesso',
                    email,
                    code
                }
            }
        } catch (error) {
            throw error
        }
    }

    async resetPassword(email, code, newPassword) {
        try {
            // Buscar usuário por email
            const user = await User.findOne({ email })
            if (!user) {
                throw new DataNotFoundException('Usuário não encontrado')
            }

            // Verificar se o código existe e não expirou
            if (!user.passwordResetCode || !user.passwordResetCode.code) {
                throw new Unauthorized('Código de recuperação não solicitado')
            }

            if (user.isPasswordResetCodeExpired()) {
                throw new Unauthorized('Código de recuperação expirado')
            }

            // Verificar se o código está correto
            if (user.passwordResetCode.code !== code) {
                throw new Unauthorized('Código de recuperação inválido')
            }

            // Atualizar senha
            user.password = newPassword
            user.passwordResetCode = undefined // Limpar código usado
            await user.save()

            return {
                success: true,
                data: {
                    message: 'Senha alterada com sucesso'
                }
            }
        } catch (error) {
            throw error
        }
    }

    async logout(userId) {
        try {
            // Em uma implementação mais robusta, poderíamos invalidar o token
            // Por enquanto, apenas retornamos sucesso
            return {
                success: true,
                data: {
                    message: 'Logout realizado com sucesso'
                }
            }
        } catch (error) {
            throw error
        }
    }

    async getProfile(userId) {
        try {
            const user = await User.findById(userId)
            if (!user) {
                throw new DataNotFoundException('Usuário não encontrado')
            }

            return {
                success: true,
                data: {
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        lastLogin: user.lastLogin,
                        createdAt: user.createdAt
                    }
                }
            }
        } catch (error) {
            throw error
        }
    }
}

export default new AuthService()
