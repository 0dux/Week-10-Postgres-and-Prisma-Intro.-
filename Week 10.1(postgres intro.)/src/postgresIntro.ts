import dotenv from "dotenv";
import { Client } from "pg";

dotenv.config()

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function createTable() {
  await client.connect();

  const result = await client.query(`
    CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    ) 
    `);
  console.log(result);
}

// createTable();

interface userDate {
  username: string;
  email: string;
}

async function insertData() {
  try {
    await client.connect();
    //In Postgres, string literals use single quotes, not double quotes.
    //Double quotes are for identifiers (table/column names).
    const result = await client.query(`
        INSERT INTO users (username, email, password) VALUES ('username1', 'user1@email.com', 'random')
        `); // this is not a safe method for inserting values as this can lead to sql injections.
    console.log("Insertion success: " + result);
  } catch (error) {
    console.log(error);
  } finally {
    await client.end();
  }
}

// insertData();

async function moreSecureWayInsertion() {
  try {
    await client.connect();
    const query = `INSERT INTO users (username, email, password) VALUES ($1, $2, $3)`;
    const values = ["username2", "user2@email.com", "random2"];
    const result = await client.query(query, values);
    console.log("INSERTION SUCCESS: " + result.rowCount);
  } catch (error) {
    console.log(error);
  } finally {
    await client.end();
  }
}

// moreSecureWayInsertion();

async function getUser(email: string) {
  try {
    await client.connect();
    const query = `SELECT * FROM users WHERE email = $1;`;
    const values = [email];
    const result = await client.query(query, values);
    if (result.rows.length > 0) {
      console.log("User Found:", result.rows[0]); // use comma to treat the result as a object instead of seeing [object Object] or json.stringify(result.rows[0], null, 2)
      return result.rows[0];
    } else {
      console.log("No user found with the email");
      return null;
    }
  } catch (error) {
    console.log("some error has occured :: " + error);
  } finally {
    await client.end();
  }
}

getUser("user1@email.com");
