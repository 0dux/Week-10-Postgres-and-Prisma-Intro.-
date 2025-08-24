"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const client = new pg_1.Client({
    connectionString: "postgresql://myuser:mypassword@localhost:5432/mydb",
});
function createTable() {
    return __awaiter(this, void 0, void 0, function* () {
        yield client.connect();
        const result = yield client.query(`
    CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    ) 
    `);
        console.log(result);
    });
}
function insertData() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield client.connect();
            //In Postgres, string literals use single quotes, not double quotes.
            //Double quotes are for identifiers (table/column names).
            const result = yield client.query(`
        INSERT INTO users (username, email, password) VALUES ('username1', 'user1@email.com', 'random')
        `); // this is not a safe method for inserting values as this can lead to sql injections.
            console.log("Insertion success: " + result);
        }
        catch (error) {
            console.log(error);
        }
        finally {
            yield client.end();
        }
    });
}
// insertData();
function moreSecureWayInsertion() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield client.connect();
            const query = `INSERT INTO users (username, email, password) VALUES ($1, $2, $3)`;
            const values = ["username2", "user2@email.com", "random2"];
            const result = yield client.query(query, values);
            console.log("INSERTION SUCCESS: " + result.rowCount);
        }
        catch (error) {
            console.log(error);
        }
        finally {
            yield client.end();
        }
    });
}
// moreSecureWayInsertion();
function getUser(email) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield client.connect();
            const query = `SELECT * FROM users WHERE email = $1;`;
            const values = [email];
            const result = yield client.query(query, values);
            if (result.rows.length > 0) {
                console.log("User Found:", result.rows[0]);
                return result.rows[0];
            }
            else {
                console.log("No user found with the email");
                return null;
            }
        }
        catch (error) {
            console.log("some error has occured :: " + error);
        }
        finally {
            yield client.end();
        }
    });
}
getUser("user1@email.com");
