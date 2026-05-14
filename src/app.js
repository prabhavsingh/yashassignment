import express from "express";
import authRouter from "./routes/userRoutes.js";
import productRouter from "./routes/productRoutes.js";
import globalErrorHandler from "./utils/globalErrorHandler.js";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.use("/auth", authRouter);
app.use("/product", productRouter);

app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: `this ${req.url} does not exists `,
  });
});

app.use(globalErrorHandler);

export default app;
