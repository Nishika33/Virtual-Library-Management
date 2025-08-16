const books = require('../models/book');

exports.list = (req, res) => {
  res.render('books', { title:'Books', books });
};

exports.detail = (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if(!book) return res.status(404).render('error', { title:'Not Found', message:'Book not found' });
  res.render('book-detail', { title: book.title, book });
};

exports.reserve = (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if(!book) return res.status(404).render('error', { title:'Not Found', message:'Book not found' });
  if(book.available){
    book.available = false;
    res.render('reserve-success', { title:'Reserved', book });
  } else {
    res.render('reserve-waitlist', { title:'Waitlisted', book });
  }
};
