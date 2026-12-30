
const axios = require("axios");

const predictThreat = async (telemetry) => {
    try {
        const response = await axios.post(
            `${process.env.ML_API_URL}/predict`,
            {
                processCount: telemetry.processCount,
                averageProcessCpu: telemetry.averageProcessCpu,
                averageProcessMemory: telemetry.averageProcessMemory,
                filesCreated: telemetry.filesCreated,
                filesModified: telemetry.filesModified,
                filesDeleted: telemetry.filesDeleted,
                networkConnections: telemetry.networkConnections,
                uniqueRemoteIPs: telemetry.uniqueRemoteIPs,
                uniqueRemotePorts: telemetry.uniqueRemotePorts
            },
            {
                timeout: 10000
            }
        );

        return response.data;

    } catch (error) {
        console.error(
            "ML Prediction Error:",
            error.response?.data || error.message
        );

        throw new Error("ML prediction service unavailable");
    }
};

module.exports = predictThreat;
