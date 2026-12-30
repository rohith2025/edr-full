
const Telemetry = require("../models/Telemetry");
const Alert = require("../models/Alert");
const predictThreat = require("../services/mlService");

const submitTelemetry = async (req, res) => {
    try {
        const {
            endpointId,
            processCount,
            averageProcessCpu,
            averageProcessMemory,
            filesCreated,
            filesModified,
            filesDeleted,
            networkConnections,
            uniqueRemoteIPs,
            uniqueRemotePorts
        } = req.body;

        // Validate required numerical features
        const fields = {
            processCount,
            averageProcessCpu,
            averageProcessMemory,
            filesCreated,
            filesModified,
            filesDeleted,
            networkConnections,
            uniqueRemoteIPs,
            uniqueRemotePorts
        };

        for (const [key, value] of Object.entries(fields)) {
            if (
                typeof value !== "number" ||
                !Number.isFinite(value) ||
                value < 0
            ) {
                return res.status(400).json({
                    message: `Invalid telemetry field: ${key}`
                });
            }
        }

        if (averageProcessCpu > 100) {
            return res.status(400).json({
                message: "CPU usage cannot exceed 100"
            });
        }

        // Get ML prediction
        const mlResult = await predictThreat(fields);

        // Save telemetry
        const telemetry = await Telemetry.create({
            endpointId: endpointId || "DEMO-ENDPOINT-001",
            ...fields,
            prediction: mlResult.prediction,
            riskScore: mlResult.riskScore,
            riskLevel: mlResult.riskLevel
        });

        let alert = null;

        // Create alert if suspicious
        if (mlResult.prediction === "suspicious") {
            alert = await Alert.create({
                telemetryId: telemetry._id,
                endpointId: telemetry.endpointId,
                prediction: mlResult.prediction,
                riskScore: mlResult.riskScore,
                riskLevel: mlResult.riskLevel,
                description:
                    "Suspicious endpoint behaviour detected by Random Forest ML model"
            });
        }

        return res.status(201).json({
            success: true,
            message: "Telemetry analysed successfully",
            telemetry,
            alert,
            mlResult
        });

    } catch (error) {
        console.error("Telemetry Error:", error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get telemetry history
const getTelemetry = async (req, res) => {
    try {
        const data = await Telemetry.find()
            .sort({ createdAt: -1 })
            .limit(100);

        res.status(200).json(data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get alerts
const getAlerts = async (req, res) => {
    try {
        const alerts = await Alert.find()
            .populate("telemetryId")
            .sort({ createdAt: -1 });

        res.status(200).json(alerts);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Dashboard statistics
const getDashboard = async (req, res) => {
    try {
        const totalScans = await Telemetry.countDocuments();

        const totalThreats = await Telemetry.countDocuments({
            prediction: "suspicious"
        });

        const highRiskAlerts = await Alert.countDocuments({
            riskLevel: "HIGH",
            status: { $ne: "RESOLVED" }
        });

        const normalScans = await Telemetry.countDocuments({
            prediction: "normal"
        });

        res.status(200).json({
            totalEndpoints: totalScans > 0 ? 1 : 0,
            totalScans,
            totalThreats,
            normalScans,
            highRiskAlerts
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    submitTelemetry,
    getTelemetry,
    getAlerts,
    getDashboard
};
