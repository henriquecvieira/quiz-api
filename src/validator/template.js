import Ajv from 'ajv'
import InvalidParameterException from '../middlewares/exceptions/InvalidParameterException.js'

const ajv = new Ajv({ allErrors: true })

// Custom format for ULID validation
ajv.addFormat('ulid', {
    type: 'string',
    validate: str => /^[0-9A-Z]{26}$/.test(str)
})

const createSchema = {
    type: 'object',
    properties: {
        type: { type: 'string', enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ] },
        fileId: { type: 'string', format: 'ulid' },
        name: { type: 'string' },   
        userIds: { 
            type: 'array',
            items: { type: 'string', format: 'ulid' }
        },
        sectorIds: { 
            type: 'array',
            items: { type: 'string', format: 'ulid' }
        },
        urlReceiver : { type: 'string' },     
    },
    required: ['type', 'fileId', 'name'],
    additionalProperties: false
}

const updateSchema = {
    type: 'object',
    properties: {
        id: { type: 'string', format: 'ulid' },
        type: { type: 'string', enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ] },
        fileId: { type: 'string', format: 'ulid' },
        name: { type: 'string' },    
        userIds: { 
            type: 'array',
            items: { type: 'string', format: 'ulid' }
        },
        sectorIds: { 
            type: 'array',
            items: { type: 'string', format: 'ulid' }
        } 
    },
    required: ['id'],
    additionalProperties: false
}

const removeSchema = {
    type: 'object',
    properties: {
        id: { type: 'string', format: 'ulid' }
    },
    required: ['id'],
    additionalProperties: false
}

const searchSchema = {
    type: 'object',
    properties: {
        id: { type: 'string', format: 'ulid' },
        type: { type: 'string', enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ] },
        fileId: { type: 'string', format: 'ulid' },
        userIds: { 
            type: 'array',
            items: { type: 'string', format: 'ulid' }
        },
        sectorIds: { 
            type: 'array',
            items: { type: 'string', format: 'ulid' }
        },
        page: { type: 'number' },
        limit: { type: 'number' }
    },
    additionalProperties: false
}

async function validate (data, schema) {
    const validator = ajv.compile(schema)
    const isValid = validator(data)

    if (isValid) {
        return true
    }
    throw new InvalidParameterException(JSON.stringify(validator.errors))
}

export const create = async (req, res, next) => {
    try {
        await validate(req.body, createSchema)
        next()
    } catch (error) {
        next(error) // Pass the error to Express error handler
    }
}

export const update = async (req, res, next) => {
    try {
        await validate({ ...req.body, ...req.params }, updateSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export const search = async (req, res, next) => {
    try {

        const data = {
            ...req.query,
            page: req.query?.page ? parseInt(req.query.page) : 1,
            limit: req.query?.limit ? parseInt(req.query.limit) : 10
        }
        req.query = data
        await validate(data, searchSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export const remove = async (req, res, next) => {
    try {
        await validate(req.params, removeSchema)
        next()
    } catch (error) {
        next(error)
    }
}

export default { create, update, search, remove }