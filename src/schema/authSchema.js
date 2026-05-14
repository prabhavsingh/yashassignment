import joi from "joi";

export const userSchema = joi.object({
  email: joi.string().email().required(),
  password: joi
    .string()
    .min(8)
    .required()
    .error((err) => new Error("password must be longer than 8 charcaters")),
});
