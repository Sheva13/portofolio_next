import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL belum di-set");
  process.exit(1);
}

const sql = postgres(connectionString);
const db = drizzle(sql);
await migrate(db, { migrationsFolder: "./src/db/migrations" });
await sql.end();
console.log("migrations applied");
