import mongoose from 'mongoose'

let connectionUri = process.env.DB_CONNECTION_STRING

const dbConnect = async () => {
    if (mongoose.connection.readyState >= 1) {
        return
    }

    console.log('Tentando conectar ao MongoDB...')
    console.log('Connection URI:', connectionUri)
    console.log('DB Name:', 'quiz')

    try {
        await mongoose.connect(connectionUri, {
            serverSelectionTimeoutMS: 30000, // 30 segundos
            socketTimeoutMS: 45000, // 45 segundos
            connectTimeoutMS: 30000 // 30 segundos
        })
        console.log('Conectado ao MongoDB com sucesso')
    } catch (error) {
        console.error('Erro ao conectar ao MongoDB:', error.message)
        throw error
    }
}

// await dbConnect() // Conexão ao iniciar a API

export default dbConnect