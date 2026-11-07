import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { defineConfig, env } from "prisma/config";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

export default defineConfig({
  schema: fileURLToPath(new URL("./prisma/schema.prisma", import.meta.url)),
  migrations: {
    path: fileURLToPath(new URL("./prisma/migrations", import.meta.url)),
    seed: "tsx api/prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
