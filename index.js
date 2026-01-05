const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/book");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Home route
app.get("/", (req, res) => {
  res.send("Library DB Server Running");
});

/* ===================== READ ===================== */

// Read all books
app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.send(err.message);
  }
});

// Read books by category
app.get("/books/category/:category", async (req, res) => {
  try {
    const books = await Book.find({ category: req.params.category });
    res.json(books);
  } catch (err) {
    res.send(err.message);
  }
});

// Read books published after 2015
app.get("/books/after2015", async (req, res) => {
  try {
    const books = await Book.find({ publishedYear: { $gt: 2015 } });
    res.json(books);
  } catch (err) {
    res.send(err.message);
  }
});

/* ===================== CREATE ===================== */

// Insert minimum 7 books
app.get("/add-books", async (req, res) => {
  try {
    await Book.insertMany([
      {
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self Help",
        publishedYear: 2018,
        availableCopies: 5,
      },
      {
        title: "Clean Code",
        author: "Robert Martin",
        category: "Programming",
        publishedYear: 2008,
        availableCopies: 3,
      },
      {
        title: "Ikigai",
        author: "Hector Garcia",
        category: "Self Help",
        publishedYear: 2016,
        availableCopies: 4,
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        publishedYear: 2014,
        availableCopies: 2,
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        category: "Productivity",
        publishedYear: 2016,
        availableCopies: 6,
      },
      {
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "Finance",
        publishedYear: 2017,
        availableCopies: 5,
      },
      {
        title: "Zero to One",
        author: "Peter Thiel",
        category: "Business",
        publishedYear: 2015,
        availableCopies: 1,
      },
    ]);

    res.send("7 books inserted successfully");
  } catch (err) {
    res.send(err.message);
  }
});

/* ===================== UPDATE ===================== */

// Change category
app.put("/books/change-category/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { category: req.body.category },
      { new: true }
    );

    if (!book) return res.send("Book not found");

    res.json(book);
  } catch (err) {
    res.send(err.message);
  }
});

// Increase / Decrease copies (negative stock prevention)
app.put("/books/update-copies/:id", async (req, res) => {
  try {
    const { change } = req.body;

    const book = await Book.findById(req.params.id);
    if (!book) return res.send("Book not found");

    if (book.availableCopies + change < 0) {
      return res.send("Negative stock not allowed");
    }

    book.availableCopies += change;
    await book.save();

    res.json(book);
  } catch (err) {
    res.send(err.message);
  }
});

/* ===================== DELETE ===================== */

// Delete book only if copies = 0
app.delete("/books/delete/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) return res.send("Book not found");

    if (book.availableCopies !== 0) {
      return res.send("Cannot delete book. Copies still available");
    }

    await Book.findByIdAndDelete(req.params.id);
    res.send("Book deleted successfully");
  } catch (err) {
    res.send(err.message);
  }
});

// Server
app.listen(3000, () => {
  console.log("Server started on port 3000");
});