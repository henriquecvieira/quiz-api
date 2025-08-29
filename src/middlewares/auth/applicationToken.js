import Unauthorized from '../exceptions/Unauthorized.mjs'

const applicationToken = (req, res, next) => {
    try {
        const appToken = req.headers['x-app-token'] || req.headers['x-application-token']
        
        if (!appToken) {
            throw new Unauthorized('Token de aplicação não fornecido')
        }
        
        if (appToken !== process.env.APPLICATION_TOKEN) {
            throw new Unauthorized('Token de aplicação inválido')
        }
        
        next()
    } catch (error) {
        next(error)
    }
}

export default applicationToken
