const urlRepository = require("../repositories/urlRepository");
const validator = require("validator");

exports.createShortUrl = async (longUrl) => {

    if (!validator.isURL(longUrl)) {
        throw new Error("Invalid URL");
    }

    // Əgər URL artıq varsa
    const existingUrl = await urlRepository.findByOriginalUrl(longUrl);

    if (existingUrl) {
        return {
            originalUrl: existingUrl.originalUrl,
            shortCode: existingUrl.shortCode,
            shortUrl: `http://localhost:3000/${existingUrl.shortCode}`
        };
    }

    const shortCode = Math.random().toString(36).substring(2, 8);

    await urlRepository.saveUrl(shortCode, longUrl);

    return {
        originalUrl: longUrl,
        shortCode,
        shortUrl: `http://localhost:3000/${shortCode}`
    };
};

exports.getOriginalUrl = async (shortCode) => {

    return await urlRepository.findByShortCode(shortCode);

};

exports.getAllUrls = async () => {

    return await urlRepository.getAllUrls();

};
exports.deleteUrl = async (shortCode) => {

    const url = await urlRepository.findByShortCode(shortCode);

    if (!url) {
        throw new Error("URL not found");
    }

    await urlRepository.deleteByShortCode(shortCode);

};