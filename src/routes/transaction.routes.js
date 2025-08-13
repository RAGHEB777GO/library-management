import express from "express";
import { borrowBook  , returnBook, getUserTransactions , getAllTransactions} from "../controllers/transaction.controller.js";
import { protect , adminOnly   } from "../middleware/auth.js";

const router = express.Router();

router.post("/borrow", protect, borrowBook);

router.put("/return/:id", protect, returnBook);

router.get("/user", protect, getUserTransactions);

router.get("/all", protect, adminOnly, getAllTransactions); // عرض كل المعاملات للإدمن


export default router;
