const express = require("express");

const router = express.Router();

const {
    submitTelemetry,
    getTelemetry,
    getAlerts,
    getDashboard
} = require("../controllers/telemetryController");

router.post("/telemetry", submitTelemetry);

router.get("/telemetry", getTelemetry);

router.get("/alerts", getAlerts);

router.get("/dashboard", getDashboard);

module.exports = router;
