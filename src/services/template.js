import DataNotFoundException from '../middlewares/exceptions/DataNotFoundException.js'
import DataNotModified from '../middlewares/exceptions/DataNotModified.js'
import { Template } from './models/template.js'

const create = async data => {
    try {

        const filter = { fileId: data.fileId } 
        const update = { ...data } 
        const options = {
            new: true, 
            upsert: true, 
            setDefaultsOnInsert: true, 
        }
        
        const template = await Template.findOneAndUpdate(filter, update, options)

        return { success: true, data: template }
    } catch (error) {
        console.error('Erro ao criar/atualizar o documento:', error)
        return { success: false, error: error.message }
    }
}

const search = async data => {

    const { page, limit } = data || {}

    const aggregationPipeline = []
    
    if(data?.id){
        aggregationPipeline.push(
            { 
                $match: { 
                    _id: data.id
                }
            }
        )            
    }

    if(data?.name){
        aggregationPipeline.push(
            { 
                $match: { 
                    name: data.name
                }
            }
        )            
    }

    if(data?.type){
        aggregationPipeline.push(
            { 
                $match: { 
                    type: data.type
                }
            }
        )            
    }

    if(data?.fileId){
        aggregationPipeline.push(
            { 
                $match: { 
                    fileId: data.fileId
                }
            }
        )            
    }

    if(data?.userIds && data?.sectorsIds) {
        aggregationPipeline.push(
            { 
                $match: {           
                    $or : [
                        { userIds: { $in: data.userIds } },
                        { sectorsIds: { $in: data.sectorsIds } }
                    ]
        
                } 
            }
        )
    } else if(data?.userIds){
        aggregationPipeline.push(
            { 
                $match: { 
                    userIds: { $in: data.userIds }
                }
            }
        )            
    } else if(data?.sectorsIds) {
        aggregationPipeline.push(
            { 
                $match: { 
                    sectorsIds: { $in: data.sectorsIds }
                }
            }
        )
    }

    const countPipeline = [...aggregationPipeline, { $count: 'total' }]
    aggregationPipeline.push(
        { $skip: parseInt(page - 1) },
        { $limit: parseInt(limit) },
        {
            $sort: {
                createdAt: - 1
            }
        }
    )
    
    const [templates, total] = await Promise.all([
        Template.aggregate(aggregationPipeline),
        Template.aggregate(countPipeline) 
    ])
    const totalRegistry = total[0]?.total || 0
    return {
        templates, 
        pagination: {
            total: totalRegistry,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(totalRegistry / limit)
        }
    }

}

const update = async (id, data) => {
    const result = await Template.updateOne( 
        { _id: id },
        { $set: 
            { ...data, updatedAt: Date.now }
        } 
    )
    
    if(result.matchedCount === 0)
        throw new DataNotFoundException('Template não localizado')
    
    if(result.modifiedCount === 0)
        throw new DataNotModified('Template não localizado')

    return ({ success: true })

}
export const remove = async id => {

    const { deletedCount } = await Template.deleteOne({ _id: id })
    
    if(deletedCount === 0)
        throw new DataNotFoundException('Template não localizado')
   
    return { success: true }
}

export default { create, remove, search, update }