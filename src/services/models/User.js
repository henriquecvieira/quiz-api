import mongoose from 'mongoose'
import { ulid } from 'ulid'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
    _id: { type: String, default: () => ulid() },
    name: { 
        type: String, 
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 100
    },
    email: { 
        type: String, 
        required: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
    },
    password: { 
        type: String, 
        required: true,
        minlength: 8
    },
    passwordResetCode: {
        code: String,
        expiresAt: Date
    },
    lastLogin: { type: Date },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
}, {
    toJSON: {
        transform: (doc, ret) => {
            ret.id = ret._id
            delete ret._id
            delete ret.password
            delete ret.passwordResetCode
        }
    },
    toObject: {
        transform: (doc, ret) => {
            ret.id = ret._id
            delete ret._id
            delete ret.password
            delete ret.passwordResetCode
        }
    }
})

// Índices
userSchema.index({ email: 1 }, { unique: true })
userSchema.index({ createdAt: -1 })

// Middleware para hash da senha antes de salvar
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next()
    
    try {
        const salt = await bcrypt.genSalt(12)
        this.password = await bcrypt.hash(this.password, salt)
        next()
    } catch (error) {
        next(error)
    }
})

// Middleware para atualizar updatedAt
userSchema.pre('findOneAndUpdate', function() {
    this.set({ updatedAt: new Date() })
})

// Método para comparar senhas
userSchema.methods.comparePassword = async function(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password)
}

// Método para gerar código de recuperação
userSchema.methods.generatePasswordResetCode = function() {
    const code = Math.random().toString().slice(2, 8) // 6 dígitos
    const expiresAt = new Date(Date.now() + (process.env.PASSWORD_RESET_CODE_EXPIRES_IN * 1000))
    
    this.passwordResetCode = {
        code,
        expiresAt
    }
    
    return code
}

// Método para verificar se o código expirou
userSchema.methods.isPasswordResetCodeExpired = function() {
    if (!this.passwordResetCode || !this.passwordResetCode.expiresAt) {
        return true
    }
    return new Date() > this.passwordResetCode.expiresAt
}

const User = mongoose.model('users', userSchema)

export { User }
