const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Cartelera 4190',
      version: '1.0.0',
      description: 'API REST para obtener la lista completa de películas disponibles en cartelera',
      contact: {
        name: 'Gerardo',
        email: 'gerardo@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo'
      }
    ],
    tags: [
      {
        name: 'Cartelera',
        description: 'Operaciones relacionadas con la cartelera de películas'
      }
    ]
  },
  apis: ['./controllers/*.js', './routes/*.js'], // Rutas a los archivos que contienen definiciones de Swagger
};

const specs = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  specs
};