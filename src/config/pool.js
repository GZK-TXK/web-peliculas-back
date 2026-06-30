/**
 * @module pool
 * @description Configuración y creación del pool de conexiones a PostgreSQL.
 */

const { Pool } = require('pg');
require('dotenv').config();

/**
 * Configuración de conexión a la base de datos PostgreSQL.
 * @typedef {Object} ConfiguracionDB
 * @property {string} user - Usuario de la base de datos
 * @property {string} host - Host del servidor PostgreSQL
 * @property {string} database - Nombre de la base de datos
 * @property {string} password - Contraseña del usuario
 * @property {number} port - Puerto de conexión
 * @property {number} max - Número máximo de clientes en el pool
 * @property {number} idleTimeoutMillis - Tiempo máximo de inactividad (ms)
 * @property {number} connectionTimeoutMillis - Tiempo máximo de espera de conexión (ms)
 */

const dbConfig = {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,

    max: 15,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
};

/**
 * Pool de conexiones a PostgreSQL.
 * @type {Pool}
 */

const pool = new Pool(dbConfig);

/**
 * Evento que se dispara cuando el pool establece una conexión exitosa.
 * @event pool#connect
 */

pool.on('connect', () => {

    console.log('Pool de PostgreSQL lista para servir películas');

});

/**
 * Evento que se dispara cuando ocurre un error crítico en el pool.
 * @event pool#error
 * @param {Error} err - Objeto de error con los detalles del fallo
 */

pool.on('error', (err) => {

    console.error('Error crítico en la Pool de películas:', err.message);

});

module.exports = { pool };