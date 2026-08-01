const urlService = require("../services/urlService");

exports.shortenUrl = async (req, res) => {

    try {

        const longUrl = req.body.url;

        const result = await urlService.createShortUrl(longUrl);

        res.status(201).json(result);

    } catch (error) {

        console.error(error);

        // Validation xətası
        if (error.message === "Invalid URL") {
            return res.status(400).json({
                message: "Please provide a valid URL."
            });
        }

        // Digər xətalar
        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

exports.redirectUrl = async (req, res) => {

    try {

        const shortCode = req.params.code;

        const url = await urlService.getOriginalUrl(shortCode);

        if (!url) {
            return res.status(404).json({
                message: "URL not found."
            });
        }

        res.redirect(url.originalUrl);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};
exports.getAllUrls = async (req, res) => {

    try {

        const urls = await urlService.getAllUrls();

        res.json(urls);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};
exports.deleteUrl = async (req, res) => {

    try {

        const shortCode = req.params.code;

        await urlService.deleteUrl(shortCode);

        res.json({
            message: "URL deleted successfully."
        });

    } catch (error) {

        if (error.message === "URL not found") {
            return res.status(404).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};