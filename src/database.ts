import "dotenv/config";
import pgPromise from "pg-promise";

const url = process.env.DATABASE_URL;

if (!url) {
    throw new Error("Defina a DATABASE_URL no arquivo .env");
}

const pgp = pgPromise();
export const db = pgp({
    connectionString: url,
    allowExitOnIdle: true
});
