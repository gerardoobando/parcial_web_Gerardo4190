const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de Swagger
const { swaggerUi, specs } = require('./config/swagger');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware para logging de requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: "API Cartelera 4190 - Documentación"
}));

// Importar rutas
const carteleraRoutes = require('./routes/cartelera');

// Configurar rutas
app.use('/api/cartelera', carteleraRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({
        message: 'API de Cartelera 4190 funcionando correctamente',
        version: '1.0.0',
        description: 'API REST para obtener la lista completa de películas disponibles',
        endpoints: {
            'GET /api/cartelera': 'Obtener todas las películas disponibles'
        },
        documentation: {
            'Swagger UI': '/api-docs',
            'OpenAPI JSON': '/api-docs.json'
        }
    });
});

// Middleware para manejar rutas no encontradas
app.use('*', (req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        message: `La ruta ${req.originalUrl} no existe en esta API`
    });
});

// Middleware para manejo de errores
app.use((error, req, res, next) => {
    console.error('Error no manejado:', error);
    res.status(500).json({
        error: 'Error interno del servidor',
        message: 'Ocurrió un error inesperado'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    console.log(`📡 API disponible en: http://localhost:${PORT}`);
    console.log(`🎬 Endpoint principal: http://localhost:${PORT}/api/cartelera`);
    console.log(`📋 Documentación: http://localhost:${PORT}/`);
});

module.exports = app;