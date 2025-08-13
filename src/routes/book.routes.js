import express from "express";
import { addBook, getBooks, updateBook , deleteBook  , searchBooks  } from "../controllers/book.controller.js";
import { validate } from "../middleware/validation.js";
import { bookValidation } from "../validation/book.validation.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, adminOnly, validate(bookValidation), addBook);

router.get("/", protect, getBooks);

router.put("/:id", protect, adminOnly, validate(bookValidation), updateBook);

router.delete("/:id", protect, adminOnly, deleteBook);

router.get("/search", protect, searchBooks);


export default router;
