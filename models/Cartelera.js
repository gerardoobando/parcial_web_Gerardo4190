const { getConnection, sql } = require('../config/database');

class Cartelera {
    constructor() {
        this.tableName = 'CARTELERA_4190';
    }

    // Obtener todas las películas
    async getAll() {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .query(`SELECT * FROM ${this.tableName} WHERE Estado = 1 ORDER BY FechaCreacion DESC`);
            
            return result.recordset;
        } catch (error) {
            console.error('Error al obtener películas:', error);
            throw error;
        }
    }

    // Obtener película por ID
    async getById(id) {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('id', sql.Int, id)
                .query(`SELECT * FROM ${this.tableName} WHERE ID = @id AND Estado = 1`);
            
            return result.recordset[0];
        } catch (error) {
            console.error('Error al obtener película por ID:', error);
            throw error;
        }
    }

    // Obtener película por imdbID
    async getByImdbId(imdbID) {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('imdbID', sql.NVarChar(50), imdbID)
                .query(`SELECT * FROM ${this.tableName} WHERE imdbID = @imdbID AND Estado = 1`);
            
            return result.recordset[0];
        } catch (error) {
            console.error('Error al obtener película por imdbID:', error);
            throw error;
        }
    }

    // Crear nueva película
    async create(pelicula) {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('imdbID', sql.NVarChar(50), pelicula.imdbID)
                .input('Title', sql.NVarChar(255), pelicula.Title)
                .input('Year', sql.NVarChar(10), pelicula.Year)
                .input('Type', sql.NVarChar(100), pelicula.Type)
                .input('Poster', sql.NVarChar(500), pelicula.Poster)
                .input('Description', sql.NVarChar(sql.MAX), pelicula.Description)
                .input('Ubication', sql.NVarChar(100), pelicula.Ubication)
                .query(`
                    INSERT INTO ${this.tableName} 
                    (imdbID, Title, Year, Type, Poster, Description, Ubication)
                    VALUES (@imdbID, @Title, @Year, @Type, @Poster, @Description, @Ubication);
                    SELECT SCOPE_IDENTITY() AS ID;
                `);
            
            return result.recordset[0].ID;
        } catch (error) {
            console.error('Error al crear película:', error);
            throw error;
        }
    }

    // Actualizar película
    async update(id, pelicula) {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('id', sql.Int, id)
                .input('imdbID', sql.NVarChar(50), pelicula.imdbID)
                .input('Title', sql.NVarChar(255), pelicula.Title)
                .input('Year', sql.NVarChar(10), pelicula.Year)
                .input('Type', sql.NVarChar(100), pelicula.Type)
                .input('Poster', sql.NVarChar(500), pelicula.Poster)
                .input('Description', sql.NVarChar(sql.MAX), pelicula.Description)
                .input('Ubication', sql.NVarChar(100), pelicula.Ubication)
                .query(`
                    UPDATE ${this.tableName} 
                    SET imdbID = @imdbID, Title = @Title, Year = @Year, 
                        Type = @Type, Poster = @Poster, Description = @Description, 
                        Ubication = @Ubication
                    WHERE ID = @id AND Estado = 1
                `);
            
            return result.rowsAffected[0] > 0;
        } catch (error) {
            console.error('Error al actualizar película:', error);
            throw error;
        }
    }

    // Eliminar película (soft delete)
    async delete(id) {
        try {
            const pool = await getConnection();
            const result = await pool.request()
                .input('id', sql.Int, id)
                .query(`UPDATE ${this.tableName} SET Estado = 0 WHERE ID = @id`);
            
            return result.rowsAffected[0] > 0;
        } catch (error) {
            console.error('Error al eliminar película:', error);
            throw error;
        }
    }
}

module.exports = Cartelera;