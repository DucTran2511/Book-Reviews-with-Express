const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  console.log(req.body);
    if (isValid(req.body.username)) {
      return res.status(400).json({ message: "User already exists" });
    }
    users.push(req.body);
    return res.status(200).json({ message: "User registered successfully" });
});

// Get the book list available in the shop
public_users.get('/',async function (req, res) {
  try{
    const data = await promiseCb((resolve) => {
      const bookList = Object.values(books);
      resolve(bookList);
    }, 2000);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

//

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
  try {
    const data = await promiseCb((resolve) => {
      const book = books[req.params.isbn];
      resolve(book ? [book] : []);
    }, 2000);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

  
// Get book details based on author
public_users.get('/author/:author',async function (req, res) {
  try {
    const data = await promiseCb((resolve) => {
      const author = req.params.author;
      const booksByAuthor = Object.values(books).filter(book => book.author === author);
      resolve(booksByAuthor);
    }, 2000);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Get all books based on title
public_users.get('/title/:title',async function (req, res) {
  try {
    const data = await promiseCb((resolve) => {
      const title = req.params.title;
      const booksByTitle = Object.values(books).filter(book => book.title === title);
      resolve(booksByTitle);
    }, 2000);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  const review = books[isbn].review;
  if (review){
    return res.status(200).json(review);
  } else {
    return res.status(404).json({ message: "No review found for this book" });
  }
});

module.exports.general = public_users;
