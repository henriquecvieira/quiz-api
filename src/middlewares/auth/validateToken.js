import jwt from 'jsonwebtoken'
import Unauthorized from '../exceptions/Unauthorized.mjs'

const validateToken = (req, res, next) => {
    try {
        const token = req.headers.authorization
        
        if (!token) {
            throw new Unauthorized('Token não fornecido')
        }
        
        // Remove o prefixo "Bearer " se existir
        const tokenValue = token.startsWith('Bearer ') ? token.slice(7) : token
        
        const decode = jwt.verify(tokenValue, process.env.KEY_TOKEN_JWT)
        
        req.userId = decode._id
        req.userName = decode.name
        req.userEmail = decode.email
        
        next()
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return next(new Unauthorized('Token expirado'))
        }
        if (err.name === 'JsonWebTokenError') {
            return next(new Unauthorized('Token inválido'))
        }
        return next(new Unauthorized('Não autorizado'))
    }
}

export default validateToken
