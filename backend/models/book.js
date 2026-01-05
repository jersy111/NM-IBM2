const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Book title is required"],
    trim: true
  },
  author: {
    type: String,
    required: [true, "Author is required"],
    trim: true
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    enum: ["Fiction", "Science", "Math", "History", "Other"],
    default: "Other"
  },
  publishedYear: {
    type: Number,
    required: [true, "Published year is required"],
    min: [0, "Year cannot be negative"]
  },
  availableCopies: {
    type: Number,
    default: 0,
    min: [0, "Copies cannot be negative"]
  }
}, { timestamps: true }); // adds createdAt and updatedAt

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
