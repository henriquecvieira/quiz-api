import { Router } from 'express'
import AuthController from '../controller/AuthController.js'
import validator from '../validator/auth.js'
import applicationToken from '../middlewares/auth/applicationToken.js'
import validateToken from '../middlewares/auth/validateToken.js'

const routes = Router()

// Rotas públicas (apenas com token de aplicação)
routes.post('/auth/register', applicationToken, validator.validateRegister, AuthController.register)
routes.post('/auth/login', applicationToken, validator.validateLogin, AuthController.login)
routes.post('/auth/request-password-reset', applicationToken, validator.validateRequestPasswordReset, AuthController.requestPasswordReset)
routes.post('/auth/verify-reset-code', applicationToken, validator.validateVerifyResetCode, AuthController.verifyResetCode)
routes.post('/auth/reset-password', applicationToken, validator.validateResetPassword, AuthController.resetPassword)

// Rotas protegidas (com JWT token)
routes.get('/auth/home', validateToken, AuthController.home)
routes.get('/auth/profile', validateToken, AuthController.getProfile)
routes.post('/auth/logout', validateToken, AuthController.logout)

export default routes
