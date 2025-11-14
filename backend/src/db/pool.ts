import mysql from "mysql2/promise";
import { env } from "../env";

export const pool = mysql.createPool({
    uri: env.MYSQL_URL,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
})