import express from "express";
import type { Request, Response } from "express";
import BookModel from "../models/Book.model";
import { validate } from "../middlewares/validate"; 
import { bookSchema } from "../middlewares/book.validator";

const router = express.Router();


router.post("/", validate(bookSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const newBook = await BookModel.create(req.body);
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ message: error });
  }
});


router.get("/", async (_req: Request, res: Response): Promise<void> => {
  try {
    const bookList = await BookModel.find();
    res.status(200).json(bookList);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});


router.get("/:id", async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const book = await BookModel.findById(id);

    if (!book) {
      res.status(404).json({ message: "Book Not Found" });
      return;
    }

    res.status(200).json(book);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});


router.delete("/:id", async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedBook = await BookModel.findByIdAndDelete(id);

    if (!deletedBook) {
      res.status(404).json({ message: "Book Not Found" });
      return;
    }

    res.status(200).json({ message: "Book Deleted Successfully" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});


router.put("/:id", validate(bookSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updatedBook = await BookModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedBook) {
      res.status(404).json({ message: "Book Not Found" });
      return;
    }

    res.status(200).json({
      message: "Book Updated Successfully",
      updatedBook,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});
export default router;
