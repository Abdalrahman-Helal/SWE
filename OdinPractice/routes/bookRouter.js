const { Router } = require('express');

const bookRouter = Router();

bookRouter.get('/', (req, res) => res.send('All Books'));

bookRouter.get('/:bookId', (req, res) => {
  const { bookId } = req.params;
  res.send(`Book ID : ${bookId}`);
});

bookRouter.get('/:bookId/reserve', (req, res) => {
  res.send('Reserve book page');
});

bookRouter.post('/:bookId/reserve', (req, res) => {
  const { bookId } = req.params;
  res.send(`Book with Id : ${bookId} reserved`);
});

module.exports = bookRouter;
