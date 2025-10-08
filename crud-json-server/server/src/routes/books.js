const express = require('express');
const Book = require('../models/Book');
const router = express.Router();

// list all
router.get('/', async (_req, res) => {
  const books = await Book.find().sort({ createdAt: 1 });
  res.json(books);
});

// get one
router.get('/:id', async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Not found' });
  res.json(book);
});

// create
router.post('/', async (req, res) => {
  const { title, author } = req.body;
  const created = await Book.create({ title, author });
  res.status(201).json(created);
});

// update
router.put('/:id', async (req, res) => {
  const { title, author } = req.body;
  const updated = await Book.findByIdAndUpdate(
    req.params.id,
    { title, author },
    { new: true, runValidators: true }
  );
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
});

// delete
router.delete('/:id', async (req, res) => {
  const deleted = await Book.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.status(204).end();
});

module.exports = router;
