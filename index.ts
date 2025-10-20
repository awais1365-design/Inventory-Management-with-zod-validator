import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRouter from "./routes/books.routes";



dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());


app.use("/books", bookRouter);


app.listen(3000, () => {
  console.log(`🚀 Server is running on port ${port}`);
});


const connectionString = process.env.CONNECT_STRING ;

if (!connectionString) {
  console.error("❌ Missing MongoDB connection string in .env");
  process.exit(1);
}

mongoose
  .connect(connectionString)
  .then(() => console.log("✅ Connected to MongoDB ^_^"))
  .catch((error: Error) =>
    console.error("❌ MongoDB connection error:", error.message)
  );
