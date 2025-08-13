import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/DB/connectionDB.js";
import userRoutes from "./src/routes/user.routes.js";
import bookRoutes from "./src/routes/book.routes.js";
import transactionRoutes from "./src/routes/transaction.routes.js";
dotenv.config(); 


connectDB();

const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/transactions", transactionRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));




