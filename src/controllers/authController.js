import User from "../models/userModel.js";
import AppError from "../utils/appError.js";
import catchAsyncError from "../utils/CatchAsyncError.js";
import { createToken } from "../utils/createToken.js";
import { userSchema } from "../schema/authSchema.js";

export const signupHandler = catchAsyncError(async function (req, res, next) {
  const result = userSchema.validate(req.body);
  if (result.error) {
    return next(new AppError(result.error, 400));
  }

  const { email, password } = result.value;
  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    return next(new AppError("Acount with this email already exists.", 400));
  }

  const newUser = await User.create({
    email,
    password,
  });

  const accessToken = createToken(newUser._id).accessToken;

  return res.status(201).json({
    status: "success",
    message: "newUser is registerd",
    data: {
      user: {
        id: newUser._id,
        email: newUser.email,
      },
      accessToken,
    },
  });
});

export const loginHandler = catchAsyncError(async function (req, res, next) {
  const result = userSchema.validate(req.body);
  if (result.error) {
    return next(new AppError(result.error, 400));
  }

  const { email, password } = result.value;
  const normalizedEmail = email.toLowerCase().trim();

  const user = await User.findOne({ email: normalizedEmail }).select(
    "+password",
  );

  if (!user || !(await user.correctPassword(password))) {
    return next(new AppError("invalid credentials", 400));
  }

  const tokens = createToken(user._id);

  const cookieOptions = {
    httpOnluy: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };

  res.cookie("refreshToken", tokens.refreshToken, cookieOptions);

  return res.status(201).json({
    status: "success",
    message: "login successful",
    data: {
      user: {
        id: user._id,
        email: user.email,
      },
      accessToken: tokens.accessToken,
    },
  });
});
