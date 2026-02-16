import express from 'express'
import empleadosRoutes from './routes/empleados.routes.js'
import indexRoutes from './routes/index.routes.js'

const app = express()

app.use(express.json()) // para que backend entienda lo que esta enviando el cliente en el req o resp

app.use ('/api', indexRoutes)
app.use ('/api', empleadosRoutes)

app.use((req, res, next) => {
    res.status(404).json({
        message: 'endpoint no encontrada'
    })
})

export default app;