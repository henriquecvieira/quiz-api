import 'dotenv/config'
import express, { json } from 'express'

import ExceptionHandler from './middlewares/ExceptionHandler.js'
import Swagger from './middlewares/Swagger.js'
import dbMiddleware from './middlewares/db/dbMiddleware.js'
import routes from './routes/index.js'
import wrongWay from './middlewares/maintenance/wrongWay.js'

const app = express()

app.use(json())
app.use(dbMiddleware)
app.use('/flow/api', routes)
Swagger(app)
app.use(wrongWay)
ExceptionHandler.handle(app)

const port = process.env.PORT || 8080
const host = process.env.HOST || 'localhost'

app.listen(port, host, () => {
    console.info(`🚀 Quiz API inicializada na porta: http://${host}:${port}`)
    console.info(`📚 Documentação Swagger: http://${host}:${port}/flow/api/swagger`)
    console.info(`🔗 Base URL: http://${host}:${port}/flow/api`)
}).on('error', err => {
    if (err) console.error('❌ Erro ao inicializar a API:', err)
})
