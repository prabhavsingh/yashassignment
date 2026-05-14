import joi from "joi";

export const productSchema = joi.object({
  name: joi.string().required(),
  price: joi.number().positive().min(1).required(),
  description: joi.string().min(3).required(),
});
