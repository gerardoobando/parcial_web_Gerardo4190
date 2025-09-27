const Cartelera = require('../models/Cartelera');

const carteleraModel = new Cartelera();

const carteleraController = {
    /**
     * @swagger
     * /api/cartelera:
     *   get:
     *     summary: Devuelve la lista completa de películas disponibles
     *     description: Obtiene todas las películas activas de la cartelera
     *     tags: [Cartelera]
     *     responses:
     *       200:
     *         description: Lista de películas obtenida exitosamente
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 type: object
     *                 properties:
     *                   imdbID:
     *                     type: string
     *                     example: "80000"
     *                   Title:
     *                     type: string
     *                     example: "Titanes del Atlántico"
     *                   Year:
     *                     type: string
     *                     example: "2013"
     *                   Type:
     *                     type: string
     *                     example: "Ciencia Ficcion"
     *                   Poster:
     *                     type: string
     *                     example: "https://demo/demoimages.png"
     *                   Estado:
     *                     type: boolean
     *                     example: true
     *                   Description:
     *                     type: string
     *                     example: "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar."
     *                   Ubication:
     *                     type: string
     *                     example: "POPCINEMA"
     *       500:
     *         description: Error interno del servidor
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 error:
     *                   type: string
     *                   example: "Error interno del servidor"
     *                 message:
     *                   type: string
     *                   example: "No se pudieron obtener las películas"
     */
    getAllPeliculas: async (req, res) => {
        try {
            const peliculas = await carteleraModel.getAll();
            
            // Formatear respuesta según el ejemplo proporcionado
            const response = peliculas.map(pelicula => ({
                imdbID: pelicula.imdbID,
                Title: pelicula.Title,
                Year: pelicula.Year,
                Type: pelicula.Type,
                Poster: pelicula.Poster,
                Estado: pelicula.Estado,
                Description: pelicula.Description,
                Ubication: pelicula.Ubication
            }));

            res.status(200).json(response);
        } catch (error) {
            console.error('Error en getAllPeliculas:', error);
            res.status(500).json({
                error: 'Error interno del servidor',
                message: 'No se pudieron obtener las películas'
            });
        }
    }
};

module.exports = carteleraController;