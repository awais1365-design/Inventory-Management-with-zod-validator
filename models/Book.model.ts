import mongoose, { Schema, Document, Model } from "mongoose";


export interface IBook extends Document {
  title: string;           
  author: string;           
  stock: number;            
  price: number;
}

const bookSchema = new Schema({
  title: {                  
    type: String,
    required: true,
  },
  author: {                
    type: String,
    required: true,
  },
  stock: {                 
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

const BookModel: Model<IBook> = mongoose.model<IBook>("Book", bookSchema);
export default BookModel;
