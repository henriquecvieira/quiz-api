import { Router } from 'express'
import template from '../controller/template.js'
import validator from '../validator/template.js'

const routes = Router()

routes.post('/flow/api/template', validator.create, template.create)
routes.get('/flow/api/template', validator.search, template.search)
routes.put('/flow/api/template/:id', validator.update, template.update)
routes.delete('/flow/api/template/:id', validator.remove, template.remove)

export default routes
