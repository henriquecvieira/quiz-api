import mongoose from 'mongoose'
import { ulid } from 'ulid'

// Validador para ULID (26 caracteres)
const ulidValidator = value => {
    if (!value) return true // Permite null/undefined
    return /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/i.test(value) // Regex básico para ULID
}

const templateSchema = new mongoose.Schema({
    _id: { type: String, default: () => ulid() },
    type: {
        type: String,
        enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ],
        required: true
    },
    fileId: {
        type: String,
        required: true
    },
    name: { type: String, required: true },
    userIds: {
        type: [{ type: String, validate: { validator: ulidValidator } }],
        required: false,
        default: null
    },
    sectorIds : {
        type: [{ type: String, validate: { validator: ulidValidator } }],
        required: false,
        default: null
    },
    urlReceiver : { type: String, required: true, default: null },
    createdAt: { type: Date, default: Date.now }   
}, {
    toJSON: {
        transform: (doc, ret) => {
            ret.id = ret._id
            delete ret._id
        }
    },
    toObject: {
        transform: (doc, ret) => {
            ret.id = ret._id
            delete ret._id
        }
    }
})

templateSchema.index({ fileId: 1 }, { unique: true })

const Template = mongoose.model('templates', templateSchema)

export { Template }