
const mongoose = require("mongoose");

const telemetrySchema = new mongoose.Schema(
    {
        endpointId: {
            type: String,
            default: "DEMO-ENDPOINT-001"
        },

        processCount: Number,
        averageProcessCpu: Number,
        averageProcessMemory: Number,

        filesCreated: Number,
        filesModified: Number,
        filesDeleted: Number,

        networkConnections: Number,
        uniqueRemoteIPs: Number,
        uniqueRemotePorts: Number,

        prediction: {
            type: String,
            enum: ["normal", "suspicious"]
        },

        riskScore: {
            type: Number,
            min: 0,
            max: 100
        },

        riskLevel: {
            type: String,
            enum: ["LOW", "MEDIUM", "HIGH"]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Telemetry", telemetrySchema);
