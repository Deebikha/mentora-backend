const express = require("express");
const router = express.Router();
const { summarizeText } = require("../controllers/llmController");

router.post("/summarize", summarizeText);

module.exports = router;