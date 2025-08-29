import nodemailer from 'nodemailer'

class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_EMAIL,
                pass: process.env.GMAIL_APP_PASSWORD
            }
        })
    }

    async sendPasswordResetEmail(email, name, resetCode) {
        const mailOptions = {
            from: `"${process.env.GMAIL_FROM_NAME}" <${process.env.GMAIL_EMAIL}>`,
            to: email,
            subject: 'Recuperação de Senha - Quiz API',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
                    <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                        <h2 style="color: #333; text-align: center; margin-bottom: 30px;">🔐 Recuperação de Senha</h2>
                        
                        <p style="color: #666; font-size: 16px; line-height: 1.6;">
                            Olá <strong>${name}</strong>,
                        </p>
                        
                        <p style="color: #666; font-size: 16px; line-height: 1.6;">
                            Recebemos uma solicitação para redefinir sua senha. Use o código abaixo para continuar:
                        </p>
                        
                        <div style="background-color: #f0f8ff; border: 2px dashed #4a90e2; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0;">
                            <h1 style="color: #4a90e2; font-size: 32px; font-weight: bold; letter-spacing: 5px; margin: 0;">
                                ${resetCode}
                            </h1>
                        </div>
                        
                        <p style="color: #666; font-size: 14px; line-height: 1.6;">
                            <strong>⚠️ Importante:</strong>
                        </p>
                        <ul style="color: #666; font-size: 14px; line-height: 1.6;">
                            <li>Este código expira em 15 minutos</li>
                            <li>Se você não solicitou esta recuperação, ignore este email</li>
                            <li>Nunca compartilhe este código com ninguém</li>
                        </ul>
                        
                        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                            <p style="color: #999; font-size: 12px;">
                                Este é um email automático, não responda a esta mensagem.
                            </p>
                        </div>
                    </div>
                </div>
            `
        }

        try {
            const result = await this.transporter.sendMail(mailOptions)
            console.log('Email de recuperação enviado:', result.messageId)
            return { success: true, messageId: result.messageId }
        } catch (error) {
            console.error('Erro ao enviar email:', error)
            throw new Error('Falha ao enviar email de recuperação')
        }
    }

    async sendWelcomeEmail(email, name) {
        const mailOptions = {
            from: `"${process.env.GMAIL_FROM_NAME}" <${process.env.GMAIL_EMAIL}>`,
            to: email,
            subject: 'Bem-vindo à Quiz API!',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
                    <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                        <h2 style="color: #333; text-align: center; margin-bottom: 30px;">🎉 Bem-vindo!</h2>
                        
                        <p style="color: #666; font-size: 16px; line-height: 1.6;">
                            Olá <strong>${name}</strong>,
                        </p>
                        
                        <p style="color: #666; font-size: 16px; line-height: 1.6;">
                            Sua conta foi criada com sucesso na Quiz API! Agora você pode fazer login e começar a usar nossos serviços.
                        </p>
                        
                        <div style="text-align: center; margin: 30px 0;">
                            <p style="color: #4a90e2; font-size: 18px; font-weight: bold;">
                                🚀 Comece sua jornada agora!
                            </p>
                        </div>
                        
                        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                            <p style="color: #999; font-size: 12px;">
                                Se você não criou esta conta, entre em contato conosco imediatamente.
                            </p>
                        </div>
                    </div>
                </div>
            `
        }

        try {
            const result = await this.transporter.sendMail(mailOptions)
            console.log('Email de boas-vindas enviado:', result.messageId)
            return { success: true, messageId: result.messageId }
        } catch (error) {
            console.error('Erro ao enviar email de boas-vindas:', error)
            // Não vamos falhar a criação do usuário por causa do email
            return { success: false, error: 'Falha ao enviar email de boas-vindas' }
        }
    }
}

export default new EmailService()
