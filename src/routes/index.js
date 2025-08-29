import healthcheck from '../middlewares/maintenance/healthcheck.js'
import auth from './auth.js'

const routes = [
    healthcheck,
    auth
]

export default routes
