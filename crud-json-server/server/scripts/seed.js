require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Book = require('../src/models/Book');

function toArray(x) {
  if (Array.isArray(x)) return x;
  if (x && typeof x === 'object') return Object.values(x);
  return null;
}
function pick(obj, keys) {
  for (const k of keys) {
    if (obj[k] != null && String(obj[k]).trim().length) return String(obj[k]).trim();
  }
  return '';
}

(async () => {
  try {
    console.log('MONGODB_URI =', process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);

    // db.json should be at the project root for THIS /server folder
    const dbPath = path.resolve(__dirname, '../../db.json');
    console.log('Reading:', dbPath);
    const text = fs.readFileSync(dbPath, 'utf-8');
    console.log('db.json bytes:', text.length);

    const raw = JSON.parse(text);

    // Accept several shapes: {books: [...]}, {lists: [...]}, {data: [...]}, array, or object map
    const sources = [
      ['books', raw.books],
      ['lists', raw.lists],
      ['data', raw.data],
      ['root', raw]
    ];

    let sourceKey = null;
    let arr = null;
    for (const [key, val] of sources) {
      const candidate = toArray(val);
      if (candidate && candidate.length) {
        sourceKey = key;
        arr = candidate;
        break;
      }
    }
    if (!arr) throw new Error('db.json must contain an array at root or under "books" / "lists" / "data".');

    console.log(`using source: ${sourceKey}, items in file: ${arr.length}`);

    // Normalize fields to { title, author }
    const docs = arr
      .map((it) => {
        const title = pick(it, [
          'title', 'bookTitle', 'BookTitle', 'name', 'book', 'Book', 'book_name', 'Book Name', 'Book Title'
        ]);
        const author = pick(it, [
          'author', 'Author', 'authorName', 'writer', 'Writer', 'author_name', 'Author Name'
        ]);
        return { title, author };
      })
      .filter((d) => d.title && d.author);

    console.log('normalized docs count:', docs.length);

    const delRes = await Book.deleteMany({});
    console.log('cleared existing docs:', delRes.deletedCount || 0);

    if (docs.length) {
      const insRes = await Book.insertMany(docs);
      console.log('inserted docs:', insRes.length);
    }

    await mongoose.disconnect();
    console.log(`Seeded ${docs.length} books ✅`);
    process.exit(0);
  } catch (err) {
    console.error('SEED ERROR ❌', err);
    process.exit(1);
  }
})();
