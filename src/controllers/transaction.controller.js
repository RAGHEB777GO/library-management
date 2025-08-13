import Transaction from "../models/transaction.model.js";
import Book from "../models/book.model.js";

export const borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user.id; 

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.availableCopies < 1) {
      return res.status(400).json({ message: "No copies available" });
    }

    const transaction = await Transaction.create({
      user: userId,
      book: bookId,
      status: "borrowed",
    });

    book.availableCopies -= 1;
    await book.save();

    res.status(201).json({
      message: "Book borrowed successfully",
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//==================return book==================
export const returnBook = async (req, res) => {
  try {
    const { id } = req.params; 

    const transaction = await Transaction.findById(id);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.status === "returned") {
      return res.status(400).json({ message: "Book already returned" });
    }

    transaction.status = "returned";
    await transaction.save();

    const book = await Book.findById(transaction.book);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    res.json({ message: "Book returned successfully", transaction });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//================================================
export const getUserTransactions = async (req, res) => {
  try {
    const userId = req.user.id; 

    const transactions = await Transaction.find({ user: userId }).populate("book", "title author");

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//====================show all 
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("user", "name email")
      .populate("book", "title author");

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};