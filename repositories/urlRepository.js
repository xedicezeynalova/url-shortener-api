const { getDb } = require("../database/database");

exports.saveUrl = async (shortCode, originalUrl) => {

    const db = getDb();

    await db.run(
        "INSERT INTO urls (shortCode, originalUrl) VALUES (?, ?)",
        [shortCode, originalUrl]
    );
};

exports.findByShortCode = async (shortCode) => {

    const db = getDb();

    return await db.get(
        "SELECT * FROM urls WHERE shortCode = ?",
        [shortCode]
    );
};

exports.findByOriginalUrl = async (originalUrl) => {

    const db = getDb();

    return await db.get(
        "SELECT * FROM urls WHERE originalUrl = ?",
        [originalUrl]
    );
};

exports.getAllUrls = async () => {

    const db = getDb();

    return await db.all(
        "SELECT * FROM urls ORDER BY id DESC"
    );
};
exports.deleteByShortCode = async (shortCode) => {

    const db = getDb();

    return await db.run(
        "DELETE FROM urls WHERE shortCode = ?",
        [shortCode]
    );

};