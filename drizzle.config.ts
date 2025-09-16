import { env } from "@/env";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
    dialect: "postgresql",
    schema: "./src/infra/schemas/index.ts",
    dbCredentials: {
        url: env.DATABASE_URL
    },
});