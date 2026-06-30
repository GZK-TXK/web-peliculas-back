const express = require('express')
const { registerUser, loginUser } = require('../controllers/userController')
const { searchMovie } = require('../controllers/movieController');
const handleValidation = require('../middlewares/handleValidationErrors');
const signupValidator = require('../middlewares/validateSignUp');
const loginValidator = require('../middlewares/validateLogin');
const router = express.Router()
const { validarRegistro }= require('../middlewares/validators');



router.post('/signup', registerUser)
router.post('/login', loginUser)



module.exports = router 