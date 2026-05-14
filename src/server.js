// Practical Interview Round Questions:
// 1. User Login with Jwt token generate
// 2. Product CRUD operation
// - Pagination + Search + Sorting
// - Soft delete implement
// - Image Upload using Multer
// - joi validation

import dotenv, { config } from "dotenv";
import dns from "dns";
import { connectToMongodb } from "./config/dbConfig.js";
import { createServer } from "http";
import app from "./app.js";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config();

const startServer = async function () {
  await connectToMongodb();
  const PORT = process.env.PORT || 3000;
  const server = createServer(app);
  server.listen(PORT, () => {
    console.log(`Server listening at port ${PORT}`);
  });
};

startServer().catch((err) => {
  console.log("Error starting server", err);
  process.exit(1);
});
