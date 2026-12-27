import dotenv from "dotenv";
import path from "node:path";
dotenv.config({ path: path.resolve(import.meta.dirname, "../config/.env") });

import app from "./app.js";

app.listen(process.env.PORT, () => {
  console.log(`server is running at ${process.env.PORT}`);
});
