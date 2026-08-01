const express = require("express");
const router = express.Router();

const urlController = require("../controllers/urlController");

router.post("/shorten", urlController.shortenUrl);
router.get("/urls", urlController.getAllUrls);
router.get("/:code", urlController.redirectUrl);
router.delete("/:code", urlController.deleteUrl);
module.exports = router;

