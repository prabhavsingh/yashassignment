import { model, Schema } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "please provide product name"],
      lowercase: true,
    },
    price: {
      type: Number,
      required: [true, "please provide product price"],
    },
    description: {
      type: String,
      required: [true, "please provide product description"],
    },
    image: String,
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const Product = model("Product", productSchema);

export default Product;
