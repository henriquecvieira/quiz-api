import { Router } from 'express'

const router = Router()

router.route('/healthcheck')
    .get(async (_, res) => {
        const data = {
            uptime: process.uptime(),
            responsetime: process.hrtime(),
            message: 'Healthcheck funcionando perfeitamente! 🚀',
            status: 'OK',
            timestamp: Date.now(),
        }
        res.status(200).json(data)
    })

export default router
