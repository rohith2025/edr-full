
const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
    {
        telemetryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Telemetry",
            required: true
        },

        endpointId: {
            type: String,
            required: true
        },

        prediction: {
            type: String,
            default: "suspicious"
        },

        riskScore: {
            type: Number,
            required: true
        },

        riskLevel: {
            type: String,
            enum: ["MEDIUM", "HIGH"],
            required: true
        },

        description: {
            type: String
        },

        status: {
            type: String,
            enum: ["OPEN", "INVESTIGATING", "RESOLVED"],
            default: "OPEN"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Alert", alertSchema);
