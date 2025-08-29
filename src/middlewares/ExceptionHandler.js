import exportError from './logger/exportError.js'

function handleError(error, request, response, next) {
    const status = error.httpCode || 500

    let message
    if (status === 400) {
        try {
            message = JSON.parse(error.message)
        } catch (e) {
            message = error.message
        }
    } else {
        message = error.message
    }

    const responseObject = {
        status,
        message
    }

    exportError(error, request)

    return response
        .status(status)
        .json(responseObject)
}

export default {
    handle: app => {
        app.use(handleError)
    }
}
