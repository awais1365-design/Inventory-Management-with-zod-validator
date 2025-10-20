import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string("author required").min(1, "Author is required"),
  stock: z.number().int().nonnegative("Stock cannot be negative"),
  price: z.number().positive("Price must be positive"),
});