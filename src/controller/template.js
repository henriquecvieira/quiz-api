import service from '../services/template.js'

const create = async (req, res, next) => {
    try {
        const result = await service.create(req.body)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export const remove = async (req, res, next) => {
    try {
        const result = await service.remove(req.params.id)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export const findById = async (req, res, next) => {
    try {
        const result = await service.findById({ ...req.params, ...req.query })
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export const search = async (req, res, next) => {
    try {
        const result = await service.search(req.query)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export const update = async (req, res, next) => {
    try {
        const id = req.params.id
        const data = req.body 
        const result = await service.update(id, data)
        return res.json(result)
    } catch (error) {
        return next(error)
    }
}

export default { create, remove, findById, search, update }