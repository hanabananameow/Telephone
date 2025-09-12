import { drizzle } from "drizzle-orm/neon-http";
import secrets from "../secrets";

const db = drizzle(secrets.database_url);
export default db