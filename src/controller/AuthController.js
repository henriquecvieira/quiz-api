import AuthService from '../services/AuthService.js'

const register = async (req, res, next) => {
    try {
        const result = await AuthService.register(req.body)
        return res.status(201).json(result)
    } catch (error) {
        return next(error)
    }
}

const login = async (req, res, next) => {
    try {
        const result = await AuthService.login(req.body)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

const requestPasswordReset = async (req, res, next) => {
    try {
        const result = await AuthService.requestPasswordReset(req.body.email)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

const verifyResetCode = async (req, res, next) => {
    try {
        const result = await AuthService.verifyResetCode(req.body.email, req.body.code)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

const resetPassword = async (req, res, next) => {
    try {
        const result = await AuthService.resetPassword(
            req.body.email, 
            req.body.code, 
            req.body.newPassword
        )
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

const logout = async (req, res, next) => {
    try {
        const result = await AuthService.logout(req.userId)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

const getProfile = async (req, res, next) => {
    try {
        const result = await AuthService.getProfile(req.userId)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

const home = async (req, res, next) => {
    try {
        return res.json({
            success: true,
            data: {
                message: 'Bem-vindo à Quiz API!',
                user: {
                    id: req.userId,
                    name: req.userName,
                    email: req.userEmail
                },
                timestamp: new Date().toISOString()
            }
        })
    } catch (error) {
        return next(error)
    }
}

export default {
    register,
    login,
    requestPasswordReset,
    verifyResetCode,
    resetPassword,
    logout,
    getProfile,
    home
}
