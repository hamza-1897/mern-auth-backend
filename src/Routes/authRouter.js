let express = require('express');
const { userLogin, userSign } = require('../Controllers/loginController');
let authRoutes = express.Router();


authRoutes.get('/login',userLogin)
authRoutes.get('/sign',userSign)

module.exports = {authRoutes}