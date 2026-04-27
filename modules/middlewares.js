
export function logger(req, res, next) {
    const fecha = new Date().toISOString()
    console.log(`[${fecha}] ${req.method} ${req.originalUrl}`)
    next()
}

export function validarApiKey(req, res, next) {
    const apiKey = req.headers['x-api-key']
    const API_KEY_VALIDA = '123'

    if (!apiKey || apiKey !== API_KEY_VALIDA) {
        return res.status(401).json({ error: 'API Key inválida o no proporcionada' })
    }

    next()
}