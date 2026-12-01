const { Router } = require('express');

const indexRouter = Router();

indexRouter.get('/', (req, res) => res.send('Home Page'));

indexRouter.get('/about', (req, res) => res.send('About Page'));

indexRouter.get('/contact', (req, res) => res.send('Contact'));
indexRouter.post('/contact', (req, res) => res.send('Contact POST'));

module.exports = indexRouter;
