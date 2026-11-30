"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg = require("pg");
//const pgClient = new pg.Client("postgresql://neondb_owner:npg_tgXCU43psFHA@ep-cool-credit-bbotjk4l-pooler.c-15.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require");
const pgClient = new pg.Client("postgresql://neondb_owner:npg_tgXCU43psFHA@ep-cool-credit-bbotjk4l-pooler.c-15.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require");
async function main() {
    await pgClient.connect();
    const response = await pgClient.query("SELECT * FROM users");
    console.log(response.rows);
}
main();
//# sourceMappingURL=index.js.map