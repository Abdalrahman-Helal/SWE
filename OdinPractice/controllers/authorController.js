const CustomNotFoundError = require('../errors/customNotFoundError');
const db = require('../db');

async function getAllAuthors(req, res) {
  const auhtors = await db.getAllAuthors();
  res.send(auhtors);
}

async function getAuthorById(req, res) {
  const { authorId } = req.params;

  const author = await db.getAuthorById(Number(authorId));

  if (!author) {
    throw new CustomNotFoundError();
  }

  res.send(`Author Name ${author.name}`);
}

module.exports = { getAllAuthors, getAuthorById };
