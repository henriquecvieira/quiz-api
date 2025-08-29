import logger from './logger.js'
import { ulid } from 'ulid'

function objectLogError (req, err, code) {
    const error = `Code: ${code} || Path: ${req.route !== undefined ? req.route.path : 'Invalid Route'}
  || Method: ${req.method}
  || Body: ${req.body !== undefined ? JSON.stringify(req.body) : 'Not Body'}
  || Host: ${req.headers !== undefined ? req.headers.host : 'Not headers'}
  || Params: ${req.params !== undefined ? JSON.stringify(req.params) : 'Not Params'}
  || Original URL: ${req.originalUrl !== undefined ? req.originalUrl : 'Not Original Url'}
  || Ip: ${req.headers['x-forwarded-for'] || req.socket.remoteAddress}
  || Stack: ${err.stack !== undefined ? err.stack : 'Not stack'}
  || Error: ${err}}`
    return error
}

function exportError (err, req) {
    const code = ulid()
    const logError = objectLogError(req, err, code)
    logger.error(`Error ${logError}`)
}

export default exportError
