const { Router } = require('express');

const indexRouter = Router();

indexRouter.get('/', (req, res) => res.send('Home Page'));

indexRouter.get('/about', (req, res) => {
  res.render('about', { links });
});

indexRouter.get('/contact', (req, res) => res.send('Contact'));
indexRouter.post('/contact', (req, res) => res.send('Contact POST'));

module.exports = indexRouter;
