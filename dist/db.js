import "dotenv/config";
import { Pool } from 'pg';
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("Database connection is meesing");
}
export const pool = new Pool({
    connectionString,
});
//# sourceMappingURL=db.js.map