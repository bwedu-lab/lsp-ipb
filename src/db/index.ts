import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
const { Pool } = pg;
import * as schema from "./schema.ts";

export const createPool = () => {
  const host = process.env.SQL_HOST || "localhost";
  const user = process.env.SQL_USER || process.env.SQL_ADMIN_USER || "postgres";
  const password = process.env.SQL_PASSWORD || process.env.SQL_ADMIN_PASSWORD || "postgres";
  const database = process.env.SQL_DB_NAME || "postgres";
  const port = process.env.SQL_PORT ? parseInt(process.env.SQL_PORT) : 5432;
  
  return new Pool({
    host,
    user,
    password,
    database,
    port,
    connectionTimeoutMillis: 15000,
  });
};

const pool = createPool();

pool.on("error", (err) => {
  console.error("Unexpected error on idle SQL pool client:", err);
});

export const db = drizzle(pool, { schema });
