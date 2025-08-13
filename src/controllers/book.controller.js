import Book from "../models/book.model.js";



//===============add book=================
export const addBook = async (req, res) => {
  try {
    const { title, author, publishedYear, availableCopies } = req.body;

    const newBook = await Book.create({
      title,
      author,
      publishedYear,
      availableCopies
    });

    res.status(201).json({
      message: "Book added successfully",
      book: newBook
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//=================get books=================
export const getBooks = async (req, res) => {
  try {
    let query = Book.find();

    
    if (req.query.sortBy) {
      const sortField = req.query.sortBy;
      query = query.sort({ [sortField]: 1 }); 
    }

    const books = await query;
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//=================update boooke=================
export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true, 
      runValidators: true 
    });

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({
      message: "Book updated successfully",
      book: updatedBook
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//===============delete book=============
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//===================pagination============
export const searchBooks = async (req, res) => {
  try {
    const { title, author, page = 1, limit = 5 } = req.query;

    const query = {};
    if (title) query.title = { $regex: title, $options: "i" };
    if (author) query.author = { $regex: author, $options: "i" };

    const books = await Book.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Book.countDocuments(query);

    res.json({
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      totalResults: total,
      books,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};