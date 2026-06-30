/**
 * @module validators
 * @description Middlewares de validación para rutas de la aplicación.
 * Utiliza express-validator para validar los campos de las solicitudes.
 */
const { check, validationResult } = require('express-validator');
const { setResponse } = require('../utils/utils');

/**
 * Middleware que verifica si hay errores de validación en la solicitud.
 * @function validarCampos
 * @param {Object} req - Objeto de solicitud Express
 * @param {Object} res - Objeto de respuesta Express
 * @param {Function} next - Función para continuar con el siguiente middleware
 * @returns {void}
 */
const validarCampos = (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        const mensajeError = errores.array()[0].msg;
        return setResponse(res, false, 400, mensajeError)
    }
    next();
};

/**
 * Cadena de validación para el registro de usuarios.
 * Valida: nombre, email y password.
 * @type {Array}
 */
const validarRegistro = [
    check('nombre')
        .notEmpty().withMessage('Es necesario rellenar el nombre')
        .isLength({ min: 1 }).withMessage('El nombre debe tener al menos 1 caracter.'),
    check('email')
        .notEmpty().withMessage('Es necesario incluir un email')
        .isEmail().withMessage('Introducir un correo válido.'),
    check('password')
        .notEmpty().withMessage('Es necesario introducir la contraseña')
        .isLength({ min: 4 }).withMessage('La contraseña debe contener 4 caracteres.'),
    validarCampos
]

/**
 * Cadena de validación para crear/editar películas.
 * Valida: titulo, anio, director, genero y duracion.
 * @type {Array}
 */
const validarPelicula = [
    check('titulo')
        .notEmpty().withMessage('Obligatorio introducir título de la película.'),
    check('anio')
        .notEmpty().withMessage('Obligatorio introducir el año.')
        .isInt({ min: 1888, max: new Date().getFullYear() + 2 }).withMessage('Introduce un año válido.'),
    check('director')
        .notEmpty().withMessage('El director es obligatorio.'),
    check('genero')
        .notEmpty().withMessage('Obligatorio introducir un género.'),
    check('duracion')
        .notEmpty().withMessage('Obligatorio introducir duración de la película.')
        .isInt({ min: 1 }).withMessage('La duración debe ser un número entero de minutos.'),
    validarCampos
]

module.exports= {
    validarRegistro,
    validarPelicula
}