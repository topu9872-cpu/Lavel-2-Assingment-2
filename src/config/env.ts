import path from "node:path";
import dotenv from "dotenv";
dotenv.config({ path: path.join(process.cwd(), ".env") });

const config = {
  PORT: process.env.PORT,
  DB: process.env.DB,
  JWT: process.env.JWT,
  refresh_token: process.env.refresh_token,
};
export default config;
