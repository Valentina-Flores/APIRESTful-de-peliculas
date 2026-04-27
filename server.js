import express from 'express'
import rutaPeliculas from './routes/ruta-peliculas.js'
import { logger, validarApiKey } from './modules/middlewares.js'

const port = 3000
const app = express()

app.use(express.json())

app.use(logger)

app.use(validarApiKey)

app.use('/peliculas', rutaPeliculas)

app.listen(port, () => {
    console.log(`Servidor iniciado en http://localhost:${port}`)
})
