import BaseException from './BaseException.js'
import StatusCode from '../http/StatusCode.js'

class DataNotModified extends BaseException {
    constructor (message = 'Data not modified') {
        super(StatusCode.NOT_MODIFIED, message, true)
    }
}

export default DataNotModified
