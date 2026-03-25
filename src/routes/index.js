const routes = require('express').Router();


const HomeController = require('../controllers/HomeController');
const ExemploController = require('../controllers/ExemploController');

const homeController = new HomeController();
const exemploController = new ExemploController();

routes.get('/', homeController.index);
routes.get('/exemplo', exemploController.index);


module.exports = routes;  