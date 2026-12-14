// Import Express
const express = require('express');

// Create Express application
const app = express();

// Port number
const PORT = 5000;

// Middleware to read JSON data
app.use(express.json());

// Books stored in memory
let books = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear"
    },
    {
        id: 2,
        title: "The Alchemist",
        author: "Paulo Coelho"
    }
];

// GET API - Display all books
app.get('/books', (req, res) => {

    res.status(200).json({
        message: "Books retrieved successfully",
        books: books
    });

});

// POST API - Add a new book
app.post('/books', (req, res) => {

    const { title, author } = req.body;

    // Check required fields
    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    // Create new book
    const newBook = {
        id: books.length > 0
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        title: title,
        author: author
    };

    // Add book to array
    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });

});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});