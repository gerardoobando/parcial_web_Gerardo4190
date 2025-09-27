const express = require('express');
const router = express.Router();
const carteleraController = require('../controllers/carteleraController');

// GET /api/cartelera - Obtener todas las películas (único endpoint solicitado)
router.get('/', carteleraController.getAllPeliculas);

module.exports = router;