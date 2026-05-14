import Product from "../models/ProductModel.js";
import { productSchema } from "../schema/productSchema.js";
import AppError from "../utils/appError.js";
import catchAsyncError from "../utils/CatchAsyncError.js";

export const createProduct = catchAsyncError(async function (req, res, next) {
  const result = productSchema.validate(req.body);
  if (result.error) {
    return next(new AppError(result.error, 400));
  }

  const { name, description, price } = result.value;

  const product = await Product.create({
    name,
    description,
    price,
    image: req.file ? req.file.path : null,
  });

  return res.status(201).json({
    status: "success",
    message: "product created successfully,",
    data: product,
  });
});

export const getProducts = catchAsyncError(async function (req, res, next) {
  // Pagination + Search + Sorting

  let { page = 1, limit = 10, search = "", sort = "-createdAt" } = req.query;
  page = Number(page);
  limit = Number(limit);

  const skip = (page - 1) * limit;

  const query = {
    isDeleted: false,
    name: {
      $regex: search,
      $options: "i",
    },
  };

  const totalProducts = await Product.countDocuments(query);

  const products = await Product.find(query).sort(sort).skip(skip).limit(limit);

  return res.status(200).json({
    status: "success",
    data: {
      totalProducts,
      currentPage: page,
      totalPages: Math.ceil(totalProducts / limit),
      data: products,
    },
  });
});

export const updateProduct = catchAsyncError(async function (req, res, next) {
  const data = { ...req.body };
  if (req.file) {
    data.image = req.file.path;
  }

  const updatedProduct = await Product.findOneAndUpdate(
    {
      _id: req.params.id,
      isDeleted: false,
    },
    data,
    { new: true, runValidators: true },
  );

  if (!updatedProduct) {
    return next(new AppError("product not found", 404));
  }

  return res.status(200).json({
    status: "success",
    message: "product updated successfully,",
    data: updatedProduct,
  });
});

export const deleteProduct = catchAsyncError(async function (req, res, next) {
  // Soft delete implement
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id },
    { isDeleted: true },
    { new: true },
  );

  if (!product) {
    return next(new AppError("product not found", 404));
  }

  return res.status(200).json({
    status: "success",
    message: "Product deleted successfully",
  });
});
