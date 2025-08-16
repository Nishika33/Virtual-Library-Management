const express = require('express');
const router = express.Router();
const books = require('../controllers/books');

router.get('/', (req,res) => res.redirect('/books'));
router.get('/books', books.list);
router.get('/books/:id', books.detail);
router.post('/books/:id/reserve', books.reserve);

module.exports = router;

