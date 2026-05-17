import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from "openai";


dotenv.config()

const app = express()

const api = process.env.OPENAI_API_KEY
if (!api) {
    throw new Error('OPENAI_API_KEY is required in environment variables')
}

const client = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: api
})

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.json({
        status : 'ak',
        message: 'Good!'
    })
})

app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body

        console.log('Message: ', message);
        
        const response = await client.chat.completions.create({
            model: 'openrouter/auto',

            messages: [
                {
                    role: 'user',
                    content: message
                }
            ]
        })

        res.json({
            reply: response.choices[0].message.content
        })
    } catch (error) {
        console.error('Error: ', error);
        res.status(500).json({
            error: 'Server error'
        })
    }
})

const port = 5000

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})