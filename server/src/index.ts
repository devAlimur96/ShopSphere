import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import productsRouter from './routes/products'
import paymentsRouter from './routes/payments'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/products', productsRouter)
app.use('/api/payments', paymentsRouter)

app.get('/', (req, res) => res.send({ ok: true }))

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`Server running on ${port}`))
