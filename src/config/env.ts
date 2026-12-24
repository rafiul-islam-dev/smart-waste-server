import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().default(5000),

  FRONTEND_URL: z.string().url().default(
    "http://localhost:3000"
  ),

  MONGODB_URI: z.string().default(""),

});

export const env = envSchema.parse(process.env);