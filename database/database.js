const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

let db;

async function connectDatabase() {
    db = await open({
        filename: "./database/url-shortener.db",
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS urls (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            shortCode TEXT UNIQUE,
            originalUrl TEXT
        )
    `);

    console.log("Database connected.");
}

function getDb() {
    return db;
}

module.exports = {
    connectDatabase,
    getDb
};