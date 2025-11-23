// import pkg from "pg";
// import dotenv from "dotenv";

// dotenv.config();

// const { Pool } = pkg;

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: {
//     rejectUnauthorized: false,
//   },
// });

// pool
//   .connect()
//   .then(() => console.log("PostgreSQL connected"))
//   .catch((err) => console.error("DB connection error:", err));

// export default pool;

import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  idleTimeoutMillis: 30000, // closes idle clients after 30s safely
  connectionTimeoutMillis: 5000, // timeout if Neon sleeps
});

// Log when pool connects
pool.on("connect", () => {
  console.log("PostgreSQL pool connected");
});

// Prevent backend crash on Neon disconnect
pool.on("error", (err) => {
  console.error("Unexpected PG pool error:", err);
});

export default pool;
