import express from 'express'
import service from '../services/serv-peliculas.js'

const router = express.Router()

router.get('/', async (req, res) => {
    const data = await service.getPeliculas()
    res.json(data)
})

router.get('/:id', async (req, res) => {
    const data = await service.getPeliculaById(req.params.id)
    if (!data) return res.status(404).json({ error: 'Película no encontrada' })
    res.json(data)
})

router.post('/', async (req, res) => {
    const data = await service.createPelicula(req.body)
    res.status(201).json(data)
})

router.put('/:id', async (req, res) => {
    const data = await service.updatePelicula(req.params.id, req.body)
    if (!data) return res.status(404).json({ error: 'Película no encontrada' })
    res.json(data)
})

router.delete('/:id', async (req, res) => {
    const data = await service.deletePelicula(req.params.id)
    if (!data) return res.status(404).json({ error: 'Película no encontrada' })
    res.json({ mensaje: 'Película eliminada correctamente', pelicula: data })
})

export default router
