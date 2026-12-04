import "dotenv/config";
import { Pool } from "pg";
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("Database_Url is missing");
}
export const pool = new Pool({
    connectionString,
});
//# sourceMappingURL=index.js.map