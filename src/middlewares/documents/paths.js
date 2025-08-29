import healthCheck from './paths/healthCheck.js'
import auth from './paths/auth.js'

let paths = Object.assign(
    healthCheck,
    auth
)

export default paths
