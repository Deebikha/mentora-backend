const express = require("express");
const router = express.Router();

const { getParentDashboard } = require("../controllers/dashboardController");

router.get("/parent/:parentId", getParentDashboard);

module.exports = router;